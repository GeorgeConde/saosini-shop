import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle } from "lucide-react";
import { LOCATIONS, SOCIAL, waLink } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { TRUST_STATS } from "@/lib/sales-trust";
import PageHeader from "@/components/layout/PageHeader";

export const metadata = pageMetadata({
    title: "Nuestra historia: granja de cuyes en Layo, Cusco",
    description: "Conoce Granja Saosini: crianza tecnificada de cuyes desde Layo (Canas) a 4,100 m y nuestra sede en San Sebastián, Cusco. Genética, nutrición y bioseguridad.",
    path: "/nosotros",
});

const VALUES = [
    {
        title: "Selección genética",
        desc: "Elegimos nuestros reproductores por precocidad, prolificidad y conversión alimenticia. Solo los mejores de cada camada pasan a reproducción.",
    },
    {
        title: "Acompañamiento al productor",
        desc: "Te asesoramos por WhatsApp en la adaptación, el empadre y el manejo de tus reproductores. Tu resultado es nuestra mejor publicidad.",
    },
    {
        title: "Sanidad y bienestar",
        desc: "Cuidamos la sanidad en cada etapa. Cada reproductor pasa un control antes del viaje y garantizamos su salud al momento de la entrega.",
    },
];

export default function AboutPage() {
    return (
        <div className="bg-ivory">
            <PageHeader
                eyebrow="Nuestra historia"
                title={<>Criamos genética de cuyes <strong>en lo alto de los Andes</strong></>}
                text="Desde 2020 seleccionamos reproductores en Layo, Canas, a 4,100 metros. Donde el frío es extremo, solo los animales más fuertes y productivos llegan a reproducción."
                image="/images/home/granja-cuyes-reproductores-cusco.webp"
            />

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                <div>
                    <p className="eyebrow">Quiénes somos</p>
                    <h2 className="title-mix mt-4 text-4xl md:text-5xl text-primary-dark">Una granja de productores, <strong>para productores</strong></h2>
                    <div className="mt-6 space-y-4 text-lg text-neutral-600 leading-relaxed">
                        <p>
                            <strong className="text-neutral-900">Granja Saosini</strong> nació en Cusco para hacer de la crianza de cuyes una
                            actividad rentable y técnica. Criamos, pesamos y seleccionamos cada animal en nuestros propios galpones.
                        </p>
                        <p>
                            En nuestro canal de YouTube{" "}
                            <a href={SOCIAL.youtube.url} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold underline decoration-secondary underline-offset-4">
                                {SOCIAL.youtube.handle}
                            </a>{" "}
                            compartimos lo que aprendemos sobre crianza, empadre, nutrición y sanidad, con cientos de miles de reproducciones.
                        </p>
                        <p>
                            Hoy nos dedicamos a lo que mejor sabemos hacer: la genética. Ofrecemos machos elite listos para empadre y
                            lotes comerciales de hembras y machos, seleccionados por peso, precocidad y prolificidad.
                        </p>
                    </div>
                </div>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                    <Image src="/images/home/crianza-tecnica-cuyes-jaulas.webp" alt="Cuyes en los galpones de la Granja Saosini" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                </div>
            </section>

            <section className="bg-white border-y border-neutral-200">
                <dl className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
                    {TRUST_STATS.map((s) => (
                        <div key={s.label} className="text-center">
                            <dt className="sr-only">{s.label}</dt>
                            <dd className="font-display text-4xl text-primary">{s.value}</dd>
                            <dd className="mt-2 text-xs uppercase tracking-[0.18em] text-neutral-500">{s.label}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
                <div className="text-center max-w-2xl mx-auto">
                    <p className="eyebrow justify-center">Nuestros valores</p>
                    <h2 className="mt-4 text-3xl md:text-[2.75rem] leading-tight text-neutral-900">Lo que nos guía</h2>
                </div>
                <div className="mt-14 grid md:grid-cols-3 gap-px bg-neutral-200 border border-neutral-200 rounded-2xl overflow-hidden">
                    {VALUES.map((v, i) => (
                        <div key={v.title} className="bg-white p-8 md:p-10">
                            <span className="font-display text-sm text-secondary-dark">0{i + 1}</span>
                            <h3 className="mt-3 text-2xl text-neutral-900">{v.title}</h3>
                            <p className="mt-3 text-neutral-600 leading-relaxed">{v.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-primary-dark text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <p className="eyebrow text-secondary">Visítanos</p>
                        <h2 className="title-mix mt-4 text-4xl md:text-5xl text-white">Conoce la granja <strong>en persona</strong></h2>
                        <p className="mt-5 text-lg text-white/70">
                            Agenda una visita para conocer nuestras instalaciones, los ejemplares y cómo los criamos.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <a
                                href={waLink("Hola Granja Saosini, quisiera agendar una visita a la granja.")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-secondary px-7 py-3.5"
                            >
                                <MessageCircle className="w-5 h-5" /> Agendar por WhatsApp
                            </a>
                            <Link href="/contacto" className="btn-outline text-white/90 border-white/30 hover:border-white px-7 py-3.5">
                                Ver sedes y contacto
                            </Link>
                        </div>
                    </div>
                    <ul className="space-y-4">
                        {LOCATIONS.map((l) => (
                            <li key={l.id}>
                                <a href={l.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-4 rounded-xl border border-white/15 p-6 hover:border-secondary transition-colors">
                                    <MapPin className="w-5 h-5 text-secondary shrink-0 mt-1" />
                                    <span>
                                        <span className="block font-display text-xl text-white">{l.role}</span>
                                        <span className="block mt-1 text-white/65">{l.address}</span>
                                        <span className="block mt-1 text-sm text-white/45">{l.altitude}</span>
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    );
}
