/**
 * Soft wave edge for the bottom of a photo section. Its fill is the color
 * of the section that follows: pass a text-* class (it uses currentColor).
 */
export default function Wave({ className = "text-white" }: { className?: string }) {
    return (
        <svg
            aria-hidden
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className={`absolute inset-x-0 -bottom-px w-full h-12 sm:h-16 md:h-24 pointer-events-none ${className}`}
        >
            <path
                fill="currentColor"
                d="M0 64c120 28 240 44 380 38 170-8 270-58 430-62 150-4 270 40 400 46 90 4 160-8 230-22V120H0Z"
            />
            <path
                fill="currentColor"
                opacity=".45"
                d="M0 40c150 30 300 52 460 40 160-12 250-56 410-56 170 0 290 52 420 56 60 2 110-6 150-14v54c-90 22-200 30-300 22-140-12-250-54-400-50-160 4-260 54-430 62C190 110 100 90 0 64Z"
            />
        </svg>
    );
}
