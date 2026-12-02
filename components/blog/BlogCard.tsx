import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface BlogCardProps {
    post: {
        title: string;
        slug: string;
        excerpt: string;
        featuredImage: string | null;
        publishedAt: Date | null;
        author: {
            name: string | null;
            image: string | null;
        };
        category: {
            name: string;
            slug: string;
        };
    };
    variant?: 'dark' | 'light';
}

/** Editorial article card: image, category, title, excerpt. */
export default function BlogCard({ post, variant = 'light' }: BlogCardProps) {
    const isDark = variant === 'dark';
    const date = post.publishedAt
        ? new Date(post.publishedAt).toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric' })
        : null;

    return (
        <article className="group h-full">
            <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
                <div className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl ${isDark ? 'bg-white/5' : 'bg-neutral-100'}`}>
                    {post.featuredImage ? (
                        <Image
                            src={post.featuredImage}
                            alt={post.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <span className="font-display text-3xl text-neutral-300">Saosini</span>
                        </div>
                    )}
                </div>

                <div className="pt-5 flex flex-col flex-grow">
                    <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${isDark ? 'text-secondary' : 'text-secondary-dark'}`}>
                        {post.category.name}
                        {date && <span className={`font-normal normal-case tracking-normal ${isDark ? 'text-white/50' : 'text-neutral-500'}`}> · {date}</span>}
                    </p>
                    <h3 className={`mt-3 font-display text-xl leading-snug line-clamp-2 transition-colors ${isDark ? 'text-white group-hover:text-secondary' : 'text-neutral-900 group-hover:text-primary'}`}>
                        {post.title}
                    </h3>
                    <p className={`mt-3 text-sm leading-relaxed line-clamp-3 flex-grow ${isDark ? 'text-white/60' : 'text-neutral-600'}`}>
                        {post.excerpt}
                    </p>
                    <span className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${isDark ? 'text-secondary' : 'text-primary'}`}>
                        Leer artículo
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                </div>
            </Link>
        </article>
    );
}
