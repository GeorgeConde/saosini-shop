'use server';

import { revalidatePath } from "next/cache";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { parseYouTubeId } from "@/lib/courses";

type Result<T = object> = ({ success: true } & T) | { success: false; error: string };

const slugify = (s: string) =>
    s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80) || "curso";

async function guard() {
    const auth = await requireAdmin();
    return auth.authorized ? null : auth.error;
}

function refresh(courseSlug?: string) {
    revalidatePath("/admin/cursos", "layout");
    revalidatePath("/cursos", "layout");
    if (courseSlug) revalidatePath(`/cursos/${courseSlug}`, "layout");
    revalidatePath("/sitemap.xml");
}

/** Creates a draft course plus the (inactive) offering it is sold through. */
export async function createCourse(title: string, price: number): Promise<Result<{ id: string }>> {
    const err = await guard();
    if (err) return { success: false, error: err };
    const t = title.trim();
    if (t.length < 3) return { success: false, error: "Escribe un título" };
    if (!(price > 0)) return { success: false, error: "Precio inválido" };

    let slug = slugify(t);
    for (let i = 2; await prisma.course.findUnique({ where: { slug } }); i++) slug = `${slugify(t)}-${i}`;
    let offeringSlug = `curso-${slug}`;
    for (let i = 2; await prisma.offering.findUnique({ where: { slug: offeringSlug } }); i++) offeringSlug = `curso-${slug}-${i}`;

    const course = await prisma.$transaction(async (tx) => {
        const offering = await tx.offering.create({
            data: { slug: offeringSlug, kind: "COURSE", title: t, summary: t, price, active: false },
        });
        return tx.course.create({
            data: { slug, offeringId: offering.id, title: t, subtitle: "", description: "", published: false },
        });
    });
    refresh();
    return { success: true, id: course.id };
}

const courseSchema = z.object({
    title: z.string().trim().min(3).max(150),
    subtitle: z.string().trim().max(300),
    description: z.string().max(20000),
    level: z.string().trim().max(40),
    coverImage: z.string().trim().url().or(z.literal("")),
    outcomes: z.array(z.string().trim().min(1).max(200)).max(20),
    published: z.boolean(),
    price: z.number().positive().max(99999),
    durationDays: z.number().int().positive().max(3650).nullable(),
    enrollmentOpen: z.boolean(),
});

export async function updateCourse(id: string, raw: unknown): Promise<Result> {
    const err = await guard();
    if (err) return { success: false, error: err };
    const parsed = courseSchema.safeParse(raw);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message || "Datos inválidos" };
    const d = parsed.data;
    if (d.published && d.subtitle.length < 10) return { success: false, error: "Para publicar, escribe un subtítulo (lo usa Google como descripción)." };

    const course = await prisma.course.update({
        where: { id },
        data: { title: d.title, subtitle: d.subtitle, description: d.description, level: d.level || "Principiante", coverImage: d.coverImage || null, outcomes: d.outcomes, published: d.published },
    });
    await prisma.offering.update({
        where: { id: course.offeringId },
        data: { title: d.title, summary: d.subtitle || d.title, price: d.price, durationDays: d.durationDays, active: d.enrollmentOpen, coverImage: d.coverImage || null },
    });
    refresh(course.slug);
    return { success: true };
}

/* ---------- modules ---------- */

export async function addModule(courseId: string, title: string): Promise<Result> {
    const err = await guard();
    if (err) return { success: false, error: err };
    if (title.trim().length < 2) return { success: false, error: "Escribe el nombre del módulo" };
    const last = await prisma.courseModule.findFirst({ where: { courseId }, orderBy: { position: "desc" } });
    await prisma.courseModule.create({ data: { courseId, title: title.trim(), position: (last?.position ?? -1) + 1 } });
    refresh();
    return { success: true };
}

export async function renameModule(id: string, title: string): Promise<Result> {
    const err = await guard();
    if (err) return { success: false, error: err };
    await prisma.courseModule.update({ where: { id }, data: { title: title.trim() } });
    refresh();
    return { success: true };
}

export async function deleteModule(id: string): Promise<Result> {
    const err = await guard();
    if (err) return { success: false, error: err };
    await prisma.courseModule.delete({ where: { id } });
    refresh();
    return { success: true };
}

