import Image from "next/image";

/**
 * Standard header for inner pages: eyebrow, serif title and intro on deep
 * green, with an optional farm photo behind. Keeps every page consistent.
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
        <header className="relative isolate overflow-hidden bg-primary-dark text-white">
            {image && (
                <>
                    <Image src={image} alt="" fill priority sizes="100vw" className="object-cover -z-20 opacity-35" />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-dark via-primary-dark/90 to-primary-dark/50" />
                </>
            )}
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />
            <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 ${centered ? "text-center" : ""}`}>
                <div className={centered ? "max-w-3xl mx-auto" : "max-w-3xl"}>
                    {eyebrow && <p className={`eyebrow text-secondary ${centered ? "justify-center" : ""}`}>{eyebrow}</p>}
                    <h1 className="mt-5 text-4xl md:text-[3.5rem] leading-[1.08] text-white">{title}</h1>
                    {text && <p className="mt-5 text-lg text-white/70 leading-relaxed">{text}</p>}
                    {children && <div className={`mt-8 ${centered ? "flex justify-center" : ""}`}>{children}</div>}
                </div>
            </div>
        </header>
    );
}
