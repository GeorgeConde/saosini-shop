import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, Lock, PlayCircle, ShieldCheck } from "lucide-react";
import { completedLessonIds, courseStats, formatCourseDuration, getCourseBySlug } from "@/lib/courses";
import { getSessionUser, hasAccess } from "@/lib/access";
import { durationLabel, formatSoles } from "@/lib/offerings";
import { breadcrumbJsonLd, courseJsonLd, pageMetadata } from "@/lib/seo";
import { renderPostContent } from "@/lib/sanitize-content";
import { formatDuration } from "@/lib/videos";
import JsonLd from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const course = await getCourseBySlug(slug);
    if (!course) return { title: "Curso no encontrado" };
    return pageMetadata({
        title: course.title,
        description: course.subtitle,
        path: `/cursos/${course.slug}`,
        ...(course.coverImage ? { image: { url: course.coverImage, alt: course.title } } : {}),
    });
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const user = await getSessionUser();
    // Admins can preview a course before publishing it.
    const course = await getCourseBySlug(slug, { includeDrafts: user?.role === "ADMIN" });
    if (!course) notFound();

    const stats = courseStats(course);
    const owned = user ? user.role === "ADMIN" || (await hasAccess(user.id, course.offering.slug)) : false;
    const done = user && owned ? await completedLessonIds(user.id, course) : new Set<string>();
    const lessons = course.modules.flatMap((m) => m.lessons);
    const nextLesson = lessons.find((l) => !done.has(l.id)) ?? lessons[0];
    const buyHref = `/cuenta/comprar/${course.offering.slug}`;
    const price = Number(course.offering.price);

    return (
        <div className="bg-neutral-50 min-h-screen">
            <JsonLd
                data={[
                    breadcrumbJsonLd([
                        { name: "Inicio", path: "/" },
                        { name: "Cursos", path: "/cursos" },
                        { name: course.title, path: `/cursos/${course.slug}` },
                    ]),
                    courseJsonLd({ slug: course.slug, title: course.title, subtitle: course.subtitle, coverImage: course.coverImage, price, lessons: stats.lessons, seconds: stats.seconds }),
                ]}
            />

            {!course.published && (
                <p className="bg-amber-100 text-amber-900 text-center text-sm font-semibold py-2">Borrador: solo los administradores ven esta página.</p>
            )}

            <section className="bg-primary-dark text-white">
                <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 grid lg:grid-cols-[1fr_380px] gap-10 items-start">
                    <div className="space-y-4">
                        <nav className="text-sm text-white/70"><Link href="/cursos" className="hover:text-white">Cursos</Link> / {course.level}</nav>
                        <h1 className="text-3xl md:text-5xl font-display font-bold leading-tight">{course.title}</h1>
                        <p className="text-lg text-white/85">{course.subtitle}</p>
                        <p className="text-sm text-white/70 flex flex-wrap gap-4">
                            <span className="flex items-center gap-1"><PlayCircle className="w-4 h-4" /> {stats.lessons} lecciones</span>
                            {formatCourseDuration(stats.seconds) && <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {formatCourseDuration(stats.seconds)} de video</span>}
                            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> {durationLabel(course.offering.durationDays)}</span>
                        </p>
                    </div>

                    <aside className="bg-white text-neutral-900 rounded-3xl overflow-hidden shadow-xl">
                        {course.coverImage && (
                            <div className="relative aspect-video">
                                <Image src={course.coverImage} alt={course.title} fill priority className="object-cover" sizes="380px" />
                            </div>
                        )}
                        <div className="p-6 space-y-4">
                            {owned ? (
                                <>
                                    {user && done.size > 0 && (
                                        <p className="text-sm text-neutral-600">Tu avance: {done.size} de {stats.lessons} lecciones</p>
                                    )}
                                    {nextLesson && (
                                        <Link href={`/cursos/${course.slug}/${nextLesson.slug}`} className="block text-center bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl">
                                            {done.size > 0 ? "Continuar curso" : "Empezar curso"}
                                        </Link>
                                    )}
                                </>
                            ) : (
                                <>
                                    <p className="text-3xl font-bold text-primary">{formatSoles(price)}</p>
                                    <p className="text-sm text-neutral-500">{durationLabel(course.offering.durationDays)} · Pago con Yape o Plin</p>
                                    {course.offering.active ? (
                                        <Link href={buyHref} className="block text-center bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl">
                                            Inscribirme
                                        </Link>
                                    ) : (
                                        <p className="text-sm text-amber-800 bg-amber-50 rounded-xl p-3">Inscripciones cerradas por ahora.</p>
                                    )}
                                    {stats.previews > 0 && <p className="text-xs text-neutral-500 text-center">Puedes ver gratis las lecciones marcadas como vista previa.</p>}
                                </>
                            )}
                        </div>
                    </aside>
                </div>
            </section>

            <div className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-[1fr_380px] gap-10">
                <div className="space-y-12">
                    {course.outcomes.length > 0 && (
                        <section className="bg-white rounded-3xl p-7 border border-neutral-100">
                            <h2 className="text-2xl font-display font-bold text-neutral-900 mb-4">Lo que aprenderás</h2>
                            <ul className="grid sm:grid-cols-2 gap-3">
                                {course.outcomes.map((o) => (
                                    <li key={o} className="flex gap-2 text-neutral-700"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /> {o}</li>
                                ))}
                            </ul>
                        </section>
                    )}

                    <section>
                        <h2 className="text-2xl font-display font-bold text-neutral-900 mb-4">Contenido del curso</h2>
                        <div className="space-y-4">
                            {course.modules.map((m, mi) => (
                                <div key={m.id} className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
                                    <h3 className="px-5 py-4 font-bold text-neutral-900 bg-neutral-50 border-b border-neutral-100">
                                        Módulo {mi + 1}: {m.title}
                                    </h3>
                                    <ul className="divide-y divide-neutral-100">
                                        {m.lessons.map((l) => {
                                            const open = owned || l.isPreview;
                                            const row = (
                                                <span className="flex items-center gap-3 px-5 py-3">
                                                    {done.has(l.id) ? <CheckCircle2 className="w-5 h-5 text-primary" /> : open ? <PlayCircle className="w-5 h-5 text-primary" /> : <Lock className="w-5 h-5 text-neutral-400" />}
                                                    <span className="flex-1 text-neutral-800">{l.title}</span>
                                                    {l.isPreview && !owned && <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">Vista previa</span>}
                                                    {l.durationSeconds ? <span className="text-sm text-neutral-500">{formatDuration(l.durationSeconds)}</span> : null}
                                                </span>
                                            );
                                            return (
                                                <li key={l.id}>
                                                    {open ? <Link href={`/cursos/${course.slug}/${l.slug}`} className="block hover:bg-neutral-50">{row}</Link> : row}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="bg-white rounded-3xl p-7 border border-neutral-100 blog-content">
                        <h2 className="text-2xl font-display font-bold text-neutral-900 mb-2">Sobre este curso</h2>
                        <div dangerouslySetInnerHTML={{ __html: renderPostContent(course.description) }} />
                    </section>
                </div>
            </div>
        </div>
    );
}
