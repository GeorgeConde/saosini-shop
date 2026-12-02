import { Wrench } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "Herramientas para criadores de cuyes",
    description: "Pronto: herramientas de Granja Saosini para planificar tu granja de cuyes.",
    path: "/herramientas",
});

/**
 * Intentionally empty for now (owner's request, 2026-12-02): the tools hub
 * will be rebuilt later. The individual tool pages under /herramientas/* are
 * still served but no longer linked from here.
 */
export default function ToolsHub() {
    return (
        <div className="bg-ivory min-h-screen">
            <PageHeader eyebrow="Herramientas" title={<>Herramientas <strong>para tu granja</strong></>} text="Estamos preparando esta sección." />
            <div className="max-w-3xl mx-auto px-4 py-20">
                <div className="rounded-3xl border border-dashed border-neutral-300 bg-white p-12 text-center">
                    <span className="mx-auto w-14 h-14 rounded-2xl bg-secondary-light text-secondary-dark flex items-center justify-center">
                        <Wrench className="w-7 h-7" />
                    </span>
                    <h2 className="mt-5 text-2xl text-neutral-900">Próximamente</h2>
                    <p className="mt-2 text-neutral-600">Muy pronto encontrarás aquí nuevas herramientas para planificar tu granja.</p>
                </div>
            </div>
        </div>
    );
}
