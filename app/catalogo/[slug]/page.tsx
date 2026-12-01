import { permanentRedirect } from "next/navigation";

// Individual product pages were retired when the public catalog became a
// guide; old links and search results land on the guide instead.
export default function RetiredProductPage() {
    permanentRedirect("/catalogo");
}
