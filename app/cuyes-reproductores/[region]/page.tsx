import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Mountain, Route, Thermometer } from "lucide-react";
import { REGIONS, regionBySlug } from "@/lib/regions";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { waLink } from "@/lib/site";
import { VIDEOS } from "@/lib/videos";
import { getReferencePrices } from "@/lib/sales";
import JsonLd from "@/components/seo/JsonLd";
import LiteYouTube from "@/components/video/LiteYouTube";

export const revalidate = 600;
export const dynamicParams = false;

export function generateStaticParams() {
    return REGIONS.map((r) => ({ region: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ region: string }> }) {
    const { region } = await params;
    const r = regionBySlug(region);
    if (!r) return {};
    return pageMetadata({
        title: `Cuyes reproductores en ${r.name}: venta y envíos`,
        description: `Venta de cuyes reproductores para ${r.cities.slice(0, 3).join(", ")} y todo ${r.name}. Machos elite y lotes de hembras desde S/ 50 criados a 4,100 m en Cusco. Pide el catálogo por WhatsApp.`,
        path: `/cuyes-reproductores/${r.slug}`,
    });
}

export default async function RegionPage({ params }: { params: Promise<{ region: string }> }) {
    const { region } = await params;
    const r = regionBySlug(region);
    if (!r) notFound();

    const { eliteFrom, lotFrom } = await getReferencePrices();
    const videos = VIDEOS.filter((v) => ["ZCbpl2IVBqM", "PXUuRxOK4nI", "46YZDt-rNZI"].includes(v.id));
    const others = REGIONS.filter((x) => x.slug !== r.slug);
    const wa = waLink(`Hola Granja Saosini, soy de ${r.name} y quisiera el catálogo de reproductores.`);

    return (
        <div className="bg-neutral-50">
            <JsonLd
                data={[
                    breadcrumbJsonLd([
                        { name: "Inicio", path: "/" },
                        { name: "Cuyes reproductores", path: "/catalogo" },
                        { name: r.name, path: `/cuyes-reproductores/${r.slug}` },
                    ]),
                    faqJsonLd(r.faqs),
                ]}
            />

            <section className="bg-primary-dark text-white">
                <div className="max-w-5xl mx-auto px-4 py-14 md:py-20 space-y-5">
                    <nav aria-label="Ruta" className="text-sm text-white/70">
                        <Link href="/catalogo" className="hover:text-white">Cuyes reproductores</Link> / {r.name}
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight">Cuyes reproductores en {r.name}</h1>
                    <p className="text-lg text-white/85 max-w-3xl">{r.intro}</p>
                    <div className="flex flex-wrap gap-3 pt-2">
                        <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 font-bold px-6 py-3 rounded-xl">
                            <MessageCircle className="w-5 h-5" /> Pedir catálogo por WhatsApp
                        </a>
                        <Link href="/catalogo" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 font-semibold px-6 py-3 rounded-xl">
                            Ver líneas genéticas <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            <div className="max-w-5xl mx-auto px-4 py-12 space-y-14">
                <section className="grid sm:grid-cols-3 gap-4">
                    {[
                        { Icon: Mountain, label: "Altitud", value: r.altitude },
                        { Icon: Route, label: "Distancia", value: r.distance },
                        { Icon: Thermometer, label: "Clima", value: r.climate },
                    ].map(({ Icon, label, value }) => (
                        <div key={label} className="bg-white rounded-2xl p-5 border border-neutral-100">
                            <Icon className="w-6 h-6 text-primary mb-2" />
                            <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">{label}</p>
                            <p className="font-semibold text-neutral-900 mt-1">{value}</p>
                        </div>
                    ))}
                </section>

                <section className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-3xl p-7 border border-neutral-100">
                        <h2 className="text-2xl font-display font-bold text-neutral-900">Machos elite</h2>
                        <p className="text-neutral-600 mt-2">Machos de 1200 a 1500 g, listos para empadre, elegidos uno por uno con foto y peso.</p>
                        {eliteFrom !== null && <p className="mt-4 text-2xl font-bold text-primary">Desde S/ {eliteFrom}</p>}
                    </div>
                    <div className="bg-white rounded-3xl p-7 border border-neutral-100">
                        <h2 className="text-2xl font-display font-bold text-neutral-900">Lotes comerciales</h2>
                        <p className="text-neutral-600 mt-2">Hembras de 400 a 500 g y machos jóvenes para iniciar o renovar tu plantel.</p>
                        {lotFrom !== null && <p className="mt-4 text-2xl font-bold text-primary">S/ {lotFrom} por unidad</p>}
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-4">Cómo adaptar tus nuevos reproductores en {r.name}</h2>
                    <ul className="space-y-3">
                        {r.adaptation.map((a) => (
                            <li key={a} className="flex gap-3 bg-white rounded-2xl p-4 border border-neutral-100">
                                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                <span className="text-neutral-700">{a}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-2">Atendemos en</h2>
                    <p className="text-neutral-600 flex flex-wrap gap-2 mt-3">
                        {r.cities.map((c) => (
                            <span key={c} className="inline-flex items-center gap-1 bg-white border border-neutral-200 rounded-full px-3 py-1 text-sm">
                                <MapPin className="w-3.5 h-3.5 text-primary" /> {c}
                            </span>
                        ))}
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-6">Conoce cómo criamos</h2>
                    <div className="grid md:grid-cols-3 gap-5">
                        {videos.map((v) => (
                            <div key={v.id} className="space-y-2">
                                <LiteYouTube id={v.id} title={v.title} />
                                <p className="font-semibold text-neutral-900 text-sm">{v.title}</p>
                            </div>
                        ))}
                    </div>
                    <Link href="/videos" className="inline-flex items-center gap-1 mt-5 font-semibold text-primary">
                        Ver todos los videos <ArrowRight className="w-4 h-4" />
                    </Link>
                </section>

                <section>
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-4">Preguntas frecuentes</h2>
                    <div className="space-y-3">
                        {r.faqs.map((f) => (
                            <details key={f.question} className="bg-white rounded-2xl border border-neutral-100 p-5">
                                <summary className="font-semibold cursor-pointer text-neutral-900">{f.question}</summary>
                                <p className="mt-3 text-neutral-700">{f.answer}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className="bg-primary/5 border border-primary/10 rounded-3xl p-8 text-center space-y-4">
                    <h2 className="text-2xl font-display font-bold text-neutral-900">¿Listo para mejorar la genética de tu granja en {r.name}?</h2>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-xl">
                        <MessageCircle className="w-5 h-5" /> Escríbenos por WhatsApp
                    </a>
                    <p className="text-sm text-neutral-600">
                        También enviamos a:{" "}
                        {others.map((o, i) => (
                            <span key={o.slug}>
                                <Link href={`/cuyes-reproductores/${o.slug}`} className="text-primary font-semibold hover:underline">{o.name}</Link>
                                {i < others.length - 1 ? ", " : ""}
                            </span>
                        ))}
                    </p>
                </section>
            </div>
        </div>
    );
}
