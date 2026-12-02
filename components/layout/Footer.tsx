import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle, Phone, Truck } from "lucide-react";
import { BRAND, CONTACT, LOCATIONS, waLink } from "@/lib/site";
import { SOCIAL_LINKS } from "./SocialIcons";
import { REGIONS } from "@/lib/regions";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-primary-dark text-white/70 pt-20 pb-10 border-t-4 border-secondary/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" aria-label={BRAND.name} className="inline-block">
                            <Image src={BRAND.logo} alt={BRAND.name} width={150} height={42} />
                        </Link>
                        <p className="font-display text-xl leading-snug text-white">{BRAND.tagline}</p>
                        <p className="text-sm leading-relaxed">Reproductores seleccionados uno por uno para productores de todo el Perú.</p>
                        <div className="flex gap-3">
                            {SOCIAL_LINKS.map(({ name, href, label, Icon }) => (
                                <a
                                    key={name}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    title={label}
                                    className="w-10 h-10 rounded-full border border-white/20 hover:border-secondary hover:text-secondary text-white/80 flex items-center justify-center transition-colors"
                                >
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Explore */}
                    <nav aria-label="Explorar">
                        <h2 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-secondary mb-6">Explorar</h2>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/catalogo" className="hover:text-white transition-colors">Cuyes reproductores</Link></li>
                            <li><Link href="/blog" className="hover:text-white transition-colors">Guía del productor</Link></li>
                            <li><Link href="/videos" className="hover:text-white transition-colors">Videos de crianza</Link></li>
                            <li><Link href="/cursos" className="hover:text-white transition-colors">Cursos</Link></li>
                            <li><Link href="/herramientas" className="hover:text-white transition-colors">Calculadoras</Link></li>
                            <li><Link href="/nosotros" className="hover:text-white transition-colors">Nuestra historia</Link></li>
                            <li><Link href="/contacto" className="hover:text-white transition-colors">Sedes y contacto</Link></li>
                        </ul>
                    </nav>

                    {/* Support */}
                    <nav aria-label="Ayuda">
                        <h2 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-secondary mb-6">Ayuda</h2>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/preguntas-frecuentes" className="hover:text-white transition-colors">Preguntas frecuentes</Link></li>
                            <li><Link href="/envios" className="hover:text-white transition-colors">Envíos</Link></li>
                            <li><Link href="/terminos" className="hover:text-white transition-colors">Términos y condiciones</Link></li>
                        </ul>
                        <h2 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-secondary mt-8 mb-4">Enviamos a</h2>
                        <ul className="flex flex-wrap gap-x-3 gap-y-2 text-sm">
                            {REGIONS.map((r) => (
                                <li key={r.slug}><Link href={`/cuyes-reproductores/${r.slug}`} className="hover:text-white transition-colors">{r.name}</Link></li>
                            ))}
                        </ul>
                    </nav>

                    {/* Contact */}
                    <div>
                        <h2 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-secondary mb-6">Contacto</h2>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <a href={waLink("Hola Granja Saosini, quisiera información sobre sus reproductores.")} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-white font-semibold hover:text-secondary">
                                    <MessageCircle className="w-5 h-5 shrink-0" />
                                    <span>WhatsApp {CONTACT.whatsappDisplay}</span>
                                </a>
                            </li>
                            <li>
                                <a href={`tel:${CONTACT.phone}`} className="flex items-start gap-3 hover:text-white">
                                    <Phone className="w-5 h-5 shrink-0" />
                                    <span>{CONTACT.phoneDisplay}</span>
                                </a>
                            </li>
                            {LOCATIONS.map((l) => (
                                <li key={l.id}>
                                    <a href={l.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-white">
                                        <MapPin className="w-5 h-5 shrink-0" />
                                        <span>{l.locality}, {l.region}</span>
                                    </a>
                                </li>
                            ))}
                            <li className="flex items-start gap-3">
                                <Truck className="w-5 h-5 shrink-0" />
                                <span>{CONTACT.shipping}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs">© {currentYear} {BRAND.name}. Todos los derechos reservados.</p>
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-white/50">Aceptamos:</span>
                        <span className="border border-white/15 px-2 py-1 rounded text-xs font-semibold tracking-wider text-white/70">YAPE</span>
                        <span className="border border-white/15 px-2 py-1 rounded text-xs font-semibold tracking-wider text-white/70">PLIN</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
