'use server';

import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { RESERVATION_HOURS } from "@/lib/sales";
import { confirmSaleTx } from "@/lib/sales-admin-core";

type Result = { success: true } | { success: false; error: string };

function refresh() {
    revalidatePath("/admin/ventas");
    revalidatePath("/admin/pedidos");
    revalidatePath("/cuenta");
    revalidatePath("/v/[token]", "page");
    revalidatePath("/catalogo");
}

/**
 * Confirms a WhatsApp sale: elite males in the order are marked "Vendido" in
 * technicalData.estado — the same field the Android app uses, so the app and
 * the web agree — and, if asked, the lots' stock is reduced.
 */
export async function confirmSale(orderId: string, opts: { reduceLotStock: boolean }): Promise<Result> {
    const auth = await requireAdmin();
    if (!auth.authorized) return { success: false, error: auth.error };

    try {
        await confirmSaleTx(orderId, opts.reduceLotStock);
    } catch (e) {
        if (e instanceof Error && e.message === "CANCELLED") return { success: false, error: "Este pedido está cancelado." };
        console.error("confirmSale:", e);
        return { success: false, error: "No se pudo confirmar la venta." };
    }
    refresh();
    return { success: true };
}

/** Cancels the order and frees its reserved males. */
export async function cancelSale(orderId: string): Promise<Result> {
    const auth = await requireAdmin();
    if (!auth.authorized) return { success: false, error: auth.error };
    await prisma.$transaction([
        prisma.reservation.updateMany({ where: { orderId, status: "ACTIVE" }, data: { status: "RELEASED" } }),
        prisma.order.update({ where: { id: orderId }, data: { status: "CANCELLED" } }),
    ]);
    refresh();
    return { success: true };
}

/** Gives the customer more time: active (or just-expired) holds get another period. */
export async function extendReservation(orderId: string): Promise<Result> {
    const auth = await requireAdmin();
    if (!auth.authorized) return { success: false, error: auth.error };
    const expiresAt = new Date(Date.now() + RESERVATION_HOURS * 60 * 60 * 1000);
    // Only re-hold males nobody else has reserved in the meantime.
    const mine = await prisma.reservation.findMany({ where: { orderId, status: "ACTIVE" } });
    for (const r of mine) {
        const other = await prisma.reservation.count({ where: { productId: r.productId, status: "ACTIVE", expiresAt: { gt: new Date() }, orderId: { not: orderId } } });
        if (!other) await prisma.reservation.update({ where: { id: r.id }, data: { expiresAt } });
    }
    refresh();
    return { success: true };
}
