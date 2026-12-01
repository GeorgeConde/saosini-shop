import type { Metadata } from "next";
import { BRAND, CONTACT, LOCATIONS, SITE_URL, SOCIAL } from "@/lib/site";

export const DEFAULT_OG_IMAGE = {
    url: "/images/brand/og-default.jpg",
    width: 1200,
    height: 630,
    alt: "Granja Saosini – cuyes reproductores de genética seleccionada",
};

type PageMetaInput = {
    /** Page title without the brand; the root layout template appends it. */
    title: string;
    description: string;
    /** Path starting with "/", used for the canonical URL and og:url. */
    path: string;
    image?: { url: string; width?: number; height?: number; alt?: string };
    /** Use the title as-is, without the "| Granja Saosini" template. */
    absoluteTitle?: boolean;
    type?: "website" | "article";
};

/**
 * Builds consistent page metadata: canonical URL, Open Graph and Twitter card
 * with a share image (WhatsApp and Facebook previews use og:image).
 */
export function pageMetadata({ title, description, path, image, absoluteTitle, type = "website" }: PageMetaInput): Metadata {
    const img = image ?? DEFAULT_OG_IMAGE;
    const fullTitle = absoluteTitle ? title : `${title} | ${BRAND.name}`;
    return {
        title: absoluteTitle ? { absolute: title } : title,
        description,
        alternates: { canonical: path },
        openGraph: {
            title: fullTitle,
            description,
            url: path,
            siteName: BRAND.name,
            locale: "es_PE",
            type,
            images: [img],
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
            images: [img.url],
        },
    };
}

/* ---------- JSON-LD (schema.org) ---------- */

const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

export function organizationJsonLd() {
    const [main, ...branches] = LOCATIONS;
    return {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#organization`,
        name: BRAND.name,
        alternateName: BRAND.shortName,
        description: BRAND.description,
        url: SITE_URL,
        logo: abs(BRAND.icon),
        image: abs(DEFAULT_OG_IMAGE.url),
        telephone: `+${CONTACT.whatsapp}`,
        foundingDate: String(BRAND.foundingYear),
        priceRange: "S/ 50 – S/ 200",
        address: {
            "@type": "PostalAddress",
            addressLocality: main.locality,
            addressRegion: "Cusco",
            postalCode: "08275",
            addressCountry: "PE",
        },
        geo: { "@type": "GeoCoordinates", latitude: main.lat, longitude: main.lng },
        hasMap: main.mapsUrl,
        areaServed: [
            { "@type": "AdministrativeArea", name: "Cusco" },
            { "@type": "AdministrativeArea", name: "Sur del Perú" },
            { "@type": "City", name: "Lima" },
        ],
        sameAs: [SOCIAL.youtube.url, SOCIAL.facebook.url, SOCIAL.tiktok.url, SOCIAL.googleMaps.url],
        contactPoint: [
            {
                "@type": "ContactPoint",
                telephone: `+${CONTACT.whatsapp}`,
                contactType: "sales",
                availableLanguage: ["es", "qu"],
                areaServed: "PE",
            },
        ],
        department: branches.map((b) => ({
            "@type": "LocalBusiness",
            name: b.name,
            address: {
                "@type": "PostalAddress",
                streetAddress: b.address,
                addressLocality: b.locality,
                addressRegion: "Cusco",
                addressCountry: "PE",
            },
            telephone: `+${CONTACT.whatsapp}`,
        })),
    };
}

export function websiteJsonLd() {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: BRAND.name,
        url: SITE_URL,
        inLanguage: "es-PE",
        publisher: { "@id": `${SITE_URL}/#organization` },
    };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((i) => ({
            "@type": "Question",
            name: i.question,
            acceptedAnswer: { "@type": "Answer", text: i.answer },
        })),
    };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((i, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: i.name,
            item: abs(i.path),
        })),
    };
}

export function videoJsonLd(v: { id: string; title: string; description: string; uploadDate: string; durationSeconds: number; viewsSnapshot?: number }) {
    return {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: v.title,
        description: v.description || v.title,
        thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`],
        uploadDate: v.uploadDate,
        ...(v.durationSeconds ? { duration: `PT${Math.floor(v.durationSeconds / 60)}M${v.durationSeconds % 60}S` } : {}),
        contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
        embedUrl: `https://www.youtube.com/embed/${v.id}`,
        ...(v.viewsSnapshot
            ? { interactionStatistic: { "@type": "InteractionCounter", interactionType: { "@type": "WatchAction" }, userInteractionCount: v.viewsSnapshot } }
            : {}),
        publisher: { "@id": `${SITE_URL}/#organization` },
    };
}

export function courseJsonLd(c: {
    slug: string;
    title: string;
    subtitle: string;
    coverImage?: string | null;
    price: number;
    lessons: number;
    seconds: number;
}) {
    const url = `${SITE_URL}/cursos/${c.slug}`;
    return {
        "@context": "https://schema.org",
        "@type": "Course",
        "@id": url,
        name: c.title,
        description: c.subtitle,
        url,
        inLanguage: "es",
        ...(c.coverImage ? { image: [abs(c.coverImage)] } : {}),
        provider: { "@type": "Organization", name: BRAND.name, sameAs: SITE_URL },
        offers: {
            "@type": "Offer",
            category: "Paid",
            price: c.price.toFixed(2),
            priceCurrency: "PEN",
            availability: "https://schema.org/InStock",
            url,
        },
        hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "Online",
            ...(c.seconds ? { courseWorkload: `PT${Math.max(1, Math.round(c.seconds / 3600))}H` } : {}),
        },
    };
}

export function toolJsonLd(t: { slug: string; title: string; description: string; free: boolean }) {
    return {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: t.title,
        description: t.description,
        url: `${SITE_URL}/herramientas/${t.slug}`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        inLanguage: "es",
        isAccessibleForFree: t.free,
        ...(t.free ? { offers: { "@type": "Offer", price: "0", priceCurrency: "PEN" } } : {}),
        publisher: { "@id": `${SITE_URL}/#organization` },
    };
}
