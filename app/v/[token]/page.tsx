import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getSalesCatalog, isValidSalesToken } from "@/lib/sales";
import SalesCatalog from "@/components/ventas/SalesCatalog";
import prisma from "@/lib/prisma";
import { getSessionUser } from "@/lib/access";
import LeadForm from "@/components/leads/LeadForm";

// Stock and sold status change from the app at any time: always render fresh.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Catálogo de Reproductores",
    robots: { index: false, follow: false, nocache: true },
    // WhatsApp shows this preview when the private link is shared.
    openGraph: {
        title: "Catálogo de reproductores – Granja Saosini",
        description: "Machos elite y lotes comerciales disponibles. Elige y envía tu pedido por WhatsApp.",
        images: [{ url: "/images/brand/og-catalogo.jpg", width: 1200, height: 630 }],
    },
};

export default async function PrivateSalesPage({ params }: { params: Promise<{ token: string }> }) {
    const { token } = await params;
    if (!isValidSalesToken(token)) notFound();

    const [{ elites, lots }, sessionUser] = await Promise.all([getSalesCatalog(), getSessionUser()]);
    const account = sessionUser
        ? await prisma.user.findUnique({ where: { id: sessionUser.id }, select: { name: true, phone: true } })
        : null;
    const prefill = account ? { name: account.name ?? "", phone: account.phone ?? "" } : undefined;
    const noEliteAvailable = !elites.some((e) => !e.sold && !e.reserved);
    const updatedAt = new Intl.DateTimeFormat("es-PE", {
        day: "numeric",
        month: "long",
        timeZone: "America/Lima",
    }).format(new Date());

    return (
        <div className="min-h-screen bg-neutral-50 text-neutral-900">
            <header className="bg-primary-dark text-white">
                <div className="h-1 bg-gradient-to-r from-secondary-dark via-secondary to-secondary-dark" />
                <div className="max-w-6xl mx-auto px-4 py-8 text-center space-y-3">
                    <Image
                        src="/images/logo-saosini.svg"
                        alt="Granja Saosini"
                        width={170}
                        height={48}
                        className="mx-auto"
                        priority
                    />
                    <h1 className="text-2xl md:text-3xl font-display font-bold">Catálogo de Reproductores</h1>
                    <p className="text-white/70 text-sm">Disponibilidad actualizada al {updatedAt}</p>
                </div>
            </header>

            <SalesCatalog token={token} elites={elites} lots={lots} prefill={prefill} />

            <section className="max-w-3xl mx-auto px-4 pb-32">
                <div className="bg-white rounded-3xl p-6 border border-neutral-100">
                    <h2 className="text-xl font-display font-bold text-neutral-900">
                        {noEliteAvailable ? "¿Te avisamos cuando lleguen nuevos machos elite?" : "¿Buscas algo que no ves aquí?"}
                    </h2>
                    <p className="text-sm text-neutral-600 mt-1 mb-4">Déjanos tu WhatsApp y te escribimos apenas tengamos nuevos ejemplares.</p>
                    <LeadForm source="catalogo-privado" defaultInterest="machos-elite" prefill={prefill} />
                </div>
            </section>
        </div>
    );
}
