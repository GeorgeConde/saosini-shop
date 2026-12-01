import { timingSafeEqual } from "crypto";
import prisma from "@/lib/prisma";

/**
 * Data for the private sales page (/v/[token]).
 *
 * The products shown here are written by the AgroApp Android app straight
 * into the Product tables:
 *  - Elite males: type REPRODUCTOR_PREMIUM, status "draft" (so they stay out
 *    of the public catalog), one row per animal, details in technicalData:
 *    { estado: "Disponible" | "Vendido", peso_gramos, codigo_jaula, categoria_precio }.
 *  - Commercial lots: type REPRODUCTOR_COMERCIAL, status "active", sold by
 *    unit from stockQuantity, with the weekly corral video in ProductVideo.
 * Nothing here writes to those rows: the app stays the source of truth.
 */

export { WHATSAPP_NUMBER } from "@/lib/site";

export type EliteMale = {
    id: string;
    code: string;
    weightGrams: number | null;
    price: number;
    images: string[];
    sold: boolean;
    /** Held by someone else's pending order (see RESERVATION_HOURS). */
    reserved: boolean;
};

export type CommercialLot = {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    videoUrl: string | null;
    images: string[];
};

type EliteTech = {
    estado?: string;
    peso_gramos?: number | string;
    codigo_jaula?: string;
};

function readEliteTech(value: unknown): EliteTech {
    return value && typeof value === "object" ? (value as EliteTech) : {};
}

/** How long an elite male stays held after a customer orders it. */
export const RESERVATION_HOURS = 24;

/** Prisma filter for reservations that still hold their product. */
export const activeReservationWhere = () => ({ status: "ACTIVE" as const, expiresAt: { gt: new Date() } });

export function isEliteSold(technicalData: unknown, stockQuantity: number): boolean {
    const estado = readEliteTech(technicalData).estado ?? "";
    return estado.trim().toLowerCase() === "vendido" || stockQuantity <= 0;
}

export function toElite(p: {
    id: string;
    name: string;
    price: unknown;
    stockQuantity: number;
    technicalData: unknown;
    images: { url: string }[];
    reservations?: { id: string }[];
}): EliteMale {
    const tech = readEliteTech(p.technicalData);
    const weight = Number(tech.peso_gramos);
    return {
        id: p.id,
        // Older rows may lack codigo_jaula; fall back to the "Macho 05" name.
        code: tech.codigo_jaula?.trim() || p.name.replace(/^macho\s*/i, ""),
        weightGrams: Number.isFinite(weight) && weight > 0 ? weight : null,
        price: Number(p.price),
        images: p.images.map((i) => i.url),
        sold: isEliteSold(p.technicalData, p.stockQuantity),
        reserved: (p.reservations?.length ?? 0) > 0,
    };
}

export async function getSalesCatalog(): Promise<{ elites: EliteMale[]; lots: CommercialLot[] }> {
    const [eliteRows, lotRows] = await Promise.all([
        prisma.product.findMany({
            where: { type: "REPRODUCTOR_PREMIUM", status: { not: "inactive" } },
            include: {
                images: { orderBy: [{ isPrimary: "desc" }, { order: "asc" }] },
                reservations: { where: activeReservationWhere(), select: { id: true } },
            },
        }),
        prisma.product.findMany({
            where: { type: "REPRODUCTOR_COMERCIAL", status: "active" },
            include: {
                images: { orderBy: [{ isPrimary: "desc" }, { order: "asc" }] },
                videos: true,
            },
            orderBy: { name: "asc" },
        }),
    ]);

    // Available first, then reserved, then sold; within each group by cage code.
    const rank = (e: EliteMale) => (e.sold ? 2 : e.reserved ? 1 : 0);
    const elites = eliteRows
        .map(toElite)
        .sort((a, b) => rank(a) - rank(b) || a.code.localeCompare(b.code, "es", { numeric: true }));

    const lots = lotRows.map((p) => ({
        id: p.id,
        name: p.name,
        description: p.description,
        price: Number(p.price),
        stock: p.stockQuantity,
        // ProductVideo has no timestamp; the app appends a new row per weekly
        // corral video, and cuid ids sort by creation time, so the max id is
        // the latest upload.
        videoUrl: p.videos.length
            ? [...p.videos].sort((a, b) => b.id.localeCompare(a.id))[0].url
            : null,
        images: p.images.map((i) => i.url),
    }));

    return { elites, lots };
}

/** Public "desde S/ X" figures for the catalog guide page. */
export async function getReferencePrices(): Promise<{ eliteFrom: number | null; lotFrom: number | null }> {
    const { elites, lots } = await getSalesCatalog();
    const available = elites.filter((e) => !e.sold && !e.reserved).map((e) => e.price);
    return {
        eliteFrom: available.length ? Math.min(...available) : null,
        lotFrom: lots.length ? Math.min(...lots.map((l) => l.price)) : null,
    };
}

/**
 * The private page lives at /v/<SALES_LINK_TOKEN>. Changing the env var in
 * Vercel (and redeploying) invalidates every link handed out before.
 */
export function isValidSalesToken(token: string | undefined | null): boolean {
    const expected = process.env.SALES_LINK_TOKEN;
    if (!expected || !token) return false;
    const a = Buffer.from(token);
    const b = Buffer.from(expected);
    return a.length === b.length && timingSafeEqual(a, b);
}
