import { redirect } from "next/navigation";

// The public cart/checkout was retired: sales go through the private catalog
// shared on WhatsApp.
export default function RetiredCheckoutPage() {
    redirect("/catalogo");
}
