import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { toolBySlug } from "@/lib/tools/catalog";
import ToolPage from "@/components/tools/ToolPage";
import BreedingCalendar from "@/components/tools/BreedingCalendar";

const tool = toolBySlug("calendario-reproductivo")!;
const description = "Calcula gratis la fecha probable de parto de tu cuy desde el día de empadre, además del destete, la fecha de venta y los próximos partos. Basado en los ciclos de Granja Saosini.";

export const metadata = pageMetadata({ title: "Calendario reproductivo del cuy: calcula la fecha de parto", description, path: `/herramientas/${tool.slug}` });

export default function Page() {
    return (
        <ToolPage
            tool={tool}
            description={description}
            intro="Ingresa la fecha en que juntaste a la hembra con el macho y obtén la fecha probable de parto, el destete, cuándo estarán listos para la venta y tus próximos partos."
            explainer={
                <>
                    <h2 className="text-2xl font-display font-bold text-neutral-900">Cómo calculamos las fechas</h2>
                    <p>Usamos los tiempos promedio de nuestra granja: <strong>67 días de gestación</strong>, <strong>14 días hasta el destete</strong> y <strong>46 días de engorde</strong>. Con empadre continuo (la hembra vuelve a quedar preñada después del parto), cada ciclo dura unos 81 días, lo que da alrededor de 4.5 partos por madre al año.</p>
                    <p>Puedes cambiar cada valor según tus propios registros. Aprende más en nuestra guía del <Link href="/blog/ciclo-reproductivo-cuy-guia-paso-a-paso-saosini" className="text-primary font-semibold">ciclo reproductivo del cuy</Link>.</p>
                </>
            }
            faqs={[
                { question: "¿Cuántos días dura la gestación de un cuy?", answer: "En nuestra granja la gestación promedio es de 67 días. Puede variar algunos días según la línea genética, la alimentación y el número de crías." },
                { question: "¿Cuándo se destetan las crías de cuy?", answer: "Trabajamos con destete a los 14 días de nacidas, cuando las crías ya consumen forraje y concentrado por sí mismas." },
                { question: "¿Cuántos partos tiene una cuy al año?", answer: "Con empadre continuo, alrededor de 4.5 partos por año: cada ciclo de gestación más lactancia dura unos 81 días." },
            ]}
        >
            <BreedingCalendar />
        </ToolPage>
    );
}
