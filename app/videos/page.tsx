import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Eye, Youtube } from "lucide-react";
import { breadcrumbJsonLd, pageMetadata, videoJsonLd } from "@/lib/seo";
import { SOCIAL } from "@/lib/site";
import { VIDEO_TOPICS, formatDuration, formatViews, getVideos, type VideoTopic } from "@/lib/videos";
import LiteYouTube from "@/components/video/LiteYouTube";
import JsonLd from "@/components/seo/JsonLd";

// The YouTube feed is re-read at most twice a day (see getVideos).
export const revalidate = 43200;

export const metadata = pageMetadata({
    title: "Videos de crianza de cuyes: alimentación, reproducción y sanidad",
    description: "Más de 600 mil vistas en YouTube: aprende a criar cuyes con los videos de Granja Saosini. Alimentación en altura, empadre, manejo de crías, pulgas, galpones y bebederos.",
    path: "/videos",
});

export default async function VideosPage() {
    const videos = await getVideos();
    const totalViews = videos.reduce((s, v) => s + v.viewsSnapshot, 0);
    const [featured, ...rest] = [...videos].sort((a, b) => b.viewsSnapshot - a.viewsSnapshot);
    const topics = Object.keys(VIDEO_TOPICS) as VideoTopic[];

    return (
        <div className="bg-neutral-50">
            <JsonLd
                data={[
                    breadcrumbJsonLd([
                        { name: "Inicio", path: "/" },
                        { name: "Videos", path: "/videos" },
                    ]),
                    ...videos.filter((v) => v.durationSeconds > 0).map(videoJsonLd),
                ]}
            />

            <section className="bg-primary-dark text-white">
                <div className="max-w-6xl mx-auto px-4 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
                    <div className="space-y-5">
                        <p className="inline-flex items-center gap-2 text-secondary-light text-sm font-bold uppercase tracking-wider">
                            <Youtube className="w-5 h-5" /> Canal Saosini
                        </p>
                        <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight">Aprende a criar cuyes con nuestros videos</h1>
                        <p className="text-white/80 text-lg">
                            Todo lo que hacemos en la granja, explicado paso a paso: más de{" "}
                            <strong className="text-white">{Math.floor(totalViews / 1000).toLocaleString("es-PE")} mil vistas</strong> de productores de todo el Perú.
                        </p>
                        <a
                            href={`${SOCIAL.youtube.url}?sub_confirmation=1`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 font-bold px-6 py-3 rounded-xl"
                        >
                            <Youtube className="w-5 h-5" /> Suscríbete al canal
                        </a>
                    </div>
                    {featured && (
                        <div className="space-y-3">
                            <LiteYouTube id={featured.id} title={featured.title} priority />
                            <p className="font-semibold">{featured.title}</p>
                        </div>
                    )}
                </div>
            </section>

            <nav aria-label="Temas" className="sticky top-20 z-30 bg-white/95 backdrop-blur border-b border-neutral-200">
                <div className="max-w-6xl mx-auto px-4 py-3 flex gap-2 overflow-x-auto">
                    {topics.map((t) => (
                        <a key={t} href={`#${t}`} className="shrink-0 text-sm font-semibold px-4 py-2 rounded-full bg-neutral-100 hover:bg-primary hover:text-white text-neutral-700 transition-colors">
                            {VIDEO_TOPICS[t].label}
                        </a>
                    ))}
                </div>
            </nav>

            <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
                {topics.map((t) => {
                    const list = [featured, ...rest].filter((v) => v && v.topic === t);
                    if (!list.length) return null;
                    return (
                        <section key={t} id={t} className="scroll-mt-40">
                            <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900">{VIDEO_TOPICS[t].label}</h2>
                            <p className="text-neutral-600 mb-6">{VIDEO_TOPICS[t].description}</p>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {list.map((v) => (
                                    <article key={v.id} className="bg-white rounded-2xl p-3 border border-neutral-100 shadow-sm flex flex-col">
                                        <LiteYouTube id={v.id} title={v.title} />
                                        <div className="px-2 pt-3 pb-1 flex-1 flex flex-col">
                                            <h3 className="font-bold text-neutral-900 leading-snug">{v.title}</h3>
                                            <p className="text-sm text-neutral-500 mt-2 flex items-center gap-4">
                                                {v.viewsSnapshot > 0 && (
                                                    <span className="flex items-center gap-1"><Eye className="w-4 h-4" /> {formatViews(v.viewsSnapshot)}</span>
                                                )}
                                                {v.durationSeconds > 0 && (
                                                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {formatDuration(v.durationSeconds)}</span>
                                                )}
                                            </p>
                                            {v.postSlug && (
                                                <Link href={`/blog/${v.postSlug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-dark">
                                                    <BookOpen className="w-4 h-4" /> Leer la guía escrita <ArrowRight className="w-4 h-4" />
                                                </Link>
                                            )}
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </section>
                    );
                })}
            </div>

            <section className="bg-white border-t border-neutral-100">
                <div className="max-w-4xl mx-auto px-4 py-14 text-center space-y-4">
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900">¿Quieres empezar con buena genética?</h2>
                    <p className="text-neutral-600">Los mismos reproductores que ves en los videos: machos elite y lotes de hembras desde S/ 50.</p>
                    <Link href="/catalogo" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl">
                        Ver reproductores <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
