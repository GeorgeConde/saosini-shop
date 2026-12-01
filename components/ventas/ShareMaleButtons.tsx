"use client";

import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";

/** Share this male's page: native share sheet on phones, WhatsApp or copy link. */
export default function ShareMaleButtons({ code }: { code: string }) {
    const [copied, setCopied] = useState(false);
    const text = `Macho elite jaula ${code} – Granja Saosini`;

    const share = async () => {
        const url = window.location.href;
        if (navigator.share) {
            try {
                await navigator.share({ title: text, url });
                return;
            } catch {
                // cancelled: fall through to WhatsApp
            }
        }
        window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, "_blank", "noopener,noreferrer");
    };

    const copy = async () => {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="flex gap-2">
            <button type="button" onClick={share} className="flex-1 inline-flex items-center justify-center gap-2 border border-neutral-300 rounded-xl py-2.5 text-sm font-semibold hover:bg-neutral-50">
                <Share2 className="w-4 h-4" /> Compartir
            </button>
            <button type="button" onClick={copy} className="inline-flex items-center justify-center gap-2 border border-neutral-300 rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-neutral-50">
                {copied ? <Check className="w-4 h-4 text-green-600" /> : <Link2 className="w-4 h-4" />} {copied ? "Copiado" : "Copiar enlace"}
            </button>
        </div>
    );
}
