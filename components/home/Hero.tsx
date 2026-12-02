import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PlayCircle, Scale } from "lucide-react";
import Wave from "@/components/ui/Wave";

/**
 * Home hero. Every animal here is a real photo from the farm: the galpón
 * behind is our own breeding pens and the cuy on the pedestal is a real
 * reproductor cut out of its photo (background removed, no generated pixels).
 */
export default function Hero() {
    return (
        <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#E9F0E2] via-[#F1F5EC] to-[#F1F5EC]">
            {/* Decoration */}
            <div aria-hidden className="dots absolute right-[4%] top-10 w-56 h-44 text-primary/15 hidden md:block" />
            <div aria-hidden className="dots absolute left-[-1rem] top-[38%] w-32 h-40 text-secondary/40 hidden lg:block" />
            <div aria-hidden className="absolute -top-40 left-1/3 w-[40rem] h-[40rem] rounded-full bg-white/60 blur-3xl -z-10" />

            {/* Copy */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 lg:pt-20">
                <div className="max-w-2xl lg:max-w-[52%]">
                    <p className="eyebrow">Una nueva generación de reproductores</p>
                    <h1 className="title-mix mt-5 text-[2.7rem] sm:text-6xl lg:text-[4.3rem] text-primary-dark">
                        Genética <strong>Saosini</strong>, criada a <strong className="text-secondary-dark whitespace-nowrap">4,100 m</strong>
                    </h1>
                    <p className="mt-6 text-lg text-neutral-600 leading-relaxed max-w-lg">
                        Cuyes reproductores seleccionados por peso, precocidad y prolificidad, directo de nuestros galpones en Layo, Cusco, a tu granja.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                        <Link href="/catalogo" className="btn-primary px-8 py-3.5">
                            Ver reproductores <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link href="/videos" className="group inline-flex items-center gap-3 font-semibold text-primary-dark">
                            <span className="w-12 h-12 rounded-full bg-white shadow-lg shadow-primary/10 flex items-center justify-center text-secondary-dark group-hover:bg-secondary group-hover:text-primary-dark transition-colors">
                                <PlayCircle className="w-6 h-6" />
                            </span>
                            Mira la granja
                        </Link>
                    </div>
                </div>
            </div>

            {/* Real galpón photo with the cuy on its pedestal */}
            <div className="relative mt-6 lg:-mt-44 h-[400px] sm:h-[480px] lg:h-[600px]">
                <Image
                    src="/images/home/granja-cuyes-reproductores-cusco.webp"
                    alt="Pozas de cuyes reproductores en el galpón de la Granja Saosini"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-[center_60%] -z-10"
                />
                <div className="absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-[#F1F5EC] via-[#F1F5EC]/75 to-transparent" />
                <div className="absolute inset-0 bg-primary-dark/10" />

                <div className="absolute inset-x-0 bottom-14 sm:bottom-20 lg:bottom-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center lg:justify-end">
                    <figure className="relative w-[84%] sm:w-[64%] lg:w-[40%] max-w-[540px] lg:mr-[3%]">
                        <Image
                            src="/images/fresh/cuy-recorte-1.webp"
                            alt="Cuy reproductor de la Granja Saosini (foto real)"
                            width={1400}
                            height={696}
                            priority
                            sizes="(max-width: 640px) 70vw, (max-width: 1024px) 54vw, 460px"
                            className="relative z-10 w-[84%] mx-auto h-auto drop-shadow-[0_16px_14px_rgba(4,23,12,0.35)] -mb-5 sm:-mb-6 lg:-mb-7"
                        />
                        {/* Podium: elliptical top with a lime rim, cylinder body, ground shadow */}
                        <div aria-hidden className="relative mx-auto w-full">
                            <div className="absolute -bottom-3 inset-x-[6%] h-8 rounded-[50%] bg-black/45 blur-xl" />
                            <div className="relative h-20 sm:h-28 lg:h-36 bg-gradient-to-r from-[#A9BA9C] via-[#F7FAF3] to-[#A9BA9C] rounded-b-[50%_28%]">
                                <div className="absolute inset-x-0 top-5 sm:top-6 h-2 bg-gradient-to-r from-secondary-dark via-secondary to-secondary-dark" />
                                <div className="absolute inset-x-0 -top-7 sm:-top-8 lg:-top-9 h-14 sm:h-16 lg:h-18 rounded-[50%] bg-gradient-to-b from-[#DCE6D2] to-white ring-[3px] ring-white shadow-[inset_0_6px_14px_rgba(4,23,12,0.12)]" />
                                <p className="absolute inset-x-0 bottom-[30%] text-center font-display font-bold uppercase tracking-[0.35em] text-[10px] sm:text-xs text-primary/60">
                                    Saosini
                                </p>
                            </div>
                        </div>
                        <div className="hidden lg:flex absolute z-20 -top-28 -right-4 items-center gap-3 rounded-2xl bg-white/95 shadow-xl shadow-primary-dark/10 px-4 py-3">
                            <span className="w-10 h-10 rounded-full bg-secondary-light text-secondary-dark flex items-center justify-center">
                                <Scale className="w-5 h-5" />
                            </span>
                            <span className="leading-tight">
                                <span className="block font-display text-xl font-bold text-primary-dark">1,200–1,500 g</span>
                                <span className="block text-xs text-neutral-500">Peso de nuestros machos elite</span>
                            </span>
                        </div>
                        <figcaption className="absolute z-20 -top-3 left-0 rounded-full bg-white/95 shadow-lg px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold text-primary-dark flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-secondary" /> Foto real · Granja Saosini
                        </figcaption>
                    </figure>
                </div>

                <Wave className="text-white" />
            </div>
        </section>
    );
}
