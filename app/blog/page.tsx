import { getAllCategories, getPublishedPosts } from '@/lib/actions/blog';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import BlogCard from '@/components/blog/BlogCard';
import PageHeader from '@/components/layout/PageHeader';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const revalidate = 60; // Revalidate every minute

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ categoria?: string }> }): Promise<Metadata> {
    const { categoria } = await searchParams;
    if (categoria) {
        const { categories = [] } = await getAllCategories();
        const cat = (categories as { slug: string; name: string }[]).find((c) => c.slug === categoria);
        if (cat) {
            return pageMetadata({
                title: `${cat.name}: guías de crianza de cuyes`,
                description: `Artículos de ${cat.name.toLowerCase()} en la crianza de cuyes: guías prácticas de Granja Saosini, criadores en Cusco a 4,100 m.`,
                path: `/blog?categoria=${cat.slug}`,
            });
        }
    }
    return pageMetadata({
        title: "Guía del productor: crianza de cuyes paso a paso",
        description: "Guías prácticas de crianza de cuyes: alimentación, reproducción, sanidad, galpones y negocio. Experiencia real de Granja Saosini en Cusco, con videos.",
        path: "/blog",
    });
}

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ categoria?: string }> }) {
    const { categoria } = await searchParams;
    const [postsData, categoriesData] = await Promise.all([
        getPublishedPosts(100, categoria),
        getAllCategories()
    ]);

    const posts = postsData.success ? postsData.posts : [];
    const categories = categoriesData.success ? categoriesData.categories : [];

    return (
        <div className="bg-ivory min-h-screen">
            <PageHeader
                eyebrow="Guía del productor"
                title={<>Crianza de cuyes,<span className="sr-only">: guía</span> paso a paso</>}
                text="Guías técnicas y prácticas sobre alimentación, reproducción, sanidad y galpones, escritas desde nuestra experiencia criando a 4,100 metros."
                image="/images/home/crianza-tecnica-cuyes-jaulas.webp"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                <nav aria-label="Categorías" className="border-b border-neutral-200 py-5 mb-12">
                    <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                        <Link
                            href="/blog"
                            className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-colors ${!categoria ? 'bg-primary text-white' : 'text-neutral-600 border border-neutral-200 hover:border-primary hover:text-primary'}`}
                        >
                            Todos
                        </Link>
                        {categories.map((cat) => (
                            <Link
                                key={cat.id}
                                href={`/blog?categoria=${cat.slug}`}
                                className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-colors ${categoria === cat.slug ? 'bg-primary text-white' : 'text-neutral-600 border border-neutral-200 hover:border-primary hover:text-primary'}`}
                            >
                                {cat.name}
                            </Link>
                        ))}
                    </div>
                </nav>

                {posts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
                        {posts.map((post) => (
                            <BlogCard key={post.id} post={post as any} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24 border border-dashed border-neutral-300 rounded-2xl">
                        <h2 className="text-2xl text-neutral-900">No encontramos artículos</h2>
                        <p className="mt-2 text-neutral-600">Prueba con otra categoría.</p>
                        <Link href="/blog" className="mt-8 btn-primary">Ver todos los artículos</Link>
                    </div>
                )}

                <section className="mt-24 rounded-2xl bg-primary-dark text-white p-8 md:p-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                    <div className="max-w-xl">
                        <p className="eyebrow text-secondary">Reproductores Saosini</p>
                        <h2 className="mt-4 text-3xl md:text-4xl leading-tight text-white">¿Quieres mejorar la genética de tu galpón?</h2>
                        <p className="mt-4 text-white/70">Machos elite y lotes de hembras seleccionados uno por uno en nuestra granja de Layo.</p>
                    </div>
                    <Link href="/catalogo" className="btn-secondary text-primary-dark hover:text-white shrink-0 px-7 py-3.5">
                        Ver reproductores <ArrowRight className="w-4 h-4" />
                    </Link>
                </section>
            </div>
        </div>
    );
}
