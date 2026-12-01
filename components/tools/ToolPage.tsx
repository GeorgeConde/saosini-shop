import Link from "next/link";
import { ArrowRight, Calculator, Lock } from "lucide-react";
import { breadcrumbJsonLd, faqJsonLd, toolJsonLd } from "@/lib/seo";
import { TOOLS, type Tool } from "@/lib/tools/catalog";
import JsonLd from "@/components/seo/JsonLd";

/** Shared layout for every tool page: hero, the tool, explainer, FAQ, links. */
export default function ToolPage({
    tool,
    description,
    intro,
    children,
    explainer,
    faqs,
}: {
    tool: Tool;
    description: string;
    intro: string;
    children: React.ReactNode;
    explainer?: React.ReactNode;
    faqs: { question: string; answer: string }[];
}) {
    const others = TOOLS.filter((t) => t.slug !== tool.slug);
    return (
        <div className="bg-neutral-50 min-h-screen">
            <JsonLd
                data={[
                    breadcrumbJsonLd([
                        { name: "Inicio", path: "/" },
                        { name: "Herramientas", path: "/herramientas" },
                        { name: tool.title, path: `/herramientas/${tool.slug}` },
                    ]),
                    toolJsonLd({ slug: tool.slug, title: tool.title, description, free: !tool.premium }),
                    ...(faqs.length ? [faqJsonLd(faqs)] : []),
                ]}
            />
            <section className="bg-primary-dark text-white">
                <div className="max-w-6xl mx-auto px-4 py-10 md:py-14 space-y-3">
                    <nav className="text-sm text-white/70"><Link href="/herramientas" className="hover:text-white">Herramientas</Link> / {tool.premium ? "Premium" : "Gratis"}</nav>
                    <h1 className="text-3xl md:text-4xl font-display font-bold flex items-center gap-3">
                        {tool.premium ? <Lock className="w-8 h-8 text-secondary" /> : <Calculator className="w-8 h-8 text-secondary" />} {tool.title}
                    </h1>
                    <p className="text-white/80 max-w-3xl">{intro}</p>
                </div>
            </section>

            <div className="max-w-6xl mx-auto px-4 py-10 space-y-12">
                {children}

                {explainer && <section className="bg-white rounded-3xl p-7 border border-neutral-100 text-neutral-700 space-y-3 leading-relaxed">{explainer}</section>}

                {faqs.length > 0 && (
                    <section>
                        <h2 className="text-2xl font-display font-bold text-neutral-900 mb-4">Preguntas frecuentes</h2>
                        <div className="space-y-3">
                            {faqs.map((f) => (
                                <details key={f.question} className="bg-white rounded-2xl border border-neutral-100 p-5">
                                    <summary className="font-semibold cursor-pointer text-neutral-900">{f.question}</summary>
                                    <p className="mt-3 text-neutral-700">{f.answer}</p>
                                </details>
                            ))}
                        </div>
                    </section>
                )}

                <section>
                    <h2 className="text-xl font-display font-bold text-neutral-900 mb-4">Otras herramientas</h2>
                    <div className="grid sm:grid-cols-3 gap-4">
                        {others.map((t) => (
                            <Link key={t.slug} href={`/herramientas/${t.slug}`} className="bg-white rounded-2xl p-5 border border-neutral-100 hover:border-primary transition-colors">
                                <p className="font-bold text-neutral-900 flex items-center gap-2">{t.premium && <Lock className="w-4 h-4 text-secondary-dark" />}{t.title}</p>
                                <p className="text-sm text-neutral-600 mt-1">{t.short}</p>
                                <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary mt-3">Abrir <ArrowRight className="w-4 h-4" /></span>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
