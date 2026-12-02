import Image from "next/image";
import {
    Camera,
    Clock,
    MapPin,
    MessageCircle,
    Mountain,
    ShieldCheck,
    TrendingUp,
    Trophy,
    Truck,
    ChevronDown,
    Quote,
    type LucideIcon,
} from "lucide-react";
import LiteYouTube from "@/components/video/LiteYouTube";
import { LOCATIONS, SOCIAL, waLink } from "@/lib/site";
import {
    BUY_STEPS,
    FARM_PHOTOS,
    FARM_VIDEOS,
    GUARANTEES,
    SALES_FAQ,
    SELECTION_STEPS,
    TESTIMONIALS,
    TRUST_STATS,
    WHY_US,
} from "@/lib/sales-trust";

/**
 * Trust-building sections of the private sales page. They answer, in order,
 * the buyer's doubts: who are you, why your genetics, can I see the farm, how
 * do you choose them, what if something goes wrong, how do I buy.
 */

const ICONS: Record<string, LucideIcon> = { Camera, Clock, MapPin, MessageCircle, Mountain, ShieldCheck, TrendingUp, Trophy, Truck };

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
    return (
        <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs font-bold tracking-widest uppercase text-primary mb-2">{eyebrow}</p>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900">{title}</h2>
            {text && <p className="text-neutral-600 mt-2">{text}</p>}
        </div>
    );
}

export function TrustStats() {
    return (
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 max-w-3xl mx-auto">
            {TRUST_STATS.map((s) => (
                <div key={s.label} className="bg-white/10 rounded-xl px-3 py-3 text-center">
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="text-xl sm:text-2xl font-display font-bold text-secondary">{s.value}</dd>
                    <dd className="text-xs text-white/75">{s.label}</dd>
                </div>
            ))}
        </dl>
    );
}

