import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { toolBySlug } from "@/lib/tools/catalog";
import ToolPage from "@/components/tools/ToolPage";
import ProductionCalculator from "@/components/tools/ProductionCalculator";

const tool = toolBySlug("produccion-anual")!;
const description = "Calculadora gratuita de producción de cuyes: cuántos partos, crías destetadas y cuyes para venta tendrás al año según tus madres, crías por parto y mortalidad.";

export const metadata = pageMetadata({ title: "Calculadora de producción de cuyes al año", description, path: `/herramientas/${tool.slug}` });

export default function Page() {
    return (
        <ToolPage
            tool={tool}
            description={description}
            intro="Proyecta cuántos cuyes podrás vender al año y cómo se distribuye la población de tu granja entre reproductores, crías y engorde."
            explainer={
                <>
                    <h2 className="text-2xl font-display font-bold text-neutral-900">Qué hay detrás del cálculo</h2>
                    <p>Partimos de tus madres y del ciclo reproductivo (gestación + lactancia) para estimar los partos por año. A las crías nacidas les descontamos la mortalidad al nacimiento y en lactancia, y luego la del engorde, para llegar a los cuyes que realmente salen a la venta.</p>
                    <p>La población estable te ayuda a dimensionar jaulas, pozas y el <Link href="/herramientas/consumo-de-alimento" className="text-primary font-semibold">consumo de alimento</Link>. Para saber cuánto te cuesta producir cada cuy, usa la <Link href="/herramientas/costos-de-produccion" className="text-primary font-semibold">calculadora de costos</Link>.</p>
                </>
            }
            faqs={[
                { question: "¿Cuántas crías tiene una cuy por parto?", answer: "Depende de la línea genética y del manejo. En nuestros cálculos usamos 3 crías por parto como referencia; ajusta el valor con tus registros." },
                { question: "¿Cuántos machos necesito para mis hembras?", answer: "Trabajamos con una proporción de 1 macho por cada 7 hembras en el empadre." },
                { question: "¿Por qué es importante la mortalidad en lactancia?", answer: "Es la etapa con más pérdidas. Bajar la mortalidad en lactancia es una de las formas más rápidas de aumentar los cuyes que vendes sin aumentar tus madres." },
            ]}
        >
            <ProductionCalculator />
        </ToolPage>
    );
}
