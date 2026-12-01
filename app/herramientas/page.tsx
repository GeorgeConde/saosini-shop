import Link from "next/link";
import { ArrowRight, Calculator, Lock } from "lucide-react";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { TOOLS } from "@/lib/tools/catalog";
import JsonLd from "@/components/seo/JsonLd";

export const metadata = pageMetadata({
    title: "Herramientas para criadores de cuyes",
    description: "Calculadoras gratuitas para tu granja de cuyes: calendario reproductivo (fecha de parto), producción anual y consumo de alimento. Y la calculadora profesional de costos.",
    path: "/herramientas",
});

export default function ToolsHub() {
    return (
        <div className="bg-neutral-50 min-h-screen">
            <JsonLd data={breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "Herramientas", path: "/herramientas" }])} />
            <section className="bg-primary-dark text-white">
                <div className="max-w-5xl mx-auto px-4 py-14 md:py-20 text-center space-y-4">
                    <Calculator className="w-12 h-12 text-secondary mx-auto" />
                    <h1 className="text-4xl md:text-5xl font-display font-bold">Herramientas para tu granja</h1>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto">Calculadoras hechas con los parámetros reales de nuestra granja para que planifiques empadres, producción, alimento y costos.</p>
                </div>
            </section>
            <div className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-6">
                {TOOLS.map((t) => (
                    <Link key={t.slug} href={`/herramientas/${t.slug}`} className="group bg-white rounded-3xl p-7 border border-neutral-100 hover:border-primary hover:shadow-md transition-all flex flex-col">
                        <span className={`self-start text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${t.premium ? "bg-secondary/15 text-secondary-dark" : "bg-primary/10 text-primary"}`}>
                            {t.premium ? <span className="inline-flex items-center gap-1"><Lock className="w-3 h-3" /> Premium</span> : "Gratis"}
                        </span>
                        <h2 className="text-xl font-display font-bold text-neutral-900 mt-3">{t.title}</h2>
                        <p className="text-neutral-600 mt-2 flex-1">{t.short}</p>
                        <span className="inline-flex items-center gap-1 font-semibold text-primary mt-4 group-hover:gap-2 transition-all">Abrir herramienta <ArrowRight className="w-4 h-4" /></span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
