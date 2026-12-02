import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TRUST_STATS } from "@/lib/sales-trust";

/** Home hero: one strong message instead of a rotating slider. */
export default function Hero() {
    return (
        <section className="relative isolate overflow-hidden bg-primary-dark text-white">
            <Image
                src="/images/home/granja-cuyes-reproductores-cusco.webp"
                alt="Galpón de cuyes reproductores de la Granja Saosini en Layo, Cusco"
                fill
                priority
                sizes="100vw"
                className="object-cover -z-20"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-dark via-primary-dark/85 to-primary-dark/30" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-dark via-transparent to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-14 md:pt-32 md:pb-20">
                <div className="max-w-2xl">
                    <p className="eyebrow text-secondary">Granja Saosini · Cusco, Perú</p>
                    <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[4.25rem] leading-[1.05] text-white">
                        Genética de cuyes criada a <em className="not-italic text-secondary">4,100 metros</em>
                    </h1>
                    <p className="mt-6 text-lg text-white/75 leading-relaxed max-w-xl">
                        Reproductores seleccionados uno por uno por peso, precocidad y prolificidad. Animales rústicos
                        que rinden en tu granja, con envíos a todo el sur del Perú y Lima.
                    </p>
                    <div className="mt-9 flex flex-col sm:flex-row gap-3">
                        <Link href="/catalogo" className="btn-secondary text-primary-dark hover:text-white px-7 py-3.5">
                            Ver reproductores <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link href="/nosotros" className="btn-outline text-white/90 border-white/30 hover:border-white hover:text-white px-7 py-3.5">
                            Conoce la granja
                        </Link>
                    </div>
                </div>

                <dl className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 border-t border-white/15">
                    {TRUST_STATS.map((s, i) => (
                        <div key={s.label} className={`pt-6 pb-2 ${i % 2 === 1 ? "pl-6" : ""} md:pl-6 md:first:pl-0 ${i > 0 ? "md:border-l md:border-white/15" : ""}`}>
                            <dt className="sr-only">{s.label}</dt>
                            <dd className="font-display text-3xl md:text-4xl text-white">{s.value}</dd>
                            <dd className="mt-1 text-xs uppercase tracking-[0.18em] text-white/55">{s.label}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
