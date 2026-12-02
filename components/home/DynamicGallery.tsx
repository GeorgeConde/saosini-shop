import { getGalleryItems } from "@/lib/actions/gallery";
import GalleryMarquee from "./GalleryMarquee";

interface GalleryItem {
    id: string;
    title: string | null;
    type: string;
    url: string;
    createdAt: Date;
}

export default async function DynamicGallery() {
    const { items } = await getGalleryItems();

    if (!items || items.length === 0) {
        return null;
    }

    // Filter only images
    const images = (items as GalleryItem[])
        .filter((item) => item.type === "IMAGE")
        .map((item) => ({
            id: item.id,
            title: item.title,
            url: item.url,
        }));

    if (images.length === 0) {
        return null;
    }

    return (
        <section className="py-20 md:py-28 bg-primary-dark relative overflow-hidden" id="galeria">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 relative z-10">
                <div className="text-center max-w-2xl mx-auto">
                    <p className="eyebrow text-secondary justify-center">Desde el galpón</p>
                    <h2 className="mt-4 text-3xl md:text-[2.75rem] leading-tight text-white">Nuestro día a día en la granja</h2>
                    <p className="mt-4 text-lg text-white/65 leading-relaxed">
                        Nuestros ejemplares y el cuidado que ponemos en cada etapa de la crianza.
                    </p>
                </div>
            </div>

            {/* Gallery Marquee */}
            <div className="relative z-10">
                <GalleryMarquee images={images} />
            </div>

            {/* Bottom fade into next section */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-primary-dark to-transparent pointer-events-none z-20" />
        </section>
    );
}
