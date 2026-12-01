import { SOCIAL } from "@/lib/site";

/**
 * Saosini YouTube videos. The static list carries curated titles, topics and
 * links to the matching blog guide (snapshot 2026-12-01). getVideos() adds
 * any newer upload from the channel's public RSS feed, so new videos show up
 * on the site without a code change.
 */

export type VideoTopic = "empezar" | "alimentacion" | "reproduccion" | "sanidad" | "infraestructura";

export const VIDEO_TOPICS: Record<VideoTopic, { label: string; description: string }> = {
    empezar: { label: "Empezar tu crianza", description: "Lo que necesitas saber antes de iniciar una granja de cuyes." },
    alimentacion: { label: "Alimentación", description: "Forraje, alimento balanceado y cómo alimentar en altura." },
    reproduccion: { label: "Reproducción y genética", description: "Empadre, selección de reproductores y manejo de crías." },
    sanidad: { label: "Sanidad", description: "Control de pulgas, piojos y parásitos externos." },
    infraestructura: { label: "Galpones y equipos", description: "Galpones, jaulas, pozas y bebederos automáticos." },
};

export type Video = {
    id: string;
    title: string;
    description: string;
    uploadDate: string;
    durationSeconds: number;
    viewsSnapshot: number;
    topic: VideoTopic;
    postSlug?: string;
};

export const VIDEOS: Video[] = [
    { id: "ae0oWLi7awM", title: "¿Cuyes sin pasto verde? Así producimos todo el año a 4,100 metros", description: "Cómo alimentamos a los cuyes todo el año sin pasto verde en nuestra granja de Layo, a 4,100 m.s.n.m.", uploadDate: "2026-10-20", durationSeconds: 369, viewsSnapshot: 310, topic: "alimentacion" },
    { id: "4eKiyCRRLYs", title: "Jaulas elevadas o pozas para cuyes: ¿cuál es mejor?", description: "¿Es mejor criar cuyes en jaulas elevadas o en pozas?", uploadDate: "2026-07-30", durationSeconds: 246, viewsSnapshot: 1172, topic: "infraestructura" },
    { id: "-QCj_6qGE0M", title: "Tu cuy tiene pulgas: esto es lo que debes hacer", description: "🐹 ¿Tu cuy tiene pulgas? ¡SOLUCIÓN DEFINITIVA aquí!", uploadDate: "2025-08-13", durationSeconds: 540, viewsSnapshot: 4914, topic: "sanidad", postSlug: "control-ectoparasitos-cuyes" },
    { id: "kHhpAVgcyng", title: "Alimentación de los cuyes: todo lo que debes saber", description: "En este video, te explicamos todo lo que necesitas saber sobre la alimentación de cuyes. Si te dedicas a la crianza de cuyes o estás pensando en iniciar tu propia granja, este contenido es para ti. Aprenderás:", uploadDate: "2025-02-03", durationSeconds: 683, viewsSnapshot: 32079, topic: "alimentacion", postSlug: "alimentacion-cuyes-zonas-altura-granja-saosini" },
    { id: "PXUuRxOK4nI", title: "Empadre de cuyes: cómo seleccionar los mejores reproductores", description: "¿Quieres maximizar la producción en tu granja? En este video te enseñamos cómo seleccionar a los mejores machos y hembras para garantizar un crecimiento exitoso y sostenible. Descubre qué características buscar, cómo eva", uploadDate: "2024-12-22", durationSeconds: 651, viewsSnapshot: 8828, topic: "reproduccion", postSlug: "seleccion-y-empadre-como-mejorar-la-genetica-de-tu-granja" },
    { id: "ZCbpl2IVBqM", title: "Crianza de cuyes: conoce una granja moderna", description: "En este video mostramos un recorrido completo por una granja moderna donde se aplica la tecnificacion en cuyes y crianza de cuyes a gran escala. Podrás observar cómo se maneja la alimentacion de cuyes y el sistema de cuy", uploadDate: "2024-12-09", durationSeconds: 707, viewsSnapshot: 34467, topic: "empezar", postSlug: "sobre-nosotros-historia-saosini" },
    { id: "Tsc-JmITLYU", title: "Cómo criar cuyes: empieza tu negocio", description: "Este Video Explica todo los detalles a tomar en cuenta antes de empezar una crianza de cuyes.", uploadDate: "2022-09-12", durationSeconds: 657, viewsSnapshot: 14465, topic: "empezar", postSlug: "como-empezar-crianza-cuyes" },
    { id: "PxhSWwWTKvk", title: "Eliminación de piojos y pulgas en cuyes (parásitos externos)", description: "En este video aprenderás a combatir los parásitos externos(piojo y pulgas) que puedan afectar a nuestros cuyes. A continuación mas información al respecto.", uploadDate: "2022-08-24", durationSeconds: 280, viewsSnapshot: 54737, topic: "sanidad", postSlug: "control-maestro-ectoparasitos-cuyes" },
    { id: "_iBuN9Nk33g", title: "Formulación de alimento balanceado para cuyes", description: "En este video aprenderás a formular tu propio alimento balanceado de una manera fácil a través de una plantilla Excel.", uploadDate: "2022-08-10", durationSeconds: 744, viewsSnapshot: 27452, topic: "alimentacion", postSlug: "como-hacer-alimento-balanceado-cuyes-excel-gratis" },
    { id: "46YZDt-rNZI", title: "Sistemas de alimentación en cuyes: ¿qué dar a los cuyes?", description: "En este video aprenderás sobre las formas que hay para alimentar a los cuyes, de extra te cuento como se alimenta a los cuyes en granja Saosini.", uploadDate: "2022-07-02", durationSeconds: 535, viewsSnapshot: 104273, topic: "alimentacion", postSlug: "sistemas-alimentacion-cuyes-mejor-opcion" },
    { id: "ovo5Jj6JNTU", title: "Manejo de cuyes recién nacidos: evita la muerte de crías", description: "Este video enseña algunos métodos para evitar que las crías recién nacidas mueran o se debiliten. Aprende como hacer sobrevivir a las crías de cuy recién nacidos.", uploadDate: "2022-05-22", durationSeconds: 443, viewsSnapshot: 136788, topic: "reproduccion", postSlug: "como-cuidar-crias-cuyes-recien-nacidas-guia-saosini" },
    { id: "qIy2wiPRqN8", title: "Reproducción de los cuyes paso a paso", description: "Aprende sobre el ciclo reproductivo de los cuyes, explicado paso a paso para mejorar la reproducción de tus cuyes.", uploadDate: "2022-05-03", durationSeconds: 686, viewsSnapshot: 79147, topic: "reproduccion", postSlug: "ciclo-reproductivo-cuy-guia-paso-a-paso-saosini" },
    { id: "IWymO8Us6Ao", title: "Cómo instalar un bebedero automático para cuyes", description: "En este te informaras y aprenderás sobre la variedad de sistemas de bebederos automáticos que hay en el mercado para la crianza de cuyes.", uploadDate: "2022-04-10", durationSeconds: 837, viewsSnapshot: 40659, topic: "infraestructura", postSlug: "como-instalar-bebederos-automaticos-cuyes-sistema-pvc-duradero" },
    { id: "C58f7rYnf5c", title: "Galpón para criar cuyes", description: "Presentamos nuestro nuevo galpón construido para mejorar y facilitar la crianza de cuyes.", uploadDate: "2022-04-02", durationSeconds: 170, viewsSnapshot: 93028, topic: "infraestructura" },
];