/** Swaps position with the neighbour above (-1) or below (+1). */
export async function moveModule(id: string, dir: -1 | 1): Promise<Result> {
    const err = await guard();
    if (err) return { success: false, error: err };
    const m = await prisma.courseModule.findUniqueOrThrow({ where: { id } });
    const siblings = await prisma.courseModule.findMany({ where: { courseId: m.courseId }, orderBy: { position: "asc" } });
    await swap(siblings, id, dir, (a, pos) => prisma.courseModule.update({ where: { id: a }, data: { position: pos } }));
    refresh();
    return { success: true };
}

/* ---------- lessons ---------- */

const lessonSchema = z.object({
    id: z.string().optional(),
    moduleId: z.string().min(1),
    title: z.string().trim().min(2).max(200),
    video: z.string().trim().max(300),
    durationMinutes: z.number().min(0).max(600).nullable(),
    content: z.string().max(20000),
    isPreview: z.boolean(),
});

/** Reads a YouTube video's length from its watch page (works for unlisted). */
async function youtubeDurationSeconds(videoId: string): Promise<number | null> {
    try {
        const res = await fetch(`https://www.youtube.com/watch?v=${videoId}`, { headers: { "Accept-Language": "es" }, cache: "no-store" });
        const m = (await res.text()).match(/"lengthSeconds":"(\d+)"/);
        return m ? Number(m[1]) : null;
    } catch {
        return null;
    }
}

export async function saveLesson(raw: unknown): Promise<Result> {
    const err = await guard();
    if (err) return { success: false, error: err };
    const parsed = lessonSchema.safeParse(raw);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message || "Datos inválidos" };
    const d = parsed.data;

    const videoId = d.video ? parseYouTubeId(d.video) : null;
    if (d.video && !videoId) return { success: false, error: "No reconozco ese enlace de YouTube." };
    const durationSeconds = d.durationMinutes ? Math.round(d.durationMinutes * 60) : videoId ? await youtubeDurationSeconds(videoId) : null;

    const mod = await prisma.courseModule.findUniqueOrThrow({ where: { id: d.moduleId }, include: { course: { include: { modules: { include: { lessons: true } } } } } });
    const taken = new Set(mod.course.modules.flatMap((m) => m.lessons).filter((l) => l.id !== d.id).map((l) => l.slug));
    const base = slugify(d.title);
    let slug = base;
    for (let i = 2; taken.has(slug); i++) slug = `${base}-${i}`;

    const data = { title: d.title, slug, videoProvider: "youtube", videoId, durationSeconds, content: d.content || null, isPreview: d.isPreview };
    if (d.id) {
        await prisma.lesson.update({ where: { id: d.id }, data });
    } else {
        const last = await prisma.lesson.findFirst({ where: { moduleId: d.moduleId }, orderBy: { position: "desc" } });
        await prisma.lesson.create({ data: { ...data, moduleId: d.moduleId, position: (last?.position ?? -1) + 1 } });
    }
    refresh(mod.course.slug);
    return { success: true };
}

export async function deleteLesson(id: string): Promise<Result> {
    const err = await guard();
    if (err) return { success: false, error: err };
    await prisma.lesson.delete({ where: { id } });
    refresh();
    return { success: true };
}

export async function moveLesson(id: string, dir: -1 | 1): Promise<Result> {
    const err = await guard();
    if (err) return { success: false, error: err };
    const l = await prisma.lesson.findUniqueOrThrow({ where: { id } });
    const siblings = await prisma.lesson.findMany({ where: { moduleId: l.moduleId }, orderBy: { position: "asc" } });
    await swap(siblings, id, dir, (a, pos) => prisma.lesson.update({ where: { id: a }, data: { position: pos } }));
    refresh();
    return { success: true };
}

async function swap(list: { id: string }[], id: string, dir: -1 | 1, set: (id: string, pos: number) => Promise<unknown>) {
    const i = list.findIndex((x) => x.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= list.length) return;
    const order = list.map((x) => x.id);
    [order[i], order[j]] = [order[j], order[i]];
    // Rewrite all positions: keeps them dense even if older rows collided.
    await prisma.$transaction(order.map((x, pos) => set(x, pos) as never));
}
