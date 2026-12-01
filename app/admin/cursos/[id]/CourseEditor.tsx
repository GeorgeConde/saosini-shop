"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CldUploadWidget } from "next-cloudinary";
import { ArrowDown, ArrowUp, Eye, Pencil, Plus, Trash2, Video } from "lucide-react";
import { addModule, deleteLesson, deleteModule, moveLesson, moveModule, renameModule, saveLesson, updateCourse } from "@/lib/actions/admin-course";
import { formatDuration } from "@/lib/videos";

type CourseForm = {
    id: string;
    slug: string;
    title: string;
    subtitle: string;
    description: string;
    level: string;
    coverImage: string;
    outcomes: string[];
    published: boolean;
    price: number;
    durationDays: number | null;
    enrollmentOpen: boolean;
};
type LessonRow = { id: string; slug: string; title: string; videoId: string | null; durationSeconds: number | null; content: string; isPreview: boolean };
type ModuleRow = { id: string; title: string; lessons: LessonRow[] };

const field = "w-full border border-neutral-300 rounded-xl px-3 py-2 text-sm bg-white text-neutral-900";
const label = "text-sm font-bold text-neutral-700";

type ActionResult = { success: boolean; error?: string };

function useAction() {
    const router = useRouter();
    const [pending, start] = useTransition();
    const [error, setError] = useState<string | null>(null);
    const run = (fn: () => Promise<ActionResult>, after?: () => void) =>
        start(async () => {
            setError(null);
            const r = await fn();
            if (!r.success) return setError(r.error ?? "Error");
            after?.();
            router.refresh();
        });
    return { pending, error, run };
}

export default function CourseEditor({ course, modules }: { course: CourseForm; modules: ModuleRow[] }) {
    return (
        <div className="space-y-10">
            <CourseDetails course={course} />
            <Curriculum courseId={course.id} courseSlug={course.slug} modules={modules} />
        </div>
    );
}

function CourseDetails({ course }: { course: CourseForm }) {
    const { pending, error, run } = useAction();
    const [f, setF] = useState({ ...course, outcomesText: course.outcomes.join("\n"), durationText: course.durationDays ? String(course.durationDays) : "", priceText: String(course.price) });
    const [saved, setSaved] = useState(false);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        setSaved(false);
        run(
            () =>
                updateCourse(course.id, {
                    title: f.title,
                    subtitle: f.subtitle,
                    description: f.description,
                    level: f.level,
                    coverImage: f.coverImage,
                    outcomes: f.outcomesText.split("\n").map((s) => s.trim()).filter(Boolean),
                    published: f.published,
                    price: Number(f.priceText),
                    durationDays: f.durationText ? Number(f.durationText) : null,
                    enrollmentOpen: f.enrollmentOpen,
                }),
            () => setSaved(true)
        );
    };

    return (
        <form onSubmit={submit} className="bg-white rounded-2xl p-6 ring-1 ring-neutral-200 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-display font-bold text-neutral-900">Datos del curso</h1>
                <Link href={`/cursos/${course.slug}`} target="_blank" className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    <Eye className="w-4 h-4" /> Ver página del curso
                </Link>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                <label className="md:col-span-2"><span className={label}>Título</span><input required value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} className={field} /></label>
                <label className="md:col-span-2"><span className={label}>Subtítulo (1–2 líneas; Google lo usa como descripción)</span><input value={f.subtitle} onChange={(e) => setF({ ...f, subtitle: e.target.value })} className={field} /></label>
                <label className="md:col-span-2"><span className={label}>Descripción (Markdown: **negrita**, ## títulos, - listas)</span><textarea rows={8} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} className={field} /></label>
                <label className="md:col-span-2"><span className={label}>Lo que aprenderás (una idea por línea)</span><textarea rows={4} value={f.outcomesText} onChange={(e) => setF({ ...f, outcomesText: e.target.value })} className={field} /></label>
                <label><span className={label}>Nivel</span><input value={f.level} onChange={(e) => setF({ ...f, level: e.target.value })} className={field} placeholder="Principiante" /></label>
                <label><span className={label}>Precio (S/)</span><input required type="number" min="1" step="0.01" value={f.priceText} onChange={(e) => setF({ ...f, priceText: e.target.value })} className={field} /></label>
                <label><span className={label}>Duración del acceso (días)</span><input type="number" min="1" value={f.durationText} onChange={(e) => setF({ ...f, durationText: e.target.value })} className={field} placeholder="Vacío = de por vida" /></label>
                <div>
                    <span className={label}>Portada</span>
                    <div className="flex gap-2 items-center mt-1">
                        <input value={f.coverImage} onChange={(e) => setF({ ...f, coverImage: e.target.value })} className={field} placeholder="URL de la imagen" />
                        <CldUploadWidget uploadPreset="saosini_shop" onSuccess={(r) => { const info = r.info as { secure_url?: string } | undefined; if (info?.secure_url) setF((p) => ({ ...p, coverImage: info.secure_url! })); }}>
                            {({ open }) => <button type="button" onClick={() => open()} className="shrink-0 border border-neutral-300 rounded-xl px-3 py-2 text-sm font-semibold">Subir</button>}
                        </CldUploadWidget>
                    </div>
                </div>
            </div>
            <div className="flex flex-wrap gap-6">
                <label className="flex items-center gap-2"><input type="checkbox" checked={f.published} onChange={(e) => setF({ ...f, published: e.target.checked })} /><span className="text-sm font-semibold">Publicado (visible en /cursos)</span></label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={f.enrollmentOpen} onChange={(e) => setF({ ...f, enrollmentOpen: e.target.checked })} /><span className="text-sm font-semibold">Inscripciones abiertas (se puede comprar)</span></label>
            </div>
            {error && <p className="text-sm text-red-700">{error}</p>}
            <div className="flex items-center gap-3">
                <button disabled={pending} className="bg-primary hover:bg-primary-dark disabled:opacity-50 text-white font-bold px-5 py-2.5 rounded-xl text-sm">Guardar</button>
                {saved && !pending && <span className="text-sm text-green-700">Guardado</span>}
            </div>
        </form>
    );
}

