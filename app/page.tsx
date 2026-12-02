import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BellRing, Mountain, MessageCircle, PlayCircle, Scale, Youtube } from "lucide-react";
import { getPublishedPosts } from "@/lib/actions/blog";
import Hero from "@/components/home/Hero";
import LeadForm from "@/components/leads/LeadForm";
import LiteYouTube from "@/components/video/LiteYouTube";
import { getSalesCatalog, type EliteMale } from "@/lib/sales";
import { waLink } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { VIDEOS } from "@/lib/videos";

export const metadata = pageMetadata({
  title: "Granja Saosini | Cuyes reproductores de genética en Cusco",
  absoluteTitle: true,
  description: "Granja Saosini cría cuyes reproductores de genética seleccionada a 4,100 m en Cusco. Machos elite listos para empadre y lotes de hembras. Envíos al sur del Perú y Lima.",
  path: "/",
});

// Elite availability changes from the farm app: refresh every few minutes.
export const revalidate = 300;

async function loadElites(): Promise<EliteMale[]> {
  try {
    const { elites } = await getSalesCatalog();
    return elites.filter((e) => !e.sold && e.images.length > 0);
  } catch {
    return [];
  }
}

function SectionHead({ title, href, linkLabel }: { title: string; href: string; linkLabel: string }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-7">
      <h2 className="text-2xl md:text-3xl text-neutral-900">{title}</h2>
      <Link href={href} className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold text-secondary-dark hover:text-primary transition-colors">
        {linkLabel} <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

export default async function Home() {
  const [elites, postsRes] = await Promise.all([loadElites(), getPublishedPosts(100)]);
  const postCount = postsRes.posts?.length ?? 0;
  const availableElites = elites.filter((e) => !e.reserved);

  const categories = [
    { title: "Machos Elite", meta: availableElites.length ? `${availableElites.length} disponibles` : "Selección individual", image: "/images/fresh/macho-elite.webp", href: "/catalogo" },
    { title: "Hembras reproductoras", meta: "400 a 500 g", image: "/images/fresh/crias-hembras.webp", href: "/catalogo" },
    { title: "Lotes comerciales", meta: "Precio por unidad", image: "/images/fresh/dos-cuyes.webp", href: "/catalogo" },
    { title: "Pesados uno por uno", meta: "Así seleccionamos", image: "/images/fresh/cuy-balanza.webp", href: "/blog/seleccion-y-empadre-como-mejorar-la-genetica-de-tu-granja" },
    { title: "Guía del productor", meta: postCount ? `${postCount} artículos` : "Artículos técnicos", image: "/images/fresh/cuy-galpon.webp", href: "/blog" },
    { title: "Videos de crianza", meta: `${VIDEOS.length} videos`, image: "/images/fresh/cuy-crema.webp", href: "/videos" },
  ];

  return (
    <div className="flex flex-col bg-ivory">
      <Hero />

      {/* Explore */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-20">
        <SectionHead title="Explora Saosini" href="/catalogo" linkLabel="Ver reproductores" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((c) => (
            <Link key={c.title} href={c.href} className="group bg-white rounded-2xl border border-neutral-200 p-3 hover:border-secondary hover:shadow-lg hover:shadow-primary/5 transition-all">
              <div className="relative aspect-square rounded-xl overflow-hidden bg-neutral-100">
                <Image src={c.image} alt={c.title} fill sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="px-1 pt-3 pb-1 flex items-end justify-between gap-2">
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-neutral-900 leading-snug">{c.title}</span>
                  <span className="block text-xs text-neutral-500 mt-0.5">{c.meta}</span>
                </span>
                <ArrowRight className="w-4 h-4 shrink-0 text-neutral-400 group-hover:text-secondary-dark transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* From our farm */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-20">
        <div className="rounded-3xl bg-primary-dark text-white p-6 sm:p-10 lg:p-12 grid lg:grid-cols-[1.1fr_0.8fr_1.3fr] gap-8 lg:gap-10 items-center">
          <div>
            <p className="eyebrow text-secondary">De nuestra granja</p>
            <h2 className="mt-4 text-3xl md:text-4xl leading-tight text-white">De nuestros galpones a tu granja</h2>
            <p className="mt-4 text-white/65 leading-relaxed">
              Criamos, pesamos y seleccionamos cada reproductor en Layo, Canas. Sin intermediarios: lo que ves es lo que criamos.
            </p>
            <Link href="/nosotros" className="mt-7 btn-secondary">
              Conoce la granja <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <dl className="rounded-2xl border border-white/10 bg-deep p-6 space-y-6">
            {[
              { Icon: Mountain, value: "4,100 m", label: "Granja en Layo, Cusco" },
              { Icon: Scale, value: "1,200–1,500 g", label: "Peso de machos elite" },
              { Icon: Youtube, value: "+640 mil", label: "Vistas en YouTube" },
            ].map(({ Icon, value, label }) => (
              <div key={label} className="flex items-center gap-4">
                <span className="shrink-0 w-11 h-11 rounded-full border border-secondary/40 text-secondary flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <span>
                  <dt className="sr-only">{label}</dt>
                  <dd className="text-xl font-display font-semibold text-white">{value}</dd>
                  <dd className="text-xs text-white/55">{label}</dd>
                </span>
              </div>
            ))}
          </dl>
          <div>
            <LiteYouTube id="ZCbpl2IVBqM" title="Recorrido por la Granja Saosini" />
            <p className="mt-3 flex items-center gap-2 text-sm text-white/60">
              <PlayCircle className="w-4 h-4 text-secondary" /> Recorrido por nuestra granja
            </p>
          </div>
        </div>
      </section>

      {/* Real animals */}
      {elites.length > 0 && (
        <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-20">
          <SectionHead title="Machos elite de esta selección" href="/catalogo" linkLabel="Ver catálogo" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {elites.slice(0, 6).map((e) => (
              <article key={e.id} className="bg-white rounded-2xl border border-neutral-200 p-3 flex flex-col">
                <div className="relative aspect-square rounded-xl overflow-hidden bg-neutral-100">
                  <Image src={e.images[0]} alt={`Macho elite jaula ${e.code}`} fill sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw" className="object-cover" />
                  <span className={`absolute top-2 left-2 text-[11px] font-semibold px-2 py-0.5 rounded-md ${e.reserved ? "bg-amber-400 text-amber-950" : "bg-secondary text-primary-dark"}`}>
                    {e.reserved ? "Reservado" : "Elite"}
                  </span>
                </div>
                <div className="px-1 pt-3 flex-1">
                  <h3 className="font-sans text-sm font-semibold text-neutral-900 tracking-normal">Jaula {e.code}</h3>
                  <p className="text-xs text-neutral-500 mt-0.5">{e.weightGrams ? `${e.weightGrams.toLocaleString("es-PE")} g` : "Listo para empadre"}</p>
                </div>
                <div className="px-1 pt-3 flex items-center justify-between">
                  <span className="text-xs font-medium text-neutral-500">Consultar precio</span>
                  <a
                    href={waLink(`Hola Granja Saosini, me interesa el macho elite de la jaula ${e.code}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Consultar por la jaula ${e.code} en WhatsApp`}
                    className="w-9 h-9 rounded-lg bg-primary-dark text-secondary flex items-center justify-center hover:bg-primary transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Alerts */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="relative overflow-hidden rounded-3xl bg-primary-dark text-white p-6 sm:p-10 grid lg:grid-cols-[1fr_1.2fr] gap-8 items-center">
          <div className="flex items-start gap-4">
            <span className="shrink-0 w-14 h-14 rounded-2xl bg-secondary/15 text-secondary flex items-center justify-center">
              <BellRing className="w-7 h-7" />
            </span>
            <div>
              <h2 className="text-2xl md:text-3xl text-white">Te avisamos de los nuevos machos elite</h2>
              <p className="mt-2 text-white/60">Déjanos tu WhatsApp y te escribimos cuando salga la próxima selección.</p>
            </div>
          </div>
          <div className="[&_input]:bg-white/5 [&_input]:border-white/15 [&_input]:text-white [&_input]:placeholder:text-white/40 [&_button]:bg-secondary [&_button]:text-primary-dark [&_button:hover]:bg-accent-light">
            <LeadForm source="home" defaultInterest="machos-elite" showInterest={false} />
          </div>
        </div>
      </section>
    </div>
  );
}
