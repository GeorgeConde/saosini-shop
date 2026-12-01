import prisma from "@/lib/prisma";

/**
 * Course data access. Lesson URLs are /cursos/<course>/<lesson>; lesson slugs
 * are kept unique within a course by the admin actions.
 */

const courseInclude = {
    offering: true,
    modules: {
        orderBy: { position: "asc" as const },
        include: { lessons: { orderBy: { position: "asc" as const } } },
    },
};

export type CourseWithContent = NonNullable<Awaited<ReturnType<typeof getCourseBySlug>>>;
export type CourseLesson = CourseWithContent["modules"][number]["lessons"][number];

export async function getCourseBySlug(slug: string, opts: { includeDrafts?: boolean } = {}) {
    return prisma.course.findFirst({
        where: { slug, ...(opts.includeDrafts ? {} : { published: true }) },
        include: courseInclude,
    });
}

export async function getPublishedCourses() {
    const courses = await prisma.course.findMany({
        where: { published: true },
        include: courseInclude,
        orderBy: { createdAt: "desc" },
    });
    return courses.map((c) => ({ ...c, stats: courseStats(c) }));
}

export function flatLessons(course: Pick<CourseWithContent, "modules">) {
    return course.modules.flatMap((m) => m.lessons);
}

export function courseStats(course: Pick<CourseWithContent, "modules">) {
    const lessons = flatLessons(course);
    return {
        lessons: lessons.length,
        seconds: lessons.reduce((s, l) => s + (l.durationSeconds ?? 0), 0),
        previews: lessons.filter((l) => l.isPreview).length,
    };
}

export async function completedLessonIds(userId: string, course: Pick<CourseWithContent, "modules">) {
    const ids = flatLessons(course).map((l) => l.id);
    if (!ids.length) return new Set<string>();
    const rows = await prisma.lessonProgress.findMany({ where: { userId, lessonId: { in: ids } }, select: { lessonId: true } });
    return new Set(rows.map((r) => r.lessonId));
}

export function formatCourseDuration(seconds: number) {
    if (!seconds) return null;
    const h = Math.floor(seconds / 3600);
    const m = Math.round((seconds % 3600) / 60);
    return h ? `${h} h ${m} min` : `${m} min`;
}

/** Accepts a YouTube URL in any common form, or a bare 11-char id. */
export function parseYouTubeId(input: string): string | null {
    const s = input.trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    const m = s.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
    return m ? m[1] : null;
}
