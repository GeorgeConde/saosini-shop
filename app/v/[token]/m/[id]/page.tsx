import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, Scale, Tag } from "lucide-react";
import prisma from "@/lib/prisma";
import { activeReservationWhere, isValidSalesToken, toElite } from "@/lib/sales";
import { waLink } from "@/lib/site";
import ShareButtons from "@/components/ventas/ShareMaleButtons";

export const dynamic = "force-dynamic";

async function loadMale(id: string) {
    const p = await prisma.product.findFirst({
        where: { id, type: "REPRODUCTOR_PREMIUM", status: { not: "inactive" } },
        include: {
            images: { orderBy: [{ isPrimary: "desc" }, { order: "asc" }] },
            reservations: { where: activeReservationWhere(), select: { id: true } },
        },
    });
    return p ? toElite(p) : null;
}

/**
 * One elite male, behind the same secret link as the private catalog. Its
 * og:image is the animal's photo, so sharing it on WhatsApp shows the cuy.
 */
export async function generateMetadata({ params }: { params: Promise<{ token: string; id: string }> }): Promise<Metadata> {
    const { token, id } = await params;
    if (!isValidSalesToken(token)) return { robots: { index: false, follow: false } };
    const m = await loadMale(id);
    if (!m) return { robots: { index: false, follow: false } };
    const title = `Macho elite – Jaula ${m.code}${m.weightGrams ? ` · ${m.weightGrams} g` : ""} · S/ ${m.price}`;
    return {
        title,
        robots: { index: false, follow: false, nocache: true },
        openGraph: {
            title: `${title} – Granja Saosini`,
            description: "Macho reproductor seleccionado, listo para empadre. Granja Saosini, Cusco.",
            images: m.images[0] ? [{ url: m.images[0] }] : [{ url: "/images/brand/og-catalogo.jpg", width: 1200, height: 630 }],
        },
    };
}

export default async function MalePage({ params }: { params: Promise<{ token: string; id: string }> }) {
    const { token, id } = await params;
    if (!isValidSalesToken(token)) notFound();
    const m = await loadMale(id);
    if (!m) notFound();

    const status = m.sold ? "Vendido" : m.reserved ? "Reservado" : "Disponible";
    const statusClass = m.sold ? "bg-red-600" : m.reserved ? "bg-amber-500" : "bg-green-600";

    return (
        <div className="min-h-screen bg-neutral-50 text-neutral-900">
            <div className="max-w-3xl mx-auto px-4 py-8 space-y-5">
                <Link href={`/v/${token}`} className="inline-flex items-center gap-1 text-sm text-neutral-600 hover:text-neutral-900">
                    <ArrowLeft className="w-4 h-4" /> Ver todo el catálogo
                </Link>
                <div className="bg-white rounded-3xl overflow-hidden border border-neutral-100">
                    <div className="relative aspect-square sm:aspect-[4/3] bg-neutral-100">
                        {m.images[0] && <Image src={m.images[0]} alt={`Macho elite jaula ${m.code}`} fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />}
                        <span className={`absolute top-3 right-3 ${statusClass} text-white text-sm font-bold px-3 py-1 rounded-full`}>{status}</span>
                    </div>
                    <div className="p-6 space-y-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-secondary-dark">Macho elite · listo para empadre</p>
                        <h1 className="text-3xl font-display font-bold">Jaula {m.code}</h1>
                        <div className="flex gap-6 text-lg">
                            <span className="flex items-center gap-2"><Scale className="w-5 h-5 text-primary" /> {m.weightGrams ? `${m.weightGrams.toLocaleString("es-PE")} g` : "—"}</span>
                            <span className="flex items-center gap-2 font-bold"><Tag className="w-5 h-5 text-primary" /> S/ {m.price}</span>
                        </div>
                        {m.images.length > 1 && (
                            <div className="grid grid-cols-4 gap-2">
                                {m.images.slice(1, 5).map((src) => (
                                    <div key={src} className="relative aspect-square rounded-xl overflow-hidden bg-neutral-100">
                                        <Image src={src} alt={`Jaula ${m.code}`} fill className="object-cover" sizes="25vw" />
                                    </div>
                                ))}
                            </div>
                        )}
                        {status === "Disponible" ? (
                            <a
                                href={waLink(`Hola Granja Saosini, me interesa el macho elite de la jaula ${m.code} (S/ ${m.price}).`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 rounded-xl"
                            >
                                <MessageCircle className="w-5 h-5" /> Lo quiero
                            </a>
                        ) : (
                            <Link href={`/v/${token}`} className="block text-center bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl">
                                Ver machos disponibles
                            </Link>
                        )}
                        <ShareButtons code={m.code} />
                    </div>
                </div>
            </div>
        </div>
    );
}
