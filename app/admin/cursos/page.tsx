import Link from "next/link";
import prisma from "@/lib/prisma";
import { activeEntitlementWhere } from "@/lib/access";
import { formatSoles } from "@/lib/offerings";
import NewCourseForm from "./NewCourseForm";

export const dynamic = "force-dynamic";

export default async function AdminCoursesPage() {
    const courses = await prisma.course.findMany({
        orderBy: { createdAt: "desc" },
        include: {
            offering: { include: { _count: { select: { entitlements: { where: activeEntitlementWhere() } } } } },
            modules: { select: { _count: { select: { lessons: true } } } },
        },
    });

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-display font-bold text-neutral-900">Cursos</h1>
                <p className="text-neutral-500 mt-1">Crea el curso, arma sus módulos y lecciones con videos de YouTube (no listados) y publícalo cuando esté listo.</p>
            </div>
            <NewCourseForm />
            <ul className="bg-white rounded-2xl ring-1 ring-neutral-200 divide-y divide-neutral-100">
                {courses.length === 0 && <li className="p-5 text-neutral-500">Aún no hay cursos.</li>}
                {courses.map((c) => {
                    const lessons = c.modules.reduce((s, m) => s + m._count.lessons, 0);
                    return (
                        <li key={c.id} className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                            <div>
                                <p className="font-bold text-neutral-900">
                                    {c.title}
                                    <span className={`ml-2 text-xs font-semibold px-2 py-0.5 rounded-full ${c.published ? "bg-green-100 text-green-800" : "bg-neutral-100 text-neutral-600"}`}>
                                        {c.published ? "Publicado" : "Borrador"}
                                    </span>
                                    {c.published && !c.offering.active && <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">Inscripciones cerradas</span>}
                                </p>
                                <p className="text-sm text-neutral-500">
                                    {formatSoles(c.offering.price)} · {c.modules.length} módulos · {lessons} lecciones · {c.offering._count.entitlements} alumnos · /cursos/{c.slug}
                                </p>
                            </div>
                            <div className="flex gap-4 text-sm font-semibold">
                                <Link href={`/cursos/${c.slug}`} className="text-neutral-600 hover:text-neutral-900">Ver</Link>
                                <Link href={`/admin/cursos/${c.id}`} className="text-primary">Editar</Link>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
