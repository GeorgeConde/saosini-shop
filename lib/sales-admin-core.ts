import { Prisma } from "@prisma/client";
import prisma from "@/lib/prisma";

/**
 * Session-free core of "confirm sale" (the server action checks ADMIN first).
 * Elite males in the order get technicalData.estado = "Vendido" — the field the
 * Android app uses — and lots lose the sold quantity if reduceLotStock.
 * Throws Error("CANCELLED") for cancelled orders.
 */
export async function confirmSaleTx(orderId: string, reduceLotStock: boolean) {
    await prisma.$transaction(async (tx) => {
        const order = await tx.order.findUniqueOrThrow({ where: { id: orderId }, include: { items: { include: { product: true } } } });
        if (order.status === "CANCELLED") throw new Error("CANCELLED");
        for (const item of order.items) {
            const p = item.product;
            if (p.type === "REPRODUCTOR_PREMIUM") {
                const tech = (p.technicalData && typeof p.technicalData === "object" ? p.technicalData : {}) as Prisma.JsonObject;
                await tx.product.update({ where: { id: p.id }, data: { technicalData: { ...tech, estado: "Vendido" } } });
            } else if (p.type === "REPRODUCTOR_COMERCIAL" && reduceLotStock && p.manageInventory) {
                await tx.product.update({ where: { id: p.id }, data: { stockQuantity: Math.max(0, p.stockQuantity - item.quantity) } });
            }
        }
        await tx.reservation.updateMany({ where: { orderId, status: "ACTIVE" }, data: { status: "CONFIRMED" } });
        await tx.order.update({ where: { id: orderId }, data: { status: "PROCESSING", paymentStatus: "PAID" } });
    }, { maxWait: 10_000, timeout: 20_000 });
}
