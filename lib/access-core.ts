import { Prisma } from "@prisma/client";
import prisma from "@/lib/prisma";

/**
 * Session-free access logic (used by server actions and by scripts/tests).
 */

/** Prisma filter for entitlements that are valid right now. */
export function activeEntitlementWhere(now = new Date()): Prisma.EntitlementWhereInput {
    return {
        revokedAt: null,
        startsAt: { lte: now },
        OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
    };
}

/**
 * Expiry for a new entitlement. Renewing before expiry stacks the new
 * period on top of the current one instead of losing the remaining days.
 */
export async function computeExpiry(
    tx: Prisma.TransactionClient,
    userId: string,
    offering: { id: string; durationDays: number | null }
): Promise<Date | null> {
    if (!offering.durationDays) return null;
    const now = new Date();
    const current = await tx.entitlement.findFirst({
        where: { userId, offeringId: offering.id, ...activeEntitlementWhere(now) },
        orderBy: { expiresAt: "desc" },
    });
    const base = current?.expiresAt && current.expiresAt > now ? current.expiresAt : now;
    return new Date(base.getTime() + offering.durationDays * 24 * 60 * 60 * 1000);
}

/** Marks a pending payment APPROVED and grants the entitlement, atomically. */
export async function approvePayment(paymentId: string, reviewerId: string | null): Promise<"ok" | "not_pending"> {
    try {
        await prisma.$transaction(async (tx) => {
            // Conditional update: two admins approving at once can't grant twice.
            const res = await tx.accessPayment.updateMany({
                where: { id: paymentId, status: "PENDING" },
                data: { status: "APPROVED", reviewedAt: new Date(), reviewedById: reviewerId },
            });
            if (res.count === 0) throw new Error("NOT_PENDING");
            const payment = await tx.accessPayment.findUniqueOrThrow({ where: { id: paymentId }, include: { offering: true } });
            await tx.entitlement.create({
                data: {
                    userId: payment.userId,
                    offeringId: payment.offeringId,
                    expiresAt: await computeExpiry(tx, payment.userId, payment.offering),
                    source: "payment",
                    paymentId: payment.id,
                },
            });
        }, { maxWait: 10_000, timeout: 20_000 });
        return "ok";
    } catch (e) {
        if (e instanceof Error && e.message === "NOT_PENDING") return "not_pending";
        throw e;
    }
}
