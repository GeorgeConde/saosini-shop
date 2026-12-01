import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, GraduationCap, MessageCircle, PlayCircle } from "lucide-react";
import { formatCourseDuration, getPublishedCourses } from "@/lib/courses";
import { formatSoles } from "@/lib/offerings";
import { breadcrumbJsonLd, courseJsonLd, pageMetadata } from "@/lib/seo";
import { waLink } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import LeadForm from "@/components/leads/LeadForm";

export const revalidate = 300;

export const metadata = pageMetadata({
    title: "Cursos de crianza de cuyes online",
    description: "Cursos online de crianza tecnificada de cuyes de Granja Saosini: genética, alimentación, sanidad y manejo, con videos paso a paso desde nuestra granja en Cusco.",
    path: "/cursos",
});

export default async function CoursesPage() {
    const courses = await getPublishedCourses();

    return (
        <div className="bg-neutral-50 min-h-screen">
            <JsonLd
                data={[
                    breadcrumbJsonLd([
                        { name: "Inicio", path: "/" },
                        { name: "Cursos", path: "/cursos" },
                    ]),
                    ...courses.map((c) =>
                        courseJsonLd({ slug: c.slug, title: c.title, subtitle: c.subtitle, coverImage: c.coverImage, price: Number(c.offering.price), lessons: c.stats.lessons, seconds: c.stats.seconds })
                    ),
                ]}
            />
            <section className="bg-primary-dark text-white">
                <div className="max-w-5xl mx-auto px-4 py-14 md:py-20 text-center space-y-4">
                    <GraduationCap className="w-12 h-12 text-secondary mx-auto" />
                    <h1 className="text-4xl md:text-5xl font-display font-bold">Cursos de crianza de cuyes</h1>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto">
                        Aprende lo que aplicamos cada día en nuestra granja a 4,100 m: genética, alimentación, sanidad y manejo, con videos paso a paso.
                    </p>
                </div>
            </section>

            <div className="max-w-5xl mx-auto px-4 py-12">
                {courses.length === 0 ? (
                    <div className="bg-white rounded-3xl p-10 border border-neutral-100 text-center space-y-4">
                        <h2 className="text-2xl font-display font-bold text-neutral-900">Muy pronto</h2>
                        <p className="text-neutral-600 max-w-xl mx-auto">
                            Estamos grabando nuestros primeros cursos. Escríbenos y te avisamos apenas abran las inscripciones.
                        </p>
                        <div className="max-w-xl mx-auto text-left">
                            <LeadForm source="cursos" defaultInterest="cursos" showInterest={false} />
                        </div>
                        <a href={waLink("Hola Granja Saosini, avísenme cuando abran los cursos.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-green-700 font-semibold">
                            <MessageCircle className="w-5 h-5" /> O escríbenos por WhatsApp
                        </a>
                        <p className="text-sm text-neutral-500">
                            Mientras tanto, mira nuestros <Link href="/videos" className="text-primary font-semibold">videos gratuitos</Link>.
                        </p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 gap-6">
                        {courses.map((c) => (
                            <Link key={c.id} href={`/cursos/${c.slug}`} className="group bg-white rounded-3xl overflow-hidden border border-neutral-100 hover:shadow-lg transition-shadow flex flex-col">
                                <div className="relative aspect-video bg-primary-dark">
                                    {c.coverImage && <Image src={c.coverImage} alt={c.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />}
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <p className="text-xs font-bold uppercase tracking-wider text-secondary-dark">{c.level}</p>
                                    <h2 className="text-xl font-display font-bold text-neutral-900 mt-1">{c.title}</h2>
                                    <p className="text-neutral-600 mt-2">{c.subtitle}</p>
                                    <p className="text-sm text-neutral-500 mt-4 flex gap-4">
                                        <span className="flex items-center gap-1"><PlayCircle className="w-4 h-4" /> {c.stats.lessons} lecciones</span>
                                        {formatCourseDuration(c.stats.seconds) && (
                                            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {formatCourseDuration(c.stats.seconds)}</span>
                                        )}
                                    </p>
                                    <p className="mt-auto pt-5 flex items-center justify-between">
                                        <span className="text-2xl font-bold text-primary">{formatSoles(c.offering.price)}</span>
                                        <span className="inline-flex items-center gap-1 font-semibold text-primary group-hover:gap-2 transition-all">
                                            Ver curso <ArrowRight className="w-4 h-4" />
                                        </span>
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
