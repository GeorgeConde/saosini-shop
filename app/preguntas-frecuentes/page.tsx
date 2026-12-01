import Link from "next/link";
import { ChevronDown, CreditCard, HelpCircle, MapPin, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { CONTACT, waLink } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";

export const metadata = pageMetadata({
    title: "Preguntas frecuentes sobre cuyes reproductores",
    description: "Resolvemos tus dudas: tipos de reproductores, precios, cómo hacer un pedido, envíos al sur del Perú y Lima, garantía, asesoría y formas de pago (Yape, Plin).",
    path: "/preguntas-frecuentes",
});

type Faq = { question: string; answer: string };

const SECTIONS: { title: string; Icon: typeof Truck; items: Faq[] }[] = [
    {
        title: "Reproductores y pedidos",
        Icon: ShoppingBag,
        items: [
            {
                question: "¿Qué tipos de reproductores venden?",
                answer: "Tenemos dos líneas: machos elite de 1200 a 1500 g listos para empadre, seleccionados y vendidos uno por uno con su foto, peso y precio; y lotes comerciales de hembras de 400 a 500 g y machos jóvenes, que se venden por unidad.",
            },
            {
                question: "¿Cuánto cuesta un cuy reproductor?",
                answer: "Los lotes comerciales de hembras y machos jóvenes cuestan S/ 50 por unidad. Los machos elite tienen precio individual según su peso y calidad, desde S/ 80. Pídenos el catálogo actualizado por WhatsApp.",
            },
            {
                question: "¿Cómo hago un pedido?",
                answer: `Escríbenos por WhatsApp al ${CONTACT.whatsappDisplay}. Te enviamos el enlace a nuestro catálogo con los ejemplares disponibles; eliges los machos elite y la cantidad de hembras, y el pedido nos llega directo por WhatsApp para coordinar el pago y la entrega.`,
            },
        ],
    },
    {
        title: "Envíos y entregas",
        Icon: Truck,
        items: [
            {
                question: "¿Hacen envíos a todo el Perú?",
                answer: "Enviamos a todo el sur del Perú y a Lima. Para cuyes vivos coordinamos un transporte que cuide el bienestar de los animales durante el viaje.",
            },
            {
                question: "¿Cuánto tarda en llegar mi pedido?",
                answer: "Los envíos a Lima y ciudades principales suelen demorar entre 24 y 48 horas. A provincias más alejadas puede tomar hasta 3 o 4 días hábiles, según la accesibilidad.",
            },
            {
                question: "¿Dónde están ubicados?",
                answer: "Nuestra granja principal está en Layo, provincia de Canas (Cusco), a 4,100 m.s.n.m. También tenemos una sede en la ciudad de Cusco, a la altura del 3er paradero de San Sebastián.",
            },
        ],
    },
    {
        title: "Garantía y genética",
        Icon: ShieldCheck,
        items: [
            {
                question: "¿Qué garantía tienen los reproductores?",
                answer: "Garantizamos la salud de nuestros animales al momento de la entrega. Todos nuestros reproductores pasan por un control antes del viaje.",
            },
            {
                question: "¿Brindan asesoría post-venta?",
                answer: "Sí. Al comprar nuestros reproductores te acompañamos por WhatsApp con consejos de adaptación, empadre y manejo, y compartimos guías gratuitas en nuestro blog y canal de YouTube.",
            },
        ],
    },
    {
        title: "Pagos",
        Icon: CreditCard,
        items: [
            {
                question: "¿Aceptan Yape o Plin?",
                answer: "Sí, aceptamos Yape, Plin y transferencias bancarias (BCP, Interbank). Para montos mayores recomendamos transferencia directa.",
            },
        ],
    },
];

export default function FAQPage() {
    const all = SECTIONS.flatMap((s) => s.items);

    return (
        <div className="bg-neutral-50 min-h-screen py-16">
            <JsonLd data={faqJsonLd(all)} />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center p-3 bg-secondary/20 rounded-2xl mb-6">
                        <HelpCircle className="w-8 h-8 text-secondary-dark" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-4">Preguntas frecuentes</h1>
                    <p className="text-xl text-neutral-600">Reproductores, pedidos, envíos, garantía y formas de pago.</p>
                </div>

                <div className="space-y-8">
                    {SECTIONS.map(({ title, Icon, items }) => (
                        <section key={title} className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100">
                            <div className="flex items-center gap-3 mb-6">
                                <Icon className="w-6 h-6 text-primary" />
                                <h2 className="text-2xl font-bold text-neutral-900">{title}</h2>
                            </div>
                            <div className="space-y-4">
                                {items.map((f) => (
                                    <details key={f.question} className="group [&_summary::-webkit-details-marker]:hidden">
                                        <summary className="flex cursor-pointer items-center justify-between gap-2 rounded-lg bg-neutral-50 p-4 text-neutral-900 transition hover:bg-neutral-100">
                                            <h3 className="font-medium">{f.question}</h3>
                                            <ChevronDown className="h-5 w-5 shrink-0 transition duration-300 group-open:-rotate-180" />
                                        </summary>
                                        <p className="mt-4 px-4 leading-relaxed text-neutral-700">{f.answer}</p>
                                    </details>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>

                <div className="mt-12 text-center bg-primary/5 border border-primary/10 rounded-3xl p-8">
                    <h2 className="text-2xl font-bold text-neutral-900 mb-2">¿No encontraste tu respuesta?</h2>
                    <p className="text-neutral-600 mb-6">Escríbenos y te respondemos personalmente.</p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <a href={waLink("Hola Granja Saosini, tengo una consulta.")} target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-xl">
                            Escribir por WhatsApp
                        </a>
                        <Link href="/contacto" className="inline-flex items-center justify-center gap-2 border border-neutral-300 hover:bg-white font-semibold px-6 py-3 rounded-xl text-neutral-800">
                            <MapPin className="w-4 h-4" /> Ver sedes
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
