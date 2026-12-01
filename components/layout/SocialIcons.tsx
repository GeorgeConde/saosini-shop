import { Facebook, Youtube } from "lucide-react";
import { SOCIAL } from "@/lib/site";

export function TikTokIcon({ className = "w-5 h-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
            <path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.4a2.9 2.9 0 1 1-2-2.7V9.2a6.3 6.3 0 1 0 5.4 6.2V8.7a8.1 8.1 0 0 0 3.8 1V6.7Z" />
        </svg>
    );
}

export const SOCIAL_LINKS = [
    { name: "YouTube", href: SOCIAL.youtube.url, label: `Saosini en YouTube (${SOCIAL.youtube.handle})`, Icon: Youtube, hover: "hover:bg-[#FF0000]" },
    { name: "Facebook", href: SOCIAL.facebook.url, label: "Saosini en Facebook", Icon: Facebook, hover: "hover:bg-[#1877F2]" },
    { name: "TikTok", href: SOCIAL.tiktok.url, label: `Saosini en TikTok (${SOCIAL.tiktok.handle})`, Icon: TikTokIcon, hover: "hover:bg-black" },
] as const;
