import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getSalesCatalog, isValidSalesToken } from "@/lib/sales";
import Wave from "@/components/ui/Wave";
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
            <header className="relative isolate overflow-hidden bg-gradient-to-b from-[#E9F0E2] to-[#F1F5EC]">
                <div aria-hidden className="dots absolute left-[3%] top-24 w-44 h-36 text-primary/15 hidden md:block" />
                <div aria-hidden className="dots absolute right-[3%] top-10 w-44 h-36 text-secondary/40 hidden md:block" />
                <div className="relative">
                    <div className="h-1 bg-gradient-to-r from-secondary-dark via-secondary to-secondary-dark" />
                    <div className="max-w-6xl mx-auto px-4 pt-8 pb-8 text-center space-y-5">
                        <Image src="/images/logo-saosini-dark.svg" alt="Granja Saosini" width={170} height={48} className="mx-auto" priority />
                        <p className="eyebrow justify-center">Catálogo privado</p>
                        <h1 className="title-mix text-[2.6rem] md:text-6xl max-w-4xl mx-auto text-primary-dark">
                            Genética criada a <strong>4,100 metros</strong>, seleccionada <strong>uno por uno</strong>
                        </h1>
                        <p className="text-neutral-600 max-w-2xl mx-auto">
                            Machos elite y lotes de hembras para mejorar el peso, la precocidad y la producción de tu granja.
                            Lo que ves aquí es lo que hay hoy en nuestros galpones.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
                            {eliteAvailableCount > 0 && (
                                <span className="bg-secondary text-primary-dark font-semibold px-3 py-1 rounded-full">
                                    {eliteAvailableCount} {eliteAvailableCount === 1 ? "macho elite disponible" : "machos elite disponibles"}
                                </span>
                            )}
                            {soldCount > 0 && (
                                <span className="bg-white px-3 py-1 rounded-full ring-1 ring-neutral-200">{soldCount} ya vendidos de esta selección</span>
                            )}
                            <span className="bg-white px-3 py-1 rounded-full ring-1 ring-neutral-200">Actualizado al {updatedAt}</span>
                        </div>
                        <a href="#catalogo" className="btn-primary px-8 py-3.5">
                            Ver reproductores disponibles
                        </a>
                    </div>
                </div>

                {/* Real galpón with a real cuy on its podium */}
                <div className="relative h-[300px] sm:h-[380px] md:h-[420px]">
                    <Image
                        src="/images/home/granja-cuyes-reproductores-cusco.webp"
                        alt="Pozas de cuyes en el galpón de la Granja Saosini"
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover object-[center_60%] -z-10"
                    />
                    <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#F1F5EC] to-transparent" />
                    <div className="absolute inset-x-0 bottom-14 sm:bottom-20 flex justify-center">
                        <div className="relative w-[78%] sm:w-[52%] md:w-[38%] max-w-[460px]">
                            <Image
                                src="/images/fresh/cuy-recorte-2.webp"
                                alt="Cuy reproductor de la Granja Saosini (foto real)"
                                width={1400}
                                height={736}
                                sizes="(max-width: 640px) 66vw, 400px"
                                className="relative z-10 w-[84%] mx-auto h-auto drop-shadow-[0_16px_14px_rgba(4,23,12,0.35)] -mb-5 sm:-mb-6"
                            />
                            <div aria-hidden className="relative">
                                <div className="absolute -bottom-3 inset-x-[6%] h-8 rounded-[50%] bg-black/45 blur-xl" />
                                <div className="relative h-16 sm:h-24 bg-gradient-to-r from-[#A9BA9C] via-[#F7FAF3] to-[#A9BA9C] rounded-b-[50%_28%]">
                                    <div className="absolute inset-x-0 top-5 h-2 bg-gradient-to-r from-secondary-dark via-secondary to-secondary-dark" />
                                    <div className="absolute inset-x-0 -top-7 sm:-top-8 h-14 sm:h-16 rounded-[50%] bg-gradient-to-b from-[#DCE6D2] to-white ring-[3px] ring-white shadow-[inset_0_6px_14px_rgba(4,23,12,0.12)]" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <Wave className="text-neutral-50" />
                </div>
            </header>

            <div className="relative z-10 -mt-6 sm:-mt-10 px-4">
                <TrustStats />
            </div>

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
