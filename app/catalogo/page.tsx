import Image from "next/image";
import { MessageCircle, Scale, ShieldCheck, Sparkles, Users } from "lucide-react";
import { getReferencePrices, getSalesCatalog } from "@/lib/sales";
import { WHATSAPP_NUMBER } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { REGIONS } from "@/lib/regions";
import LeadForm from "@/components/leads/LeadForm";

// Reference prices follow what the app registers; refresh every 10 minutes.
export const revalidate = 600;

export const metadata = pageMetadata({
    title: "Cuyes reproductores en venta: machos elite y lotes",
    description: "Machos elite de 1200 a 1500 g listos para empadre y lotes comerciales de hembras desde S/ 50. Genética Saosini con envíos al sur del Perú y Lima. Pide el catálogo por WhatsApp.",
    path: "/catalogo",
    image: { url: "/images/brand/og-catalogo.jpg", width: 1200, height: 630, alt: "Catálogo de cuyes reproductores Saosini" },
});

const waLink = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/**
 * Public guide to the breeding lines. On purpose it shows no stock, cart or
 * per-animal prices: the full catalog is the private /v/ page, shared by
 * WhatsApp. Reference prices ("desde S/ X") come from the same data.
 */
export default async function CatalogGuidePage() {
    const [{ eliteFrom, lotFrom }, { elites }] = await Promise.all([getReferencePrices(), getSalesCatalog()]);
    const photos = elites.filter((e) => !e.sold && e.images[0]).slice(0, 4).map((e) => e.images[0]);

    const lines = [
        {
            title: "Machos Elite",
            desc: "Machos de 1200 a 1500 g, listos para empadre. Cada uno se selecciona y fotografía de forma individual.",
            points: ["Listos para empadre", "Peso y jaula identificados", "Selección individual"],
            price: eliteFrom,
            unit: "por macho",
            cta: "Quiero ver los machos elite disponibles",
        },
        {
            title: "Lotes Comerciales",
            desc: "Hembras de 400 a 500 g y machos jóvenes para iniciar o renovar tu plantel. Elige tus ejemplares con el video del corral de la semana.",
            points: ["Hembras 400–500 g", "Machos jóvenes", "Video semanal del corral"],
            price: lotFrom,
            unit: "por unidad",
            cta: "Quiero ver los lotes comerciales disponibles",
        },
    ];

    return (
        <div className="bg-neutral-50">
            <section className="relative bg-primary-dark text-white overflow-hidden">
                <Image
                    src="/images/home/granja-cuyes-reproductores-cusco.webp"
                    alt="Granja de cuyes reproductores Saosini"
                    fill
                    priority
                    className="object-cover opacity-30"
                    sizes="100vw"
                />
                <div className="relative max-w-5xl mx-auto px-4 py-16 md:py-24 text-center space-y-5">
                    <h1 className="text-4xl md:text-5xl font-display font-bold">Cuyes Reproductores Saosini</h1>
                    <p className="text-lg text-white/85 max-w-2xl mx-auto">
                        Genética seleccionada para productividad. Te enviamos el catálogo actualizado, con fotos, pesos y precios de cada ejemplar, por WhatsApp.
                    </p>
                    <a
                        href={waLink("Hola Granja Saosini, quisiera recibir el catálogo de reproductores.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-xl shadow-xl transition-colors"
                    >
                        <MessageCircle className="w-5 h-5" />
                        Pide el catálogo por WhatsApp
                    </a>
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-2 gap-6">
                {lines.map((line) => (
                    <div key={line.title} className="bg-white rounded-3xl p-8 border border-neutral-100 shadow-sm flex flex-col">
                        <h2 className="text-2xl font-display font-bold text-neutral-900">{line.title}</h2>
                        <p className="text-neutral-600 mt-3">{line.desc}</p>
                        <ul className="mt-5 space-y-2">
                            {line.points.map((p) => (
                                <li key={p} className="flex items-center gap-2 text-neutral-700">
                                    <Sparkles className="w-4 h-4 text-secondary" />
                                    {p}
                                </li>
                            ))}
                        </ul>
                        <div className="mt-auto pt-6 flex items-end justify-between gap-4">
                            {line.price !== null ? (
                                <p>
                                    <span className="text-sm text-neutral-500 block">Desde</span>
                                    <span className="text-3xl font-bold text-primary">S/ {line.price}</span>
                                    <span className="text-sm text-neutral-500"> {line.unit}</span>
                                </p>
                            ) : (
                                <p className="text-neutral-500">Consulta disponibilidad</p>
                            )}
                            <a
                                href={waLink(`Hola Granja Saosini, ${line.cta.toLowerCase()}.`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="shrink-0 inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-5 py-3 rounded-xl transition-colors"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Consultar
                            </a>
                        </div>
                    </div>
                ))}
            </section>

            {photos.length > 0 && (
                <section className="max-w-6xl mx-auto px-4 pb-14">
                    <h2 className="text-2xl font-display font-bold text-neutral-900 mb-5 text-center">Algunos de nuestros ejemplares</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {photos.map((src, i) => (
                            <div key={src} className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-200">
                                <Image src={src} alt={`Cuy reproductor Saosini ${i + 1}`} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <section className="max-w-6xl mx-auto px-4 pb-14 grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl p-7 border border-neutral-100">
                    <h2 className="text-xl font-display font-bold text-neutral-900 mb-3">Guías para comprar bien</h2>
                    <ul className="space-y-2">
                        <li><Link href="/blog/precio-cuy-reproductor" className="text-primary font-semibold hover:underline">¿Cuánto cuesta un cuy reproductor?</Link></li>
                        <li><Link href="/blog/machos-elite-o-lotes-comerciales" className="text-primary font-semibold hover:underline">Machos elite o lotes comerciales: ¿qué te conviene?</Link></li>
                        <li><Link href="/blog/seleccion-y-empadre-como-mejorar-la-genetica-de-tu-granja" className="text-primary font-semibold hover:underline">Selección y empadre: cómo mejorar tu genética</Link></li>
                    </ul>
                </div>
                <div className="bg-white rounded-3xl p-7 border border-neutral-100">
                    <h2 className="text-xl font-display font-bold text-neutral-900 mb-3">Enviamos a</h2>
                    <div className="flex flex-wrap gap-2">
                        {REGIONS.map((r) => (
                            <Link key={r.slug} href={`/cuyes-reproductores/${r.slug}`} className="px-4 py-2 rounded-full bg-neutral-100 hover:bg-primary hover:text-white text-sm font-semibold text-neutral-700 transition-colors">
                                {r.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="max-w-3xl mx-auto px-4 pb-14">
                <div className="bg-white rounded-3xl p-7 border border-neutral-100">
                    <h2 className="text-2xl font-display font-bold text-neutral-900">¿Te avisamos cuando haya nuevos reproductores?</h2>
                    <p className="text-neutral-600 mt-1 mb-5">Déjanos tu WhatsApp y te enviamos el catálogo apenas tengamos nuevos machos elite o lotes.</p>
                    <LeadForm source="catalogo" />
                </div>
            </section>

            <section className="bg-white border-t border-neutral-100">
                <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                    {[
                        { icon: Scale, title: "Peso verificado", text: "Cada macho elite se pesa y registra antes de ofrecerse." },
                        { icon: ShieldCheck, title: "Sanidad", text: "Ejemplares criados con manejo sanitario y nutricional técnico." },
                        { icon: Users, title: "Asesoría", text: "Te acompañamos en el empadre y manejo de tus nuevos reproductores." },
                    ].map(({ icon: Icon, title, text }) => (
                        <div key={title} className="space-y-2">
                            <Icon className="w-8 h-8 text-primary mx-auto" />
                            <h3 className="font-bold text-neutral-900">{title}</h3>
                            <p className="text-sm text-neutral-500">{text}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
