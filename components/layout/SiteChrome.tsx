"use client";

import { usePathname } from "next/navigation";

/**
 * Renders the public site's chrome (navbar, footer, floating buttons) except
 * on the private sales page (/v/...), which must not link back into the
 * public catalog or show the generic WhatsApp button over its order bar.
 */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    if (pathname?.startsWith("/v/")) return null;
    return <>{children}</>;
}
