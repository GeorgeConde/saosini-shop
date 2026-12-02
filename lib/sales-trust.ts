import { RESERVATION_HOURS } from "@/lib/sales";

/**
 * Persuasion content for the private sales page (/v/[token]). Every claim here
 * comes from something the farm already publishes (FAQ, /envios, /nosotros,
 * the selection guide, the YouTube channel) or from how the system works, so
 * the page never promises more than the farm delivers. Edit the copy here,
 * not in the components.
 *
 * TODO(owner): add real customer testimonials (name, city, photo, quote) to
 * TESTIMONIALS once you have permission from those customers. The section
 * stays hidden while the list is empty.
 */

/** Social proof figures, rounded down from the accounts on 2026-12-01. */
export const TRUST_STATS = [
    { value: "Desde 2020", label: "criando y seleccionando" },
    { value: "4,100 m", label: "granja en Layo, Cusco" },
    { value: "+640 mil", label: "vistas en YouTube" },
    { value: "27 mil", label: "seguidores en Facebook" },
] as const;

export const WHY_US = [
    {
        icon: "Trophy",
        title: "Solo los mejores de cada camada",
        text: "Comparamos el peso de cada cuy con sus hermanos de la misma edad. Los que se quedan atrás no pasan a reproducción.",
    },
    {
        icon: "Mountain",
        title: "Criados a 4,100 metros",
        text: "Nuestros cuyes crecen con frío extremo en Layo. Son rústicos y resistentes, y se adaptan bien a granjas de menor altura.",
    },
    {
        icon: "TrendingUp",
        title: "Seleccionados por rendimiento",
        text: "Elegimos por peso, precocidad, prolificidad y conversión alimenticia: lo que hace rentable tu granja.",
    },
    {
        icon: "Camera",
        title: "Lo que ves es lo que recibes",
        text: "Cada macho elite tiene foto real, peso y código de jaula. Los lotes tienen el video del corral de esta semana.",
    },
] as const;

export const SELECTION_STEPS = [
    {
        title: "Velocidad de crecimiento",
        text: "Pesamos a la misma edad y nos quedamos con los líderes. Buscamos hembras de 800 a 900 g a los 42–45 días.",
    },
    {
        title: "Forma del cuerpo",
        text: "Pecho amplio, espalda recta y grupa redondeada: animales fuertes, con partos más fáciles y menos pérdidas.",
    },
    {
        title: "Temperamento",
        text: "Descartamos animales nerviosos. Un cuy dócil come mejor, se estresa menos y produce más.",
    },
    {
        title: "Machos elite",
        text: "El mejor de su camada, de 1,200 a 1,500 g, con buen desarrollo testicular y listo para empadre.",
    },
] as const;

export const FARM_VIDEOS = [
    { id: "ZCbpl2IVBqM", title: "Recorrido por nuestra granja" },
    { id: "C58f7rYnf5c", title: "Nuestro galpón de crianza" },
    { id: "ae0oWLi7awM", title: "Cómo producimos todo el año a 4,100 m" },
] as const;

export const FARM_PHOTOS = [
    { src: "/images/home/granja-cuyes-reproductores-cusco.webp", alt: "Cuyes reproductores en la Granja Saosini" },
    { src: "/images/home/crianza-tecnica-cuyes-jaulas.webp", alt: "Crianza técnica de cuyes en jaulas" },
] as const;

export const GUARANTEES = [
    {
        icon: "ShieldCheck",
        title: "Salud garantizada",
        text: "Cada reproductor pasa un control antes del viaje y garantizamos su salud al momento de la entrega.",
    },
    {
        icon: "Truck",
        title: "Viajan protegidos",
        text: "Van en jaulas ventiladas, con alimento y agua para el trayecto. Enviamos a todo el sur del Perú y Lima.",
    },
    {
        icon: "Clock",
        title: `Te los separamos ${RESERVATION_HOURS} horas`,
        text: "Al enviar tu pedido, los machos elite que elegiste quedan reservados para ti mientras coordinamos.",
    },
    {
        icon: "MessageCircle",
        title: "Te acompañamos después",
        text: "Asesoría por WhatsApp para la adaptación, el empadre y el manejo de tus nuevos reproductores.",
    },
    {
        icon: "MapPin",
        title: "Visítanos cuando quieras",
        text: "Agenda una visita a la granja en Layo o a nuestra sede en San Sebastián, Cusco, y velos en persona.",
    },
] as const;

export const BUY_STEPS = [
    { title: "Elige", text: "Toca los machos elite que te gusten y la cantidad de hembras o machos del lote." },
    { title: "Envía tu pedido", text: `Llega directo a nuestro WhatsApp y los machos quedan reservados ${RESERVATION_HOURS} horas.` },
    { title: "Coordinamos", text: "Acordamos el pago por Yape o Plin, la fecha y el medio de envío." },
    { title: "Recibe y produce", text: "Recibes tus reproductores sanos y te acompañamos en el empadre." },
] as const;

export const SALES_FAQ = [
    {
        question: "¿Puedo ver los cuyes antes de comprar?",
        answer: "Sí. Puedes visitarnos en Layo o en Cusco, o pedirnos por WhatsApp más fotos y videos del ejemplar que te interesa.",
    },
    {
        question: "¿Cuánto tarda el envío?",
        answer: "A Lima y ciudades principales, entre 24 y 48 horas. A provincias más alejadas, de 3 a 5 días hábiles según la ruta.",
    },
    {
        question: "¿Cuántas hembras pongo con cada macho?",
        answer: "En nuestra granja trabajamos 1 macho con 7 hembras en empadre continuo. Te ayudamos a ajustarlo a tu espacio.",
    },
    {
        question: "¿Qué pasa si un cuy llega mal?",
        answer: "Garantizamos la salud de cada animal al momento de la entrega. Si notas algo al recibirlo, escríbenos ese mismo día por WhatsApp con fotos o un video.",
    },
    {
        question: "¿Cómo pago?",
        answer: "Después de enviar tu pedido coordinamos el pago por Yape o Plin. No pagas nada en esta página.",
    },
] as const;

export type Testimonial = { name: string; city: string; quote: string; photo?: string };

/** Real customer quotes only. Empty list hides the section. */
export const TESTIMONIALS: Testimonial[] = [];
