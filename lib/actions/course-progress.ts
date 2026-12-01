'use server';

import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { getSessionUser, hasAccess } from "@/lib/access";

/** Marks (or unmarks) a lesson as completed for the signed-in student. */
export async function setLessonCompleted(lessonId: string, completed: boolean): Promise<{ ok: boolean; error?: string }> {
    const user = await getSessionUser();
    if (!user) return { ok: false, error: "Inicia sesión" };

    const lesson = await prisma.lesson.findUnique({
        where: { id: lessonId },
        include: { module: { include: { course: { include: { offering: { select: { slug: true } } } } } } },
    });
    if (!lesson) return { ok: false, error: "Lección no encontrada" };
    const course = lesson.module.course;
    const allowed = lesson.isPreview || user.role === "ADMIN" || (await hasAccess(user.id, course.offering.slug));
    if (!allowed) return { ok: false, error: "Sin acceso a este curso" };

    if (completed) {
        await prisma.lessonProgress.upsert({
            where: { userId_lessonId: { userId: user.id, lessonId } },
            update: {},
            create: { userId: user.id, lessonId },
        });
    } else {
        await prisma.lessonProgress.deleteMany({ where: { userId: user.id, lessonId } });
    }
    revalidatePath(`/cursos/${course.slug}`, "layout");
    revalidatePath("/cuenta");
    return { ok: true };
}
