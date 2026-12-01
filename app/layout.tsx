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
    default: "Granja Saosini - Especialistas en Crianza de Cuyes",
    template: "%s | Granja Saosini"
  },
  description: "Granja Saosini: venta de cuyes reproductores de alta calidad genética. Machos elite listos para empadre y lotes comerciales de hembras y machos. Envíos a todo el Perú.",
  keywords: ["cuyes reproductores", "granja de cuyes", "machos reproductores", "hembras reproductoras", "cuyes peru", "genética de cuyes", "granja saosini", "crianza de cuyes"],
  openGraph: {
    title: "Granja Saosini - Especialistas en Crianza de Cuyes",
    description: "Venta de cuyes reproductores de genética seleccionada para la crianza técnica.",
    url: SITE_URL,
    siteName: "Granja Saosini",
    locale: "es_PE",
    type: "website",
  },
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },

  twitter: {
    card: "summary_large_image",
    title: "Granja Saosini",
    description: "Cuyes reproductores de genética seleccionada.",
  },
};

import { AuthProvider } from "@/components/providers/AuthProvider";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import SocialSidebar from "@/components/layout/SocialSidebar";
import SiteChrome from "@/components/layout/SiteChrome";
import { SITE_URL } from '@/lib/site';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${outfit.variable} ${plusJakarta.variable} antialiased min-h-screen flex flex-col`}>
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
