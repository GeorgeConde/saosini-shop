import Image from "next/image";
import Wave from "@/components/ui/Wave";

/**
 * Standard header for inner pages: light and airy, with an uppercase
 * mixed-weight title (wrap the bold words in <strong>), an optional real
 * farm photo fading in from the right, dotted decoration and a wave edge.
 */
export default function PageHeader({
    eyebrow,
    title,
    text,
    image,
    align = "left",
    children,
}: {
    eyebrow?: string;
    title: React.ReactNode;
    text?: React.ReactNode;
    image?: string;
    align?: "left" | "center";
    children?: React.ReactNode;
}) {
    const centered = align === "center";
    return (
        <header className="relative isolate overflow-hidden bg-[#EEF3E8]">
            {image && (
                <div className="absolute inset-y-0 right-0 w-full md:w-[62%] -z-20">
                    <Image src={image} alt="" fill priority sizes="(max-width: 768px) 100vw, 62vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#EEF3E8] via-[#EEF3E8]/70 to-transparent md:via-[#EEF3E8]/25" />
                    <div className="absolute inset-0 bg-[#EEF3E8]/75 md:hidden" />
                </div>
            )}
            <div aria-hidden className="dots absolute -z-10 left-[-2rem] top-10 w-48 h-40 text-primary/15" />
            <div aria-hidden className="absolute -z-10 -left-24 -bottom-32 w-96 h-96 rounded-full bg-secondary/15 blur-3xl" />

            <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-24 md:pb-36 ${centered ? "text-center" : ""}`}>
                <div className={centered ? "max-w-3xl mx-auto" : "max-w-2xl"}>
                    {eyebrow && <p className={`eyebrow ${centered ? "justify-center" : ""}`}>{eyebrow}</p>}
                    <h1 className="title-mix mt-5 text-[2.2rem] sm:text-5xl md:text-6xl text-primary-dark">{title}</h1>
                    {text && <p className="mt-6 text-lg text-neutral-600 leading-relaxed max-w-xl">{text}</p>}
                    {children && <div className={`mt-8 ${centered ? "flex justify-center" : ""}`}>{children}</div>}
                </div>
            </div>
            <Wave className="text-ivory" />
        </header>
    );
}
