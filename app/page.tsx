import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BellRing, Dna, HeartPulse, Mountain, MessageCircle, PlayCircle, Scale, Youtube } from "lucide-react";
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

const WHAT_WE_DO = [
  {
    Icon: Dna,
    title: "Selección genética",
    text: "Pesamos y evaluamos a cada reproductor uno por uno. Solo los de mejor conversión, precocidad y prolificidad pasan a la siguiente generación.",
    href: "/blog/seleccion-y-empadre-como-mejorar-la-genetica-de-tu-granja",
  },
  {
    Icon: Mountain,
    title: "Crianza en altura",
    text: "Criamos a 4,100 m en Layo, Canas. Donde el frío es extremo, solo llegan a reproducción los animales más fuertes y adaptados.",
    href: "/nosotros",
  },
  {
    Icon: HeartPulse,
    title: "Cuyes sanos y fuertes",
    text: "Control sanitario antes de cada viaje y asesoría por WhatsApp para que tus reproductores se adapten bien a tu granja.",
    href: "/envios",
  },
];

function SectionHead({ eyebrow, title, href, linkLabel }: { eyebrow: string; title: React.ReactNode; href: string; linkLabel: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="title-mix mt-3 text-4xl md:text-5xl text-primary-dark">{title}</h2>
      </div>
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

      {/* What we do */}
      <section className="relative bg-white pt-10 pb-20 md:pb-28">
        <div aria-hidden className="dots absolute left-[3%] bottom-16 w-40 h-32 text-secondary/35 hidden md:block" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <p className="eyebrow justify-center">Qué hacemos</p>
            <h2 className="title-mix mt-4 text-4xl md:text-[3.4rem] text-primary-dark">
              Criamos genética <strong>que rinde</strong>
            </h2>
            <p className="mt-5 text-neutral-600 leading-relaxed">
              Somos productores como tú. Todo lo que vendemos sale de nuestros propios galpones, criado y seleccionado por nosotros.
            </p>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {WHAT_WE_DO.map(({ Icon, title, text, href }, i) => (
              <article
                key={title}
                className={`group relative rounded-3xl p-8 lg:p-10 text-center border transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10 ${i === 1 ? "bg-primary-dark text-white border-primary-dark" : "bg-white border-neutral-200"}`}
              >
                <span className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center ring-1 ring-secondary/40 ${i === 1 ? "text-secondary bg-white/5" : "text-secondary-dark bg-secondary-light/60"}`}>
                  <Icon className="w-9 h-9" strokeWidth={1.4} />
                </span>
                <h3 className={`mt-6 font-display text-2xl font-semibold uppercase tracking-wide ${i === 1 ? "text-white" : "text-primary-dark"}`}>{title}</h3>
                <p className={`mt-3 leading-relaxed ${i === 1 ? "text-white/70" : "text-neutral-600"}`}>{text}</p>
                <Link href={href} className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all ${i === 1 ? "text-secondary" : "text-secondary-dark"}`}>
                  Leer más <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/nosotros" className="btn-primary px-8 py-3.5">
              Conoce la granja <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Explore */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-20 md:pt-24">
        <SectionHead eyebrow="Explora" title={<>Todo <strong>Saosini</strong></>} href="/catalogo" linkLabel="Ver reproductores" />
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
      <section className="relative isolate overflow-hidden mt-20 md:mt-24 text-white">
        <Image src="/images/home/crianza-tecnica-cuyes-jaulas.webp" alt="" fill sizes="100vw" className="object-cover -z-20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-dark via-primary-dark/90 to-primary-dark/70" />
        <div aria-hidden className="dots absolute right-[3%] top-8 w-40 h-28 text-white/15 hidden md:block" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid lg:grid-cols-[1.1fr_0.8fr_1.3fr] gap-8 lg:gap-10 items-center">
          <div>
            <p className="eyebrow text-secondary">De nuestra granja</p>
            <h2 className="title-mix mt-4 text-4xl md:text-5xl text-white">De nuestros galpones <strong>a tu granja</strong></h2>
            <p className="mt-4 text-white/65 leading-relaxed">
              Criamos, pesamos y seleccionamos cada reproductor en Layo, Canas. Sin intermediarios: lo que ves es lo que criamos.
            </p>
            <Link href="/nosotros" className="mt-7 btn-secondary">
              Conoce la granja <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <dl className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 space-y-6">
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
                  <dd className="text-2xl font-display font-bold text-white">{value}</dd>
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
        <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-20 md:pt-24">
          <SectionHead eyebrow="Disponibles ahora" title={<>Machos <strong>elite</strong></>} href="/catalogo" linkLabel="Ver catálogo" />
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
                    className="w-9 h-9 rounded-full bg-primary-dark text-secondary flex items-center justify-center hover:bg-primary transition-colors"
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
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="relative overflow-hidden rounded-[2rem] bg-secondary-light p-6 sm:p-10 lg:p-12 grid lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-12 items-center">
          <div aria-hidden className="dots absolute -right-4 -top-4 w-48 h-36 text-secondary-dark/25" />
          <div className="relative">
            <span className="w-14 h-14 rounded-full bg-white text-secondary-dark flex items-center justify-center shadow-lg shadow-secondary-dark/10">
              <BellRing className="w-7 h-7" strokeWidth={1.6} />
            </span>
            <h2 className="title-mix mt-6 text-4xl md:text-5xl text-primary-dark">Te avisamos de los <strong>nuevos machos elite</strong></h2>
            <p className="mt-4 text-neutral-700">Déjanos tu WhatsApp y te escribimos cuando salga la próxima selección.</p>
            <Image
              src="/images/fresh/cuy-recorte-2.webp"
              alt="Cuy de la Granja Saosini (foto real)"
              width={1400}
              height={736}
              sizes="288px"
              className="hidden lg:block mt-6 w-72 h-auto drop-shadow-[0_14px_14px_rgba(4,23,12,0.25)]"
            />
          </div>
          <div className="relative rounded-3xl bg-white p-6 sm:p-8 shadow-xl shadow-secondary-dark/10 [&_button]:rounded-full">
            <LeadForm source="home" defaultInterest="machos-elite" showInterest={false} />
          </div>
        </div>
      </section>
    </div>
  );
}
