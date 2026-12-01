import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

export default function WhatsAppButton() {
    return (
        <a
            href={waLink("Hola Granja Saosini, quisiera información.")}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#20bd5a] transition-all hover:scale-110 z-50 flex items-center justify-center group"
            aria-label="Contactar por WhatsApp"
        >
            <MessageCircle className="w-8 h-8" />
            <span className="absolute right-full mr-4 bg-white text-neutral-900 px-3 py-1 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-sm pointer-events-none">
                ¡Chatea con nosotros!
            </span>
        </a>
    );
}
