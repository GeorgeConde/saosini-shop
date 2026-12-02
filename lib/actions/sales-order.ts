'use server';

import { z } from "zod";
import prisma from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { sendAdminOrderNotification } from "@/lib/mail";
import { RESERVATION_HOURS, activeReservationWhere, isEliteSold, isValidSalesToken } from "@/lib/sales";
import { getSessionUser } from "@/lib/access";

const salesOrderSchema = z.object({
    token: z.string().min(1).max(200),
    customerName: z.string().trim().min(2, "Escribe tu nombre").max(100),
    customerPhone: z
        .string()
        .trim()
        .min(6, "Escribe tu número de WhatsApp")
        .max(20)
        .regex(/^[\d\s\-+()]+$/, "Número de teléfono inválido"),
    city: z.string().trim().min(2, "Escribe tu ciudad o distrito").max(100),
    eliteIds: z.array(z.string().min(1).max(64)).max(50),
    lots: z
        .array(z.object({ id: z.string().min(1).max(64), quantity: z.number().int().positive().max(500) }))
        .max(10),
});

export type SalesOrderInput = z.infer<typeof salesOrderSchema>;

type Result =
    | { success: true; orderNumber: string; message: string }
    | { success: false; error: string };

// Slow links (rural mobile data) can push a few queries past Prisma's 5 s
// default; the work inside is small, so give it room.
const TX_OPTIONS = { maxWait: 10_000, timeout: 20_000 };

const soles = (n: number) => `S/ ${n.toFixed(2)}`;

/**
 * Records an order from the private sales page as PENDING and returns the
 * WhatsApp message to send. Prices and availability come from the database,
 * never from the client. Stock is not touched: the farm confirms the sale on
 * WhatsApp and updates stock / marks animals sold from the app.
 */
