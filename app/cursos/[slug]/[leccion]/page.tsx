import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, PlayCircle } from "lucide-react";
import { completedLessonIds, flatLessons, getCourseBySlug } from "@/lib/courses";
import { getSessionUser, hasAccess } from "@/lib/access";
import { renderPostContent } from "@/lib/sanitize-content";
import CompleteLessonButton from "@/components/course/CompleteLessonButton";

export const dynamic = "force-dynamic";

// Lessons are the paid product: keep them out of search results.
export async function generateMetadata({ params }: { params: Promise<{ slug: string; leccion: string }> }): Promise<Metadata> {
    const { slug, leccion } = await params;
    const course = await getCourseBySlug(slug, { includeDrafts: true });
    const lesson = course ? flatLessons(course).find((l) => l.slug === leccion) : undefined;
    return {
        title: lesson && course ? `${lesson.title} · ${course.title}` : "Lección",
        robots: { index: false, follow: false },
    };
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string; leccion: string }> }) {
    const { slug, leccion } = await params;
    const user = await getSessionUser();
    const course = await getCourseBySlug(slug, { includeDrafts: user?.role === "ADMIN" });
    if (!course) notFound();

    const lessons = flatLessons(course);
    const index = lessons.findIndex((l) => l.slug === leccion);
    if (index === -1) notFound();
    const lesson = lessons[index];

    const owned = user ? user.role === "ADMIN" || (await hasAccess(user.id, course.offering.slug)) : false;
    if (!owned && !lesson.isPreview) {
        // Not purchased: logged-out visitors go to login (and come back), the
        // rest to the course page where they can enroll.
        if (!user) redirect(`/login?callbackUrl=${encodeURIComponent(`/cursos/${slug}/${leccion}`)}`);
        redirect(`/cursos/${slug}`);
    }

    const done = user && owned ? await completedLessonIds(user.id, course) : new Set<string>();
    const prev = lessons[index - 1];
    const next = lessons[index + 1];
    const canOpen = (l: (typeof lessons)[number]) => owned || l.isPreview;

    return (
        <div className="bg-neutral-950 min-h-screen text-white">
            <div className="max-w-7xl mx-auto px-4 py-6 grid lg:grid-cols-[1fr_340px] gap-6">
                <main className="space-y-5">
                    <Link href={`/cursos/${course.slug}`} className="inline-flex items-center gap-1 text-sm text-white/70 hover:text-white">
                        <ArrowLeft className="w-4 h-4" /> {course.title}
                    </Link>

                    {lesson.videoId ? (
                        <iframe
                            className="w-full aspect-video rounded-2xl bg-black"
                            src={`https://www.youtube-nocookie.com/embed/${lesson.videoId}?rel=0&modestbranding=1`}
                            title={lesson.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    ) : (
                        <div className="w-full aspect-video rounded-2xl bg-neutral-900 flex items-center justify-center text-white/60">Esta lección no tiene video.</div>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <h1 className="text-2xl md:text-3xl font-display font-bold">{lesson.title}</h1>
                        {user && owned && <CompleteLessonButton lessonId={lesson.id} completed={done.has(lesson.id)} />}
                    </div>

                    {!owned && (
                        <p className="bg-primary/20 border border-primary/40 rounded-2xl p-4 text-sm">
                            Estás viendo una lección de vista previa.{" "}
                            <Link href={`/cursos/${course.slug}`} className="font-bold underline">Inscríbete para ver el curso completo.</Link>
                        </p>
                    )}

                    {lesson.content && (
                        <div className="bg-white text-neutral-900 rounded-2xl p-6 blog-content" dangerouslySetInnerHTML={{ __html: renderPostContent(lesson.content) }} />
                    )}

                    <div className="flex justify-between gap-3 pt-2">
                        {prev && canOpen(prev) ? (
                            <Link href={`/cursos/${course.slug}/${prev.slug}`} className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2.5 rounded-xl text-sm font-semibold">
                                <ArrowLeft className="w-4 h-4" /> Anterior
                            </Link>
                        ) : <span />}
                        {next && canOpen(next) ? (
                            <Link href={`/cursos/${course.slug}/${next.slug}`} className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark px-4 py-2.5 rounded-xl text-sm font-bold">
                                Siguiente <ArrowRight className="w-4 h-4" />
                            </Link>
                        ) : null}
                    </div>
                </main>

                <aside className="bg-neutral-900 rounded-2xl p-4 h-fit lg:sticky lg:top-24 max-h-[80vh] overflow-y-auto">
                    {owned && <p className="text-xs text-white/60 mb-3">{done.size} de {lessons.length} lecciones completadas</p>}
                    {course.modules.map((m, mi) => (
                        <div key={m.id} className="mb-4">
                            <p className="text-xs font-bold uppercase tracking-wider text-secondary-light mb-2">Módulo {mi + 1}: {m.title}</p>
                            <ul className="space-y-1">
                                {m.lessons.map((l) => {
                                    const active = l.id === lesson.id;
                                    const icon = done.has(l.id) ? <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> : canOpen(l) ? <PlayCircle className="w-4 h-4 shrink-0" /> : <Lock className="w-4 h-4 text-white/40 shrink-0" />;
                                    const cls = `flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${active ? "bg-primary text-white" : "text-white/80"}`;
                                    return (
                                        <li key={l.id}>
                                            {canOpen(l) ? (
                                                <Link href={`/cursos/${course.slug}/${l.slug}`} className={`${cls} hover:bg-white/10`}>{icon}{l.title}</Link>
                                            ) : (
                                                <span className={`${cls} text-white/40`}>{icon}{l.title}</span>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </aside>
            </div>
        </div>
    );
}
