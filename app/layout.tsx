import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Serif display face for headings, clean sans for body text.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  axes: ["opsz"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Granja Saosini | Cuyes reproductores de genética en Cusco",
    template: "%s | Granja Saosini",
  },
  description: BRAND.description,
  applicationName: BRAND.name,
  keywords: ["cuyes reproductores", "venta de cuyes", "cuyes mejorados", "machos reproductores", "granja de cuyes Cusco", "genética de cuyes", "crianza de cuyes", "Granja Saosini"],
  authors: [{ name: BRAND.name, url: SITE_URL }],
  openGraph: {
    title: "Granja Saosini | Cuyes reproductores de genética en Cusco",
    description: BRAND.description,
    url: "/",
    siteName: BRAND.name,
    locale: "es_PE",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Granja Saosini | Cuyes reproductores de genética en Cusco",
    description: BRAND.description,
    images: [DEFAULT_OG_IMAGE.url],
  },
  formatDetection: { telephone: true },
};

import { AuthProvider } from "@/components/providers/AuthProvider";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import SiteChrome from "@/components/layout/SiteChrome";
import { BRAND, SITE_URL } from '@/lib/site';
import { DEFAULT_OG_IMAGE, organizationJsonLd, websiteJsonLd } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${fraunces.variable} ${manrope.variable} antialiased min-h-screen flex flex-col`}>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <AuthProvider>
          <SiteChrome>
            <Navbar />
          </SiteChrome>
          <main className="flex-grow">
            {children}
          </main>
          <SiteChrome>
            <Footer />
            <WhatsAppButton />
          </SiteChrome>
        </AuthProvider>
      </body>
    </html>
  );
}
