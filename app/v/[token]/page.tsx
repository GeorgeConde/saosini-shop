import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getSalesCatalog, isValidSalesToken } from "@/lib/sales";
import SalesCatalog from "@/components/ventas/SalesCatalog";
import prisma from "@/lib/prisma";
import { getSessionUser } from "@/lib/access";
import LeadForm from "@/components/leads/LeadForm";
import { FarmTour, Guarantees, HowToBuy, SalesFaq, SelectionProcess, Testimonials, TrustStats, WhyUs } from "@/components/ventas/TrustSections";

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
    const eliteAvailableCount = elites.filter((e) => !e.sold && !e.reserved).length;
    const noEliteAvailable = eliteAvailableCount === 0;
    const soldCount = elites.filter((e) => e.sold).length;
    const updatedAt = new Intl.DateTimeFormat("es-PE", {
        day: "numeric",
        month: "long",
        timeZone: "America/Lima",
    }).format(new Date());

    return (
        <div className="min-h-screen bg-neutral-50 text-neutral-900">
            <header className="relative bg-primary-dark text-white overflow-hidden">
                <Image
                    src="/images/home/granja-cuyes-reproductores-cusco.webp"
                    alt=""
                    fill
                    priority
                    className="object-cover opacity-20"
                    sizes="100vw"
                />
                <div className="relative">
                    <div className="h-1 bg-gradient-to-r from-secondary-dark via-secondary to-secondary-dark" />
                    <div className="max-w-6xl mx-auto px-4 pt-8 pb-10 text-center space-y-4">
                        <Image src="/images/logo-saosini.svg" alt="Granja Saosini" width={170} height={48} className="mx-auto" priority />
                        <p className="text-xs font-bold tracking-widest uppercase text-secondary">Catálogo privado de reproductores</p>
                        <h1 className="text-3xl md:text-5xl font-display font-bold leading-tight max-w-3xl mx-auto">
                            Genética criada a 4,100 metros, seleccionada uno por uno
                        </h1>
                        <p className="text-white/80 max-w-2xl mx-auto">
                            Machos elite y lotes de hembras para mejorar el peso, la precocidad y la producción de tu granja.
                            Lo que ves aquí es lo que hay hoy en nuestros galpones.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
                            {eliteAvailableCount > 0 && (
                                <span className="bg-green-600 text-white font-semibold px-3 py-1 rounded-full">
                                    {eliteAvailableCount} {eliteAvailableCount === 1 ? "macho elite disponible" : "machos elite disponibles"}
                                </span>
                            )}
                            {soldCount > 0 && (
                                <span className="bg-white/15 px-3 py-1 rounded-full">{soldCount} ya vendidos de esta selección</span>
                            )}
                            <span className="bg-white/15 px-3 py-1 rounded-full">Actualizado al {updatedAt}</span>
                        </div>
                        <a href="#catalogo" className="inline-block bg-secondary hover:bg-secondary-dark text-primary-dark font-bold px-8 py-3 rounded-xl shadow-lg">
                            Ver reproductores disponibles
                        </a>
                        <div className="pt-4">
                            <TrustStats />
                        </div>
                    </div>
                </div>
            </header>

            <WhyUs />

            <div id="catalogo" className="scroll-mt-4">
                <SalesCatalog token={token} elites={elites} lots={lots} prefill={prefill} />
            </div>

            <FarmTour />
            <SelectionProcess />
            <Testimonials />
            <Guarantees />
            <HowToBuy />
            <SalesFaq />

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
