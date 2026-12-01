import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";
import { activeEntitlementWhere } from "@/lib/access-core";

export { activeEntitlementWhere, computeExpiry, approvePayment } from "@/lib/access-core";

/**
 * Paid access. Every course, tool or membership is an Offering; a user can
 * use it while they hold an active Entitlement. Gated pages call
 * requireAccess("slug"); nothing else needs to know how access was granted.
 */

export type SessionUser = { id: string; name?: string | null; email?: string | null; role: "ADMIN" | "CUSTOMER" };

export async function getSessionUser(): Promise<SessionUser | null> {
    const session = await getServerSession(authOptions);
    const u = session?.user as (SessionUser & { id?: string }) | undefined;
    if (!u?.id) return null;
    return { id: u.id, name: u.name, email: u.email, role: u.role === "ADMIN" ? "ADMIN" : "CUSTOMER" };
}

export async function hasAccess(userId: string, offeringSlug: string): Promise<boolean> {
    const count = await prisma.entitlement.count({
        where: { userId, offering: { slug: offeringSlug }, ...activeEntitlementWhere() },
    });
    return count > 0;
}

/**
 * For gated pages: returns the user when they have access, otherwise the
 * reason, so the page can show login or purchase instead of the content.
 * Admins always have access (to review content).
 */
export async function requireAccess(
    offeringSlug: string
): Promise<{ ok: true; user: SessionUser } | { ok: false; reason: "login" | "purchase"; user: SessionUser | null }> {
    const user = await getSessionUser();
    if (!user) return { ok: false, reason: "login", user: null };
    if (user.role === "ADMIN" || (await hasAccess(user.id, offeringSlug))) return { ok: true, user };
    return { ok: false, reason: "purchase", user };
}
