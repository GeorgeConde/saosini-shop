'use server';

import { revalidatePath } from "next/cache";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { approvePayment, computeExpiry } from "@/lib/access-core";

type Result = { success: true } | { success: false; error: string };

function refresh() {
    revalidatePath("/admin/pagos");
    revalidatePath("/admin/ofertas");
    revalidatePath("/cuenta");
}

/** Approves a pending payment and grants (or extends) the access. */
export async function approveAccessPayment(paymentId: string): Promise<Result> {
    const auth = await requireAdmin();
    if (!auth.authorized) return { success: false, error: auth.error };

    try {
        if ((await approvePayment(paymentId, auth.userId)) === "not_pending") return { success: false, error: "Este pago ya fue revisado." };
    } catch (e) {
        console.error("approveAccessPayment:", e);
        return { success: false, error: "No se pudo aprobar el pago." };
    }
    refresh();
    return { success: true };
}

export async function rejectAccessPayment(paymentId: string, note: string): Promise<Result> {
    const auth = await requireAdmin();
    if (!auth.authorized) return { success: false, error: auth.error };
    const res = await prisma.accessPayment.updateMany({
        where: { id: paymentId, status: "PENDING" },
        data: { status: "REJECTED", reviewNote: note.slice(0, 300) || null, reviewedAt: new Date(), reviewedById: auth.userId },
    });
    if (res.count === 0) return { success: false, error: "Este pago ya fue revisado." };
    refresh();
    return { success: true };
}

/** Gives access without a payment (gifts, cash sales, courtesy). */
export async function grantAccessManually(email: string, offeringId: string): Promise<Result> {
    const auth = await requireAdmin();
    if (!auth.authorized) return { success: false, error: auth.error };
    const user = await prisma.user.findFirst({ where: { email: { equals: email.trim(), mode: "insensitive" } } });
    if (!user) return { success: false, error: "No hay una cuenta con ese correo. El cliente debe registrarse primero." };
    const offering = await prisma.offering.findUnique({ where: { id: offeringId } });
    if (!offering) return { success: false, error: "Oferta no encontrada." };
    await prisma.$transaction(async (tx) => {
        await tx.entitlement.create({
            data: { userId: user.id, offeringId, expiresAt: await computeExpiry(tx, user.id, offering), source: "manual" },
        });
    });
    refresh();
    return { success: true };
}

export async function revokeEntitlement(entitlementId: string): Promise<Result> {
    const auth = await requireAdmin();
    if (!auth.authorized) return { success: false, error: auth.error };
    await prisma.entitlement.update({ where: { id: entitlementId }, data: { revokedAt: new Date() } });
    refresh();
    return { success: true };
}

const offeringSchema = z.object({
    id: z.string().optional(),
    slug: z.string().trim().toLowerCase().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Slug: solo minúsculas, números y guiones").max(80),
    kind: z.enum(["COURSE", "TOOL", "MEMBERSHIP"]),
    title: z.string().trim().min(3).max(150),
    summary: z.string().trim().min(10, "Escribe un resumen corto").max(300),
    description: z.string().trim().max(10000).optional().or(z.literal("")),
    price: z.coerce.number().positive("Precio inválido").max(99999),
    durationDays: z.coerce.number().int().positive().max(3650).optional().or(z.literal("").transform(() => undefined)),
    active: z.boolean(),
});

export async function saveOffering(raw: unknown): Promise<Result> {
    const auth = await requireAdmin();
    if (!auth.authorized) return { success: false, error: auth.error };
    const parsed = offeringSchema.safeParse(raw);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message || "Datos inválidos" };
    const { id, description, durationDays, ...data } = parsed.data;
    const payload = { ...data, description: description || null, durationDays: durationDays ?? null };
    try {
        if (id) await prisma.offering.update({ where: { id }, data: payload });
        else await prisma.offering.create({ data: payload });
    } catch (e) {
        if (e instanceof Error && e.message.includes("Unique constraint")) return { success: false, error: "Ya existe una oferta con ese slug." };
        throw e;
    }
    refresh();
    return { success: true };
}