export function WhyUs() {
    return (
        <section className="max-w-6xl mx-auto px-4 pt-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {WHY_US.map((item) => {
                    const Icon = ICONS[item.icon];
                    return (
                        <div key={item.title} className="bg-white rounded-2xl p-5 border border-neutral-100 flex gap-4 lg:flex-col">
                            <span className="shrink-0 w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                <Icon className="w-5 h-5" />
                            </span>
                            <div>
                                <h3 className="font-bold text-neutral-900">{item.title}</h3>
                                <p className="text-sm text-neutral-600 mt-1">{item.text}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export function FarmTour() {
    const [main, ...rest] = FARM_VIDEOS;
    return (
        <section className="bg-white border-y border-neutral-100 py-14">
            <div className="max-w-6xl mx-auto px-4">
                <SectionTitle
                    eyebrow="Conoce nuestra granja"
                    title="Así crecen tus futuros reproductores"
                    text="No somos intermediarios: criamos cada animal en nuestros galpones. Míralo tú mismo."
                />
                <div className="grid lg:grid-cols-3 gap-4">
                    <div className="lg:col-span-2 space-y-2">
                        <LiteYouTube id={main.id} title={main.title} />
                        <p className="text-sm font-semibold text-neutral-700">{main.title}</p>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
                        {rest.map((v) => (
                            <div key={v.id} className="space-y-2">
                                <LiteYouTube id={v.id} title={v.title} />
                                <p className="text-sm font-semibold text-neutral-700">{v.title}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mt-6">
                    {FARM_PHOTOS.map((p) => (
                        <div key={p.src} className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-100">
                            <Image src={p.src} alt={p.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 50vw" />
                        </div>
                    ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mt-6">
                    {LOCATIONS.map((loc) => (
                        <a
                            key={loc.id}
                            href={loc.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start gap-3 rounded-2xl border border-neutral-200 p-4 hover:border-primary transition-colors"
                        >
                            <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                            <span>
                                <span className="block font-bold text-neutral-900">{loc.role}</span>
                                <span className="block text-sm text-neutral-600">
                                    {loc.address} · {loc.altitude}
                                </span>
                                <span className="block text-xs text-primary font-semibold mt-1">Ver en el mapa</span>
                            </span>
                        </a>
                    ))}
                </div>
                <p className="text-center text-sm text-neutral-500 mt-6">
                    Más videos en nuestro canal{" "}
                    <a href={SOCIAL.youtube.url} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold underline">
                        YouTube {SOCIAL.youtube.handle}
                    </a>
                </p>
            </div>
        </section>
    );
}

export function SelectionProcess() {
    return (
        <section className="max-w-6xl mx-auto px-4 py-14">
            <SectionTitle
                eyebrow="Nuestra genética"
                title="Cómo elegimos cada reproductor"
                text="De cada camada, solo una parte llega a este catálogo. Estos son los filtros que tiene que pasar."
            />
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {SELECTION_STEPS.map((step, i) => (
                    <li key={step.title} className="relative bg-white rounded-2xl p-5 border border-neutral-100">
                        <span className="absolute -top-3 left-5 w-8 h-8 rounded-full bg-primary text-white font-bold flex items-center justify-center shadow">
                            {i + 1}
                        </span>
                        <h3 className="font-bold text-neutral-900 mt-3">{step.title}</h3>
                        <p className="text-sm text-neutral-600 mt-1">{step.text}</p>
                    </li>
                ))}
            </ol>
        </section>
    );
}

export function Testimonials() {
    if (TESTIMONIALS.length === 0) return null;
    return (
        <section className="max-w-6xl mx-auto px-4 pb-14">
            <SectionTitle eyebrow="Clientes" title="Lo que dicen quienes ya compraron" />
            <div className="grid md:grid-cols-3 gap-4">
                {TESTIMONIALS.map((t) => (
                    <figure key={t.name} className="bg-white rounded-2xl p-5 border border-neutral-100">
                        <Quote className="w-6 h-6 text-secondary" />
                        <blockquote className="text-neutral-700 mt-2">{t.quote}</blockquote>
                        <figcaption className="flex items-center gap-3 mt-4">
                            {t.photo && (
                                <Image src={t.photo} alt={t.name} width={40} height={40} className="rounded-full object-cover" />
                            )}
                            <span className="text-sm">
                                <span className="block font-bold text-neutral-900">{t.name}</span>
                                <span className="text-neutral-500">{t.city}</span>
                            </span>
                        </figcaption>
                    </figure>
                ))}
            </div>
        </section>
    );
}

export function Guarantees() {
    return (
        <section className="bg-primary-dark text-white py-14">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-8">
                    <p className="text-xs font-bold tracking-widest uppercase text-secondary mb-2">Compra con confianza</p>
                    <h2 className="text-2xl md:text-3xl font-display font-bold">Tu inversión está protegida</h2>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {GUARANTEES.map((g) => {
                        const Icon = ICONS[g.icon];
                        return (
                            <div key={g.title} className="bg-white/10 rounded-2xl p-5">
                                <Icon className="w-6 h-6 text-secondary" />
                                <h3 className="font-bold mt-3">{g.title}</h3>
                                <p className="text-sm text-white/75 mt-1">{g.text}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export function HowToBuy() {
    return (
        <section className="max-w-5xl mx-auto px-4 py-14">
            <SectionTitle eyebrow="Así de fácil" title="Cómo comprar" />
            <ol className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {BUY_STEPS.map((s, i) => (
                    <li key={s.title} className="text-center">
                        <span className="mx-auto w-12 h-12 rounded-full bg-green-600 text-white text-lg font-bold flex items-center justify-center">
                            {i + 1}
                        </span>
                        <h3 className="font-bold text-neutral-900 mt-3">{s.title}</h3>
                        <p className="text-sm text-neutral-600 mt-1">{s.text}</p>
                    </li>
                ))}
            </ol>
            <div className="text-center mt-8">
                <a href="#catalogo" className="inline-block bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3 rounded-xl">
                    Elegir mis reproductores
                </a>
            </div>
        </section>
    );
}

export function SalesFaq() {
    return (
        <section className="max-w-3xl mx-auto px-4 pb-14">
            <SectionTitle eyebrow="Preguntas frecuentes" title="Antes de comprar" />
            <div className="space-y-3">
                {SALES_FAQ.map((f) => (
                    <details key={f.question} className="group bg-white rounded-2xl border border-neutral-100 px-5 py-4">
                        <summary className="flex items-center justify-between gap-3 cursor-pointer list-none font-semibold text-neutral-900">
                            {f.question}
                            <ChevronDown className="w-5 h-5 shrink-0 text-neutral-400 transition-transform group-open:rotate-180" />
                        </summary>
                        <p className="text-sm text-neutral-600 mt-3">{f.answer}</p>
                    </details>
                ))}
            </div>
            <div className="text-center mt-6">
                <a
                    href={waLink("Hola, estoy viendo el catálogo de reproductores y tengo una consulta:")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-xl"
                >
                    <MessageCircle className="w-5 h-5" />
                    Pregúntanos por WhatsApp
                </a>
            </div>
        </section>
    );
}
