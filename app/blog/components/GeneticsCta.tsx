import Link from "next/link";
import { Dna, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

/** In-article call to action pointing readers to the breeding stock. */
export default function GeneticsCta({ context }: { context?: string }) {
    return (
        <aside className="not-prose my-10 rounded-3xl bg-primary-dark text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center shrink-0">
                <Dna className="w-7 h-7" />
            </div>
            <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-secondary-light">Genética Saosini</p>
                <p className="text-lg font-bold mt-1">
                    {context ?? "¿Quieres mejorar la genética de tu granja?"}
                </p>
                <p className="text-white/80 text-sm mt-1">Machos elite listos para empadre y lotes de hembras desde S/ 50, criados a 4,100 m.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link href="/catalogo" className="bg-white text-primary-dark font-bold px-5 py-3 rounded-xl text-center">
                    Ver reproductores
                </Link>
                <a
                    href={waLink("Hola Granja Saosini, leí su guía y quisiera el catálogo de reproductores.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-700 font-bold px-5 py-3 rounded-xl inline-flex items-center justify-center gap-2"
                >
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
            </div>
        </aside>
    );
}
