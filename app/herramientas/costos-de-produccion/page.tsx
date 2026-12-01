import Link from "next/link";
import { CheckCircle2, Lock, MessageCircle } from "lucide-react";
import prisma from "@/lib/prisma";
import { requireAccess } from "@/lib/access";
import { durationLabel, formatSoles } from "@/lib/offerings";
import { pageMetadata } from "@/lib/seo";
import { waLink } from "@/lib/site";
import { toolBySlug } from "@/lib/tools/catalog";
import ToolPage from "@/components/tools/ToolPage";
import CostCalculator from "@/components/tools/CostCalculator";

export const dynamic = "force-dynamic";

const tool = toolBySlug("costos-de-produccion")!;
const description = "Calculadora profesional de costos de producción de cuyes: costo real por cuy, precio mínimo de venta, costo por kilo, margen y ganancia mensual de tu granja.";

export const metadata = pageMetadata({ title: "Calculadora de costos de producción de cuyes", description, path: `/herramientas/${tool.slug}` });

export default async function Page() {
    const access = await requireAccess(tool.offeringSlug!);
    const offering = await prisma.offering.findUnique({ where: { slug: tool.offeringSlug! } });
    const self = `/herramientas/${tool.slug}`;

    return (
        <ToolPage
            tool={tool}
            description={description}
            intro="Descubre cuánto te cuesta realmente producir cada cuy, a qué precio mínimo debes vender y cuánto ganas al mes, con el mismo modelo que usamos en Granja Saosini."
            explainer={
                <>
                    <h2 className="text-2xl font-display font-bold text-neutral-900">Qué calcula</h2>
                    <p>Toma en cuenta la alimentación de reproductores, crías y engorde, la mano de obra, la bioseguridad, los servicios, la depreciación del galpón y los equipos, el reemplazo de reproductoras y la mortalidad en cada etapa. El resultado es el <strong>costo de producir un cuy listo para la venta</strong> y tu <strong>precio de equilibrio</strong>.</p>
                    <p>¿Solo quieres proyectar tu producción? Usa la <Link href="/herramientas/produccion-anual" className="text-primary font-semibold">calculadora gratuita de producción</Link>.</p>
                </>
            }
            faqs={[
                { question: "¿Qué datos necesito para usarla?", answer: "El número de madres y machos, el precio de tu concentrado y forraje, tus gastos mensuales (mano de obra, sanidad, servicios) y la inversión en galpón y equipos. Puedes empezar con nuestros valores de referencia." },
                { question: "¿Se guardan mis datos?", answer: "Tus datos se guardan solo en tu propio navegador para que no los pierdas al volver. No se envían a nadie." },
            ]}
        >
            {access.ok ? (
                <CostCalculator />
            ) : (
                <div className="grid lg:grid-cols-2 gap-6">
                    <div className="bg-white rounded-3xl p-7 border border-neutral-100 space-y-4">
                        <p className="inline-flex items-center gap-2 text-sm font-bold text-secondary-dark"><Lock className="w-4 h-4" /> Herramienta premium</p>
                        <ul className="space-y-2 text-neutral-700">
                            {["Costo real de producir cada cuy", "Precio mínimo de venta y costo por kilo", "Margen y ganancia mensual estimada", "En qué se va tu dinero: alimentación, mano de obra y costos fijos", "Producción anual y población de tu granja"].map((b) => (
                                <li key={b} className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-primary shrink-0" /> {b}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-white rounded-3xl p-7 border border-neutral-100 space-y-4">
                        {offering?.active ? (
                            <>
                                <p className="text-3xl font-bold text-primary">{formatSoles(offering.price)}</p>
                                <p className="text-sm text-neutral-500">{durationLabel(offering.durationDays)} · Pago con Yape o Plin</p>
                                {access.reason === "login" ? (
                                    <div className="flex flex-col gap-2">
                                        <Link href={`/registro?callbackUrl=${encodeURIComponent(`/cuenta/comprar/${offering.slug}`)}`} className="text-center bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl">Crear cuenta y comprar</Link>
                                        <Link href={`/login?callbackUrl=${encodeURIComponent(self)}`} className="text-center text-sm font-semibold text-primary">Ya tengo cuenta</Link>
                                    </div>
                                ) : (
                                    <Link href={`/cuenta/comprar/${offering.slug}`} className="block text-center bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl">Obtener acceso</Link>
                                )}
                            </>
                        ) : (
                            <>
                                <p className="text-xl font-bold text-neutral-900">Muy pronto disponible</p>
                                <p className="text-neutral-600">Escríbenos y te avisamos cuando se abra el acceso.</p>
                                <a href={waLink("Hola Granja Saosini, quiero la calculadora de costos de producción.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-3 rounded-xl">
                                    <MessageCircle className="w-5 h-5" /> Avísame por WhatsApp
                                </a>
                            </>
                        )}
                    </div>
                </div>
            )}
        </ToolPage>
    );
}
