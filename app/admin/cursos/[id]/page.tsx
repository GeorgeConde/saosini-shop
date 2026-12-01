import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import prisma from "@/lib/prisma";
import CourseEditor from "./CourseEditor";

export const dynamic = "force-dynamic";

export default async function AdminCourseEditPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const course = await prisma.course.findUnique({
        where: { id },
        include: {
            offering: true,
            modules: { orderBy: { position: "asc" }, include: { lessons: { orderBy: { position: "asc" } } } },
        },
    });
    if (!course) notFound();

    return (
        <div className="space-y-6">
            <Link href="/admin/cursos" className="inline-flex items-center gap-1 text-sm text-neutral-500 hover:text-neutral-900">
                <ArrowLeft className="w-4 h-4" /> Cursos
            </Link>
            <CourseEditor
                course={{
                    id: course.id,
                    slug: course.slug,
                    title: course.title,
                    subtitle: course.subtitle,
                    description: course.description,
                    level: course.level,
                    coverImage: course.coverImage ?? "",
                    outcomes: course.outcomes,
                    published: course.published,
                    price: Number(course.offering.price),
                    durationDays: course.offering.durationDays,
                    enrollmentOpen: course.offering.active,
                }}
                modules={course.modules.map((m) => ({
                    id: m.id,
                    title: m.title,
                    lessons: m.lessons.map((l) => ({
                        id: l.id,
                        slug: l.slug,
                        title: l.title,
                        videoId: l.videoId,
                        durationSeconds: l.durationSeconds,
                        content: l.content ?? "",
                        isPreview: l.isPreview,
                    })),
                }))}
            />
        </div>
    );
}
