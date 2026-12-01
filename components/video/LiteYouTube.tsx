"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

/**
 * YouTube embed that only loads the player after a click. A plain iframe pulls
 * ~1 MB of YouTube scripts per video, which would sink a page that lists all
 * the channel's videos.
 */
export default function LiteYouTube({ id, title, priority = false }: { id: string; title: string; priority?: boolean }) {
    const [playing, setPlaying] = useState(false);

    if (playing) {
        return (
            <iframe
                className="w-full aspect-video rounded-2xl bg-black"
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            />
        );
    }

    return (
        <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Reproducir video: ${title}`}
            className="group relative w-full aspect-video rounded-2xl overflow-hidden bg-black"
        >
            <Image
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt={title}
                fill
                priority={priority}
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-cover opacity-90 group-hover:opacity-100 transition-opacity"
            />
            <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 rounded-full bg-red-600 group-hover:bg-red-700 text-white flex items-center justify-center shadow-xl transition-transform group-hover:scale-110">
                    <Play className="w-7 h-7 ml-1" fill="currentColor" />
                </span>
            </span>
        </button>
    );
}
