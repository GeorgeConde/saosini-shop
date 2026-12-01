import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { REGIONS } from '@/lib/regions';
import { TOOLS } from '@/lib/tools/catalog';
import prisma from '@/lib/prisma';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = SITE_URL;

    const courses = await prisma.course.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } });

    // Fetch all published blog posts
    const blogPosts = await prisma.blogPost.findMany({
        where: { status: 'PUBLISHED' },
        select: { slug: true, updatedAt: true }
    });

    // Fetch all blog categories
    const blogCategories = await prisma.blogCategory.findMany({
        select: { slug: true, updatedAt: true }
    });

    const blogPostEntries = blogPosts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: post.updatedAt,
        changeFrequency: 'weekly' as const,
        priority: 0.8, // High priority for content indexing
    }));

    const blogCategoryEntries = blogCategories.map((category) => ({
        url: `${baseUrl}/blog?categoria=${category.slug}`,
        lastModified: category.updatedAt,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }));

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        {
            url: `${baseUrl}/catalogo`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/herramientas`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        ...TOOLS.map((t) => ({
            url: `${baseUrl}/herramientas/${t.slug}`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: t.premium ? 0.6 : 0.8,
        })),
        {
            url: `${baseUrl}/cursos`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        ...courses.map((c) => ({
            url: `${baseUrl}/cursos/${c.slug}`,
            lastModified: c.updatedAt,
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        })),
        {
            url: `${baseUrl}/videos`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        ...REGIONS.map((r) => ({
            url: `${baseUrl}/cuyes-reproductores/${r.slug}`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        })),
        {
            url: `${baseUrl}/nosotros`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.5,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/contacto`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.4,
        },
        {
            url: `${baseUrl}/envios`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/preguntas-frecuentes`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/terminos`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.2,
        },
        ...blogPostEntries,
        ...blogCategoryEntries,
    ];
}
