/**
 * Single source of truth for brand, contact and social data. Everything that
 * prints a phone, a social link, an address or the site URL reads from here,
 * so a change is made once. Verified against the live accounts on 2026-12-01.
 */

/**
 * Canonical public URL of the store. Production serves www.saosinicuyes.com
 * (the bare domain redirects to it), so canonical links, the sitemap and
 * share links must all use this host.
 */
export const SITE_URL = "https://www.saosinicuyes.com";

/** Farm WhatsApp number (Peru, with country code), used for wa.me links. */
export const WHATSAPP_NUMBER = "51926069493";

export const BRAND = {
    name: "Granja Saosini",
    shortName: "Saosini",
    tagline: "Genética de cuyes criada a 4,100 m.s.n.m.",
    description:
        "Granja Saosini cría y vende cuyes reproductores de genética seleccionada en Cusco, Perú: machos elite listos para empadre y lotes comerciales de hembras y machos, con envíos al sur del Perú y Lima.",
    foundingYear: 2020,
    logo: "/images/logo-saosini.svg",
    icon: "/images/brand/icon-512.png",
} as const;

export const CONTACT = {
    whatsapp: WHATSAPP_NUMBER,
    whatsappDisplay: "926 069 493",
    phone: "+51900983956",
    phoneDisplay: "900 983 956",
    shipping: "Envíos a todo el sur del Perú y Lima",
} as const;

export const SOCIAL = {
    youtube: { url: "https://www.youtube.com/@Saosini", handle: "@Saosini", channelId: "UCHQejmSN_tRKVLWpE_E--GQ" },
    facebook: { url: "https://www.facebook.com/saosini", handle: "Saosini" },
    tiktok: { url: "https://www.tiktok.com/@saosinicuy", handle: "@saosinicuy" },
    googleMaps: {
        url: "https://www.google.com/maps/place/Granja+Saosini/@-14.5211207,-71.1102322,17z",
    },
} as const;

export type Location = {
    id: string;
    name: string;
    role: string;
    locality: string;
    region: string;
    address: string;
    altitude: string;
    lat: number;
    lng: number;
    mapsUrl: string;
};

export const LOCATIONS: Location[] = [
    {
        id: "layo",
        name: "Granja Saosini – Sede Layo",
        role: "Sede principal y granja de producción",
        locality: "Layo",
        region: "Canas, Cusco",
        address: "Layo, provincia de Canas, Cusco",
        altitude: "4,100 m.s.n.m.",
        lat: -14.5211207,
        lng: -71.1102322,
        mapsUrl: "https://www.google.com/maps/place/Granja+Saosini/@-14.5211207,-71.1102322,17z",
    },
    {
        id: "cusco",
        name: "Granja Saosini – Sede Cusco",
        role: "Punto de venta y entrega en la ciudad",
        locality: "San Sebastián",
        region: "Cusco",
        address: "Altura del 3er paradero de San Sebastián, Cusco",
        altitude: "3,400 m.s.n.m.",
        // Approximate: San Sebastián district centre. Replace with the exact
        // pin once the Cusco branch has its own Google Maps listing.
        lat: -13.5308,
        lng: -71.9353,
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=3er+paradero+San+Sebastian+Cusco",
    },
];

export const waLink = (text?: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/**
 * Where customers send Yape/Plin payments for courses and tools.
 * TODO(owner): confirm the number and the account holder's name exactly as
 * Yape shows it, so buyers can check they are paying the right person.
 */
export const PAYMENT_INFO = {
    yape: { number: "926 069 493", holder: null as string | null },
    plin: { number: "926 069 493", holder: null as string | null },
} as const;
