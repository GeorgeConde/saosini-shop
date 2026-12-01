import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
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
import SocialSidebar from "@/components/layout/SocialSidebar";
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
      <body className={`${outfit.variable} ${plusJakarta.variable} antialiased min-h-screen flex flex-col`}>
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
            <SocialSidebar />
          </SiteChrome>
        </AuthProvider>
      </body>
    </html>
  );
}