function Curriculum({ courseId, courseSlug, modules }: { courseId: string; courseSlug: string; modules: ModuleRow[] }) {
    const { pending, error, run } = useAction();
    const [newModule, setNewModule] = useState("");

    return (
        <section className="space-y-4">
            <h2 className="text-2xl font-display font-bold text-neutral-900">Módulos y lecciones</h2>
            {error && <p className="text-sm text-red-700">{error}</p>}
            {modules.map((m, i) => (
                <ModuleCard key={m.id} module={m} index={i} total={modules.length} courseSlug={courseSlug} />
            ))}
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    run(() => addModule(courseId, newModule), () => setNewModule(""));
                }}
                className="flex gap-2"
            >
                <input value={newModule} onChange={(e) => setNewModule(e.target.value)} placeholder="Nombre del nuevo módulo" className={field} />
                <button disabled={pending} className="shrink-0 inline-flex items-center gap-1 bg-neutral-900 text-white font-bold px-4 py-2 rounded-xl text-sm"><Plus className="w-4 h-4" /> Módulo</button>
            </form>
        </section>
    );
}

function ModuleCard({ module: m, index, total, courseSlug }: { module: ModuleRow; index: number; total: number; courseSlug: string }) {
    const { pending, error, run } = useAction();
    const [renaming, setRenaming] = useState(false);
    const [title, setTitle] = useState(m.title);
    const [editing, setEditing] = useState<LessonRow | "new" | null>(null);
    const [confirmDelete, setConfirmDelete] = useState(false);

    return (
        <div className="bg-white rounded-2xl ring-1 ring-neutral-200 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 bg-neutral-50 border-b border-neutral-200">
                {renaming ? (
                    <form className="flex-1 flex gap-2" onSubmit={(e) => { e.preventDefault(); run(() => renameModule(m.id, title), () => setRenaming(false)); }}>
                        <input value={title} onChange={(e) => setTitle(e.target.value)} className={field} />
                        <button className="text-sm font-bold text-primary">OK</button>
                    </form>
                ) : (
                    <p className="flex-1 font-bold text-neutral-900">Módulo {index + 1}: {m.title}</p>
                )}
                <button disabled={pending || index === 0} onClick={() => run(() => moveModule(m.id, -1))} aria-label="Subir módulo" className="p-1 disabled:opacity-30"><ArrowUp className="w-4 h-4" /></button>
                <button disabled={pending || index === total - 1} onClick={() => run(() => moveModule(m.id, 1))} aria-label="Bajar módulo" className="p-1 disabled:opacity-30"><ArrowDown className="w-4 h-4" /></button>
                <button onClick={() => setRenaming(!renaming)} aria-label="Renombrar módulo" className="p-1"><Pencil className="w-4 h-4" /></button>
                {confirmDelete ? (
                    <span className="text-sm flex gap-2">
                        <button onClick={() => run(() => deleteModule(m.id))} className="text-red-700 font-bold">Borrar módulo y sus lecciones</button>
                        <button onClick={() => setConfirmDelete(false)} className="text-neutral-500">No</button>
                    </span>
                ) : (
                    <button onClick={() => setConfirmDelete(true)} aria-label="Borrar módulo" className="p-1 text-neutral-500 hover:text-red-700"><Trash2 className="w-4 h-4" /></button>
                )}
            </div>
            {error && <p className="px-4 pt-2 text-sm text-red-700">{error}</p>}
            <ul className="divide-y divide-neutral-100">
                {m.lessons.map((l, li) => (
                    <li key={l.id} className="px-4 py-2.5 flex items-center gap-2 text-sm">
                        <Video className={`w-4 h-4 shrink-0 ${l.videoId ? "text-primary" : "text-neutral-300"}`} />
                        <span className="flex-1">
                            {l.title}
                            {l.isPreview && <span className="ml-2 text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">Vista previa</span>}
                            {l.durationSeconds ? <span className="ml-2 text-neutral-400">{formatDuration(l.durationSeconds)}</span> : null}
                        </span>
                        <Link href={`/cursos/${courseSlug}/${l.slug}`} target="_blank" className="text-neutral-500 hover:text-neutral-900">Ver</Link>
                        <button disabled={pending || li === 0} onClick={() => run(() => moveLesson(l.id, -1))} aria-label="Subir lección" className="p-1 disabled:opacity-30"><ArrowUp className="w-4 h-4" /></button>
                        <button disabled={pending || li === m.lessons.length - 1} onClick={() => run(() => moveLesson(l.id, 1))} aria-label="Bajar lección" className="p-1 disabled:opacity-30"><ArrowDown className="w-4 h-4" /></button>
                        <button onClick={() => setEditing(l)} className="font-semibold text-primary">Editar</button>
                    </li>
                ))}
                {m.lessons.length === 0 && <li className="px-4 py-3 text-sm text-neutral-500">Sin lecciones todavía.</li>}
            </ul>
            <div className="px-4 py-3 border-t border-neutral-100">
                {editing ? (
                    <LessonForm moduleId={m.id} lesson={editing === "new" ? null : editing} onDone={() => setEditing(null)} />
                ) : (
                    <button onClick={() => setEditing("new")} className="inline-flex items-center gap-1 text-sm font-bold text-primary"><Plus className="w-4 h-4" /> Agregar lección</button>
                )}
            </div>
        </div>
    );
}