export async function createSalesOrder(raw: unknown): Promise<Result> {
    const parsed = salesOrderSchema.safeParse(raw);
    if (!parsed.success) {
        return { success: false, error: parsed.error.issues[0]?.message || "Datos inválidos" };
    }
    const data = parsed.data;

    if (!isValidSalesToken(data.token)) {
        return { success: false, error: "Este enlace ya no es válido. Pide uno nuevo por WhatsApp." };
    }
    if (data.eliteIds.length === 0 && data.lots.length === 0) {
        return { success: false, error: "Elige al menos un reproductor" };
    }

    const ip = await getClientIp();
    const { allowed } = await rateLimit(`sales-order-ip:${ip}`, 10, 60 * 60 * 1000);
    if (!allowed) {
        return { success: false, error: "Demasiados pedidos seguidos. Escríbenos directo por WhatsApp." };
    }

    const eliteIds = [...new Set(data.eliteIds)];
    const [elites, lots] = await Promise.all([
        prisma.product.findMany({
            where: { id: { in: eliteIds }, type: "REPRODUCTOR_PREMIUM", status: { not: "inactive" } },
            include: {
                images: { take: 1, orderBy: [{ isPrimary: "desc" }, { order: "asc" }] },
                reservations: { where: activeReservationWhere(), select: { id: true } },
            },
        }),
        prisma.product.findMany({
            where: { id: { in: data.lots.map((l) => l.id) }, type: "REPRODUCTOR_COMERCIAL", status: "active" },
        }),
    ]);

    const lines: string[] = [];
    const items: {
        productId: string;
        quantity: number;
        price: number;
        subtotal: number;
        productSnapshot: Prisma.InputJsonObject;
    }[] = [];

    for (const id of eliteIds) {
        const p = elites.find((e) => e.id === id);
        if (!p || isEliteSold(p.technicalData, p.stockQuantity)) {
            return { success: false, error: "Uno de los machos que elegiste ya se vendió. Actualiza la página." };
        }
        if (p.reservations.length) {
            return { success: false, error: "Uno de los machos que elegiste acaba de ser reservado por otro cliente. Actualiza la página." };
        }
        const tech = (p.technicalData ?? {}) as { codigo_jaula?: string; peso_gramos?: number };
        const code = tech.codigo_jaula || p.name;
        const price = Number(p.price);
        const weight = tech.peso_gramos ? ` (${tech.peso_gramos} g)` : "";
        lines.push(`• Macho Elite – Jaula ${code}${weight}: ${soles(price)}`);
        items.push({
            productId: p.id,
            quantity: 1,
            price,
            subtotal: price,
            productSnapshot: { name: `${p.name} – Jaula ${code}`, slug: p.slug, image: p.images[0]?.url ?? null, codigoJaula: code },
        });
    }

    for (const req of data.lots) {
        const p = lots.find((l) => l.id === req.id);
        if (!p) {
            return { success: false, error: "Uno de los lotes ya no está disponible. Actualiza la página." };
        }
        if (p.manageInventory && req.quantity > p.stockQuantity) {
            return { success: false, error: `Solo quedan ${p.stockQuantity} en "${p.name}".` };
        }
        const price = Number(p.price);
        const subtotal = price * req.quantity;
        lines.push(`• ${p.name} x${req.quantity}: ${soles(subtotal)}`);
        items.push({
            productId: p.id,
            quantity: req.quantity,
            price,
            subtotal,
            productSnapshot: { name: p.name, slug: p.slug, image: null },
        });
    }

    const total = items.reduce((sum, i) => sum + i.subtotal, 0);
    const orderNumber = `WA-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 1000)}`;

    // Link the order to the customer's account when signed in (and the
    // account still exists: a stale session must not break the order).
    const sessionUser = await getSessionUser();
    const user = sessionUser ? await prisma.user.findUnique({ where: { id: sessionUser.id }, select: { id: true } }) : null;
    const expiresAt = new Date(Date.now() + RESERVATION_HOURS * 60 * 60 * 1000);

    try {
        await prisma.$transaction(async (tx) => {
            // Serialize orders per elite male: two customers sending at the
            // same moment can't both reserve the same animal.
            for (const id of [...eliteIds].sort()) {
                await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${id}))`;
            }
            const taken = await tx.reservation.count({ where: { productId: { in: eliteIds }, ...activeReservationWhere() } });
            if (taken) throw new Error("RESERVED");

            await tx.order.create({
                data: {
                    userId: user?.id ?? null,
                    orderNumber,
                    customerName: data.customerName,
                    // Orders from this page come over WhatsApp, so there is no email;
                    // the admin's client list groups these by phone instead.
                    customerEmail: "",
                    customerPhone: data.customerPhone,
                    shippingAddress: { street: "Por coordinar", city: data.city, district: "", province: "" },
                    status: "PENDING",
                    paymentStatus: "PENDING",
                    paymentMethod: "WhatsApp",
                    shippingMethod: "Por coordinar",
                    shippingCost: 0,
                    subtotal: total,
                    discount: 0,
                    total,
                    notes: "Pedido desde el catálogo privado de reproductores",
                    items: { create: items },
                    reservations: { create: eliteIds.map((productId) => ({ productId, expiresAt })) },
                },
            });
        }, TX_OPTIONS);
    } catch (e) {
        if (e instanceof Error && e.message === "RESERVED") {
            return { success: false, error: "Uno de los machos que elegiste acaba de ser reservado por otro cliente. Actualiza la página." };
        }
        console.error("createSalesOrder transaction failed:", e);
        return { success: false, error: "No pudimos registrar tu pedido en este momento. Inténtalo otra vez o escríbenos por WhatsApp." };
    }

    revalidatePath("/admin/pedidos");
    revalidatePath("/admin/ventas");
    sendAdminOrderNotification(orderNumber, data.customerName, total).catch((err) =>
        console.error("Error sending admin notification for sales order:", err)
    );

    const message = [
        `Hola Granja Saosini, quiero hacer este pedido (N° ${orderNumber}):`,
        "",
        ...lines,
        "",
        `*Total: ${soles(total)}*`,
        "",
        `Nombre: ${data.customerName}`,
        `Ciudad/distrito: ${data.city}`,
        ...(eliteIds.length ? ["", `(Los machos quedan reservados ${RESERVATION_HOURS} horas mientras coordinamos.)`] : []),
    ].join("\n");

    return { success: true, orderNumber, message };
}
