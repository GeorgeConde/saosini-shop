/**
 * Tools shown on /herramientas. Free tools are public (traffic and leads);
 * premium ones are gated with requireAccess(offeringSlug) and sold through
 * the Offering with that slug (create it in Admin → Ofertas y accesos).
 */
export type Tool = {
    slug: string;
    title: string;
    short: string;
    premium: boolean;
    offeringSlug?: string;
};

export const TOOLS: Tool[] = [
    {
        slug: "calendario-reproductivo",
        title: "Calendario reproductivo del cuy",
        short: "Desde la fecha de empadre: parto probable, destete, venta y próximos partos.",
        premium: false,
    },
    {
        slug: "produccion-anual",
        title: "Calculadora de producción anual",
        short: "Cuántos cuyes producirás al año según tus madres, crías por parto y mortalidad.",
        premium: false,
    },
    {
        slug: "consumo-de-alimento",
        title: "Calculadora de consumo de alimento",
        short: "Kilos de concentrado y forraje (y sacos al mes) que necesita tu granja.",
        premium: false,
    },
    {
        slug: "costos-de-produccion",
        title: "Calculadora de costos de producción",
        short: "Costo real de producir cada cuy, precio mínimo de venta, margen y ganancia mensual.",
        premium: true,
        offeringSlug: "calculadora-costos",
    },
];

export const toolBySlug = (slug: string) => TOOLS.find((t) => t.slug === slug);
