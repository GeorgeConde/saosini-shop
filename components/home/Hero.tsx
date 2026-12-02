import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartPulse, MessageCircle, Scale, Truck } from "lucide-react";

/**
 * Home hero. The 3D "S" artwork is AI-generated decoration with no animals;
 * every guinea pig on the site is a real photo from the farm.
 */
const FEATURES = [
    { Icon: Scale, title: "Selección individual", text: "Pesados y elegidos uno por uno" },
    { Icon: Truck, title: "Envíos seguros", text: "Sur del Perú y Lima" },
    { Icon: HeartPulse, title: "Salud garantizada", text: "Control antes de cada viaje" },
    { Icon: MessageCircle, title: "Asesoría", text: "Te acompañamos por WhatsApp" },
];

const AVATARS = ["/images/fresh/cuy-tabla.webp", "/images/fresh/cuy-crema.webp", "/images/fresh/cuy-tabla-2.webp", "/images/fresh/cuy-balanza.webp"];

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-primary-dark text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-14 pb-10">
                <div className="grid lg:grid-cols-2 gap-6 lg:gap-0 items-center">
                    <div className="relative z-10 max-w-xl py-6">
                        <p className="eyebrow text-secondary">Granja Saosini · Cusco, Perú</p>
                        <h1 className="mt-5 text-[2.6rem] sm:text-6xl lg:text-[4.1rem] leading-[1.05] font-semibold text-white">
                            Genética que rinde, <span className="text-secondary">criada a 4,100 m</span>
                        </h1>
                        <p className="mt-6 text-lg text-white/70 leading-relaxed">
                            Cuyes reproductores seleccionados por peso, precocidad y prolificidad, directo de nuestros galpones a tu granja.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <Link href="/catalogo" className="btn-secondary px-7 py-3.5">
                                Ver reproductores <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link href="/nosotros" className="btn-outline text-white border-white/25 hover:border-secondary hover:text-secondary px-7 py-3.5">
                                Conoce la granja
                            </Link>
                        </div>
                        <div className="mt-9 flex items-center gap-4">
                            <div className="flex -space-x-3">
                                {AVATARS.map((src) => (
                                    <span key={src} className="relative w-11 h-11 rounded-full overflow-hidden ring-2 ring-primary-dark">
                                        <Image src={src} alt="" fill sizes="44px" className="object-cover" />
                                    </span>
                                ))}
                            </div>
                            <p className="text-sm leading-tight">
                                <span className="block font-semibold text-white">+640 mil vistas en YouTube</span>
                                <span className="text-white/55">Productores de todo el Perú aprenden con nosotros</span>
                            </p>
                        </div>
                    </div>

                    <div className="relative aspect-[3/2] lg:-mr-24 lg:scale-110 lg:origin-left">
                        <Image
                            src="/images/fresh/hero-letra-s.webp"
                            alt=""
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 60vw"
                            className="object-cover [mask-image:radial-gradient(ellipse_75%_75%_at_60%_50%,black_55%,transparent_100%)]"
                        />
                        {/* Real photo from the farm over the artwork */}
                        <figure className="absolute left-[6%] bottom-[6%] w-[44%] rounded-2xl overflow-hidden ring-4 ring-primary-dark shadow-2xl shadow-black/50">
                            <div className="relative aspect-[4/3]">
                                <Image src="/images/fresh/cuy-tabla.webp" alt="Cuy reproductor de la Granja Saosini" fill sizes="(max-width: 1024px) 45vw, 25vw" className="object-cover" />
                            </div>
                            <figcaption className="bg-deep px-3 py-2 text-[11px] sm:text-xs text-white/80 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-secondary" /> Foto real · Granja Saosini, Layo
                            </figcaption>
                        </figure>
                    </div>
                </div>

                <ul className="mt-8 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-white/10 bg-white/10">
                    {FEATURES.map(({ Icon, title, text }) => (
                        <li key={title} className="bg-deep/90 px-4 py-5 sm:px-6 flex items-center gap-3 sm:gap-4">
                            <span className="shrink-0 w-11 h-11 rounded-full bg-secondary/15 text-secondary flex items-center justify-center">
                                <Icon className="w-5 h-5" />
                            </span>
                            <span className="min-w-0">
                                <span className="block text-sm font-semibold text-white">{title}</span>
                                <span className="block text-xs text-white/55">{text}</span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