function LessonForm({ moduleId, lesson, onDone }: { moduleId: string; lesson: LessonRow | null; onDone: () => void }) {
    const { pending, error, run } = useAction();
    const [f, setF] = useState({
        title: lesson?.title ?? "",
        video: lesson?.videoId ? `https://youtu.be/${lesson.videoId}` : "",
        minutes: lesson?.durationSeconds ? String(Math.round(lesson.durationSeconds / 60)) : "",
        content: lesson?.content ?? "",
        isPreview: lesson?.isPreview ?? false,
    });
    const [confirmDelete, setConfirmDelete] = useState(false);

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                run(
                    () => saveLesson({ id: lesson?.id, moduleId, title: f.title, video: f.video, durationMinutes: f.minutes ? Number(f.minutes) : null, content: f.content, isPreview: f.isPreview }),
                    onDone
                );
            }}
            className="space-y-3 bg-neutral-50 rounded-xl p-4"
        >
            <label className="block"><span className={label}>Título de la lección</span><input required value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} className={field} /></label>
            <label className="block"><span className={label}>Enlace del video en YouTube (súbelo como &quot;No listado&quot;)</span><input value={f.video} onChange={(e) => setF({ ...f, video: e.target.value })} className={field} placeholder="https://youtu.be/..." /></label>
            <label className="block"><span className={label}>Duración en minutos (opcional, se calcula sola desde YouTube)</span><input type="number" min="0" step="0.5" value={f.minutes} onChange={(e) => setF({ ...f, minutes: e.target.value })} className={field} /></label>
            <label className="block"><span className={label}>Notas de la lección (Markdown, opcional)</span><textarea rows={4} value={f.content} onChange={(e) => setF({ ...f, content: e.target.value })} className={field} /></label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={f.isPreview} onChange={(e) => setF({ ...f, isPreview: e.target.checked })} /><span className="text-sm font-semibold">Vista previa gratuita (cualquiera puede verla)</span></label>
            {error && <p className="text-sm text-red-700">{error}</p>}
            <div className="flex flex-wrap items-center gap-3">
                <button disabled={pending} className="bg-primary hover:bg-primary-dark disabled:opacity-50 text-white font-bold px-4 py-2 rounded-xl text-sm">{pending ? "Guardando…" : "Guardar lección"}</button>
                <button type="button" onClick={onDone} className="text-sm text-neutral-600">Cancelar</button>
                {lesson && (confirmDelete ? (
                    <span className="text-sm flex gap-2 ml-auto">
                        <button type="button" onClick={() => run(() => deleteLesson(lesson.id), onDone)} className="text-red-700 font-bold">Sí, borrar lección</button>
                        <button type="button" onClick={() => setConfirmDelete(false)} className="text-neutral-500">No</button>
                    </span>
                ) : (
                    <button type="button" onClick={() => setConfirmDelete(true)} className="ml-auto text-sm text-neutral-500 hover:text-red-700">Borrar</button>
                ))}
            </div>
        </form>
    );
}
