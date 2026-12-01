import { MapPin, MessageCircle, Mountain, Phone, Truck } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { CONTACT, LOCATIONS, waLink } from "@/lib/site";
import { SOCIAL_LINKS } from "@/components/layout/SocialIcons";
import ContactForm from "@/components/contact/ContactForm";

export const metadata = pageMetadata({
    title: "Contacto y sedes: Layo (Canas) y San Sebastián, Cusco",
    description: `Visita Granja Saosini en Layo (Canas, Cusco) o en San Sebastián, Cusco. Escríbenos por WhatsApp al ${CONTACT.whatsappDisplay} para comprar reproductores o agendar una visita.`,
    path: "/contacto",
});

export default function ContactPage() {
    const [main] = LOCATIONS;

    return (
        <div className="bg-neutral-50 min-h-screen py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-14">
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-4">Contacto y sedes</h1>
                    <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
                        Compra de reproductores, visitas a la granja y asesoría técnica. Te respondemos por WhatsApp.
                    </p>
                </div>

                {/* Quick contact */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">
                    <a href={waLink("Hola Granja Saosini, quisiera información sobre sus reproductores.")} target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white rounded-2xl p-6 flex items-center gap-4 transition-colors">
                        <MessageCircle className="w-8 h-8 shrink-0" />
                        <span>
                            <span className="block text-sm opacity-90">WhatsApp</span>
                            <span className="block text-xl font-bold">{CONTACT.whatsappDisplay}</span>
                        </span>
                    </a>
                    <a href={`tel:${CONTACT.phone}`} className="bg-white border border-neutral-200 hover:border-primary rounded-2xl p-6 flex items-center gap-4 transition-colors">
                        <Phone className="w-8 h-8 shrink-0 text-primary" />
                        <span>
                            <span className="block text-sm text-neutral-500">Llámanos</span>
                            <span className="block text-xl font-bold text-neutral-900">{CONTACT.phoneDisplay}</span>
                        </span>
                    </a>
                    <div className="bg-white border border-neutral-200 rounded-2xl p-6 flex items-center gap-4">
                        <Truck className="w-8 h-8 shrink-0 text-primary" />
                        <span>
                            <span className="block text-sm text-neutral-500">Envíos</span>
                            <span className="block font-bold text-neutral-900">Sur del Perú y Lima</span>
                        </span>
                    </div>
                </div>

                {/* Locations */}
                <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900 mb-6">Nuestras sedes</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
                    {LOCATIONS.map((l) => (
                        <article key={l.id} className="bg-white rounded-3xl overflow-hidden border border-neutral-100 shadow-sm flex flex-col">
                            {l.id === main.id ? (
                                <iframe
                                    title={`Mapa de ${l.name}`}
                                    src={`https://www.google.com/maps?q=${l.lat},${l.lng}&z=15&output=embed`}
                                    className="w-full h-64 border-0"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            ) : (
                                <div className="h-64 bg-primary-dark text-white flex flex-col items-center justify-center text-center p-6">
                                    <MapPin className="w-10 h-10 text-secondary mb-3" />
                                    <p className="text-lg font-bold">{l.address}</p>
                                </div>
                            )}
                            <div className="p-6 space-y-2 flex-1 flex flex-col">
                                <p className="text-xs font-bold uppercase tracking-wider text-secondary-dark">{l.role}</p>
                                <h3 className="text-xl font-bold text-neutral-900">{l.name}</h3>
                                <p className="text-neutral-600 flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> {l.address}</p>
                                <p className="text-neutral-600 flex items-center gap-2"><Mountain className="w-4 h-4 text-primary" /> {l.altitude}</p>
                                <div className="pt-3 mt-auto flex flex-wrap gap-3">
                                    <a href={l.mapsUrl} target="_blank" rel="noopener noreferrer" className="bg-primary hover:bg-primary-dark text-white font-semibold px-5 py-2.5 rounded-xl text-sm">
                                        Cómo llegar
                                    </a>
                                    <a href={waLink(`Hola Granja Saosini, quisiera visitar la ${l.name.replace("Granja Saosini – ", "")}.`)} target="_blank" rel="noopener noreferrer" className="border border-neutral-300 hover:bg-neutral-50 font-semibold px-5 py-2.5 rounded-xl text-sm text-neutral-800">
                                        Agendar visita
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <section className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100">
                        <h2 className="text-2xl font-bold text-neutral-900 mb-6">Envíanos un mensaje</h2>
                        <ContactForm />
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-neutral-900 mb-4">Síguenos</h2>
                        <p className="text-neutral-600 mb-6">
                            Compartimos la crianza real de la granja: alimentación en altura, empadre, sanidad y manejo de crías.
                        </p>
                        <div className="space-y-3">
                            {SOCIAL_LINKS.map(({ name, href, label, Icon }) => (
                                <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-white border border-neutral-200 hover:border-primary rounded-2xl p-4 transition-colors">
                                    <span className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center"><Icon className="w-5 h-5" /></span>
                                    <span className="font-semibold text-neutral-900">{label}</span>
                                </a>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
