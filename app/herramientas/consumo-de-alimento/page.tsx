import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { toolBySlug } from "@/lib/tools/catalog";
import ToolPage from "@/components/tools/ToolPage";
import FeedCalculator from "@/components/tools/FeedCalculator";

const tool = toolBySlug("consumo-de-alimento")!;
const description = "Calcula gratis cuánto concentrado y forraje consume tu granja de cuyes al día y al mes, y cuántos sacos de alimento balanceado necesitas.";

export const metadata = pageMetadata({ title: "Calculadora de consumo de alimento para cuyes", description, path: `/herramientas/${tool.slug}` });

export default function Page() {
    return (
        <ToolPage
            tool={tool}
            description={description}
            intro="Planifica tus compras de alimento: kilos de concentrado y forraje por día y por mes, y sacos de alimento balanceado que necesitarás."
            explainer={
                <>
                    <h2 className="text-2xl font-display font-bold text-neutral-900">Cómo usar esta calculadora</h2>
                    <p>Calculamos la población estable de tu granja (reproductores, crías en lactancia y cuyes en engorde) y la multiplicamos por la ración diaria de cada grupo. Las raciones por defecto son las de referencia de nuestra granja en sistema mixto (forraje + concentrado).</p>
                    <p>Aprende a elegir tu sistema en <Link href="/blog/sistemas-alimentacion-cuyes-mejor-opcion" className="text-primary font-semibold">sistemas de alimentación en cuyes</Link> o mira el video de <Link href="/videos#alimentacion" className="text-primary font-semibold">alimentación</Link>.</p>
                </>
            }
            faqs={[
                { question: "¿Cuánto come un cuy al día?", answer: "Depende de su etapa y del sistema de alimentación. Como referencia, en nuestra granja un reproductor recibe unos 30 g de concentrado y 150 g de forraje al día en sistema mixto." },
                { question: "¿Puedo criar cuyes sin pasto verde?", answer: "Sí, con alimento balanceado completo y agua a voluntad. En nuestro canal mostramos cómo producimos todo el año a 4,100 m sin depender del pasto verde." },
            ]}
        >
            <FeedCalculator />
        </ToolPage>
    );
}
