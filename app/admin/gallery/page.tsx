import { getGalleryItems } from "@/lib/actions/gallery";
import GalleryClient from "./GalleryClient";

// Admin data must always be fresh; without this the page is prerendered at build time.
export const dynamic = 'force-dynamic';

export default async function GalleryPage() {
    const { items } = await getGalleryItems();

    return (
        <div className="space-y-6">
            <GalleryClient initialItems={items || []} />
        </div>
    );
}