export const videoThumb = (id: string, quality: "hq" | "maxres" = "hq") =>
    `https://i.ytimg.com/vi/${id}/${quality === "hq" ? "hqdefault" : "maxresdefault"}.jpg`;
export const videoUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const isoDuration = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`;

export function formatDuration(s: number) {
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function formatViews(n: number) {
    if (n >= 1000) return `${(n / 1000).toLocaleString("es-PE", { maximumFractionDigits: 0 })} mil vistas`;
    return `${n} vistas`;
}

/** Curated videos plus uploads newer than the snapshot, newest first. */
export async function getVideos(): Promise<Video[]> {
    const known = new Set(VIDEOS.map((v) => v.id));
    let fresh: Video[] = [];
    try {
        const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${SOCIAL.youtube.channelId}`, {
            next: { revalidate: 60 * 60 * 12 },
        });
        if (res.ok) {
            const xml = await res.text();
            fresh = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
                .map(([, e]) => ({
                    id: e.match(/<yt:videoId>(.*?)</)?.[1] ?? "",
                    title: decode(e.match(/<title>(.*?)<\/title>/)?.[1] ?? ""),
                    description: decode(e.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] ?? "").split("\n")[0].slice(0, 220),
                    uploadDate: (e.match(/<published>(.{10})/)?.[1] ?? ""),
                    views: Number(e.match(/views="(\d+)"/)?.[1] ?? 0),
                }))
                // Shorts and lives come through the feed too; keep only new
                // long-form uploads with a description.
                .filter((v) => v.id && !known.has(v.id) && v.description)
                .map((v) => ({ id: v.id, title: v.title, description: v.description, uploadDate: v.uploadDate, durationSeconds: 0, viewsSnapshot: v.views, topic: "empezar" as VideoTopic }));
        }
    } catch {
        // Feed unavailable: the curated list is enough.
    }
    return [...fresh, ...VIDEOS].sort((a, b) => b.uploadDate.localeCompare(a.uploadDate));
}

export const videoForPost = (slug: string) => VIDEOS.find((v) => v.postSlug === slug);

function decode(s: string) {
    return s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}
