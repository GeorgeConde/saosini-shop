import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { getPublishedPosts } from "@/lib/actions/blog";
import BlogCard from "@/components/blog/BlogCard";
import DynamicGallery from "@/components/home/DynamicGallery";
import Hero from "@/components/home/Hero";
import { waLink } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { VIDEOS, formatViews } from "@/lib/videos";
import { WHY_US } from "@/lib/sales-trust";
import LiteYouTube from "@/components/video/LiteYouTube";

export const metadata = pageMetadata({
  title: "Granja Saosini | Cuyes reproductores de genética en Cusco",
  absoluteTitle: true,
  description: "Granja Saosini cría cuyes reproductores de genética seleccionada a 4,100 m en Cusco. Machos elite listos para empadre y lotes de hembras. Envíos al sur del Perú y Lima.",
  path: "/",
});

const LINES = [
  {
    name: "Machos Elite",
    tagline: "Para mejorar la genética de tu plantel",
    image: "/images/home/granja-cuyes-reproductores-cusco.webp",
    alt: "Machos elite reproductores de la Granja Saosini",
    points: ["De 1,200 a 1,500 g, listos para empadre", "El mejor de su camada, elegido uno por uno", "Foto real, peso y código de jaula de cada macho"],
  },
  {
    name: "Lotes Comerciales",
    tagline: "Para iniciar o renovar tu granja",
    image: "/images/home/crianza-tecnica-cuyes-jaulas.webp",
    alt: "Lotes comerciales de hembras y machos jóvenes",
    points: ["Hembras de 400 a 500 g y machos jóvenes", "Precio por unidad", "Video del corral de cada semana para elegir"],
  },
];

function SectionHeader({ eyebrow, title, text, align = "left" }: { eyebrow: string; title: string; text?: string; align?: "left" | "center" }) {
  return (
    <div className={align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-3xl md:text-[2.75rem] leading-tight text-neutral-900">{title}</h2>
      {text && <p className="mt-4 text-lg text-neutral-600 leading-relaxed">{text}</p>}
    </div>
  );
}

export default async function Home() {
  const { posts: latestPosts = [] } = await getPublishedPosts(3);
  const topVideos = [...VIDEOS].sort((a, b) => b.viewsSnapshot - a.viewsSnapshot).slice(0, 3);

  return (
    <div className="flex flex-col">
      <Hero />

      {/* Genetic lines */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <SectionHeader eyebrow="Nuestra genética" title="Dos líneas de reproductores" text="Cada animal que vendemos nació y creció en nuestros galpones de Layo." />
            <Link href="/catalogo" className="inline-flex items-center gap-2 font-semibold text-primary hover:text-secondary-dark transition-colors">
              Ver el catálogo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {LINES.map((line) => (
              <article key={line.name} className="group bg-white border border-neutral-200 rounded-2xl overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={line.image} alt={line.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="p-7 md:p-9">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-dark">{line.tagline}</p>
                  <h3 className="mt-2 text-3xl text-neutral-900">{line.name}</h3>
                  <ul className="mt-6 space-y-3">
                    {line.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-neutral-700">
                        <Check className="w-5 h-5 mt-0.5 shrink-0 text-secondary" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link href="/catalogo" className="mt-8 btn-primary">
                    Ver disponibilidad <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Saosini */}
      <section className="py-20 md:py-28 bg-white border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden order-last lg:order-first">
            <Image src="/images/home/crianza-tecnica-cuyes-jaulas.webp" alt="Crianza técnica de cuyes en la Granja Saosini" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-primary-dark/90 to-transparent p-8 pt-24">
              <p className="font-display text-2xl text-white leading-snug">“Si rinde a 4,100 metros, rinde en tu granja.”</p>
            </div>
          </div>
          <div>
            <SectionHeader
              eyebrow="Por qué Saosini"
              title="Selección rigurosa, no intermediarios"
              text="Criamos, pesamos y elegimos cada reproductor nosotros mismos. Solo pasa al catálogo lo que nosotros usaríamos en nuestra propia granja."
            />
            <dl className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-8">
              {WHY_US.map((item, i) => (
                <div key={item.title} className="border-t border-neutral-200 pt-5">
                  <dt className="flex items-baseline gap-3">
                    <span className="font-display text-sm text-secondary-dark">0{i + 1}</span>
                    <span className="font-semibold text-neutral-900">{item.title}</span>
                  </dt>
                  <dd className="mt-2 text-sm text-neutral-600 leading-relaxed">{item.text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Link href="/nosotros" className="btn-primary">Nuestra historia</Link>
              <Link href="/contacto" className="btn-outline text-primary border-primary/30 hover:border-primary">
                Agendar una visita
              </Link>
            </div>
          </div>
        </div>
      </section>

      <DynamicGallery />

      {/* Videos */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <SectionHeader eyebrow="Canal de YouTube" title="Aprende con nuestros videos" text="Más de 640 mil reproducciones enseñando crianza de cuyes en altura." />
            <Link href="/videos" className="inline-flex items-center gap-2 font-semibold text-primary hover:text-secondary-dark transition-colors">
              Ver todos los videos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {topVideos.map((v) => (
              <div key={v.id}>
                <LiteYouTube id={v.id} title={v.title} />
                <h3 className="mt-4 text-lg leading-snug text-neutral-900">{v.title}</h3>
                <p className="mt-1 text-sm text-neutral-500">{formatViews(v.viewsSnapshot)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      {latestPosts.length > 0 && (
        <section className="py-20 md:py-28 bg-white border-t border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
              <SectionHeader eyebrow="Guía del productor" title="Conocimiento para tu granja" text="Artículos técnicos y prácticos sobre alimentación, reproducción y sanidad." />
              <Link href="/blog" className="inline-flex items-center gap-2 font-semibold text-primary hover:text-secondary-dark transition-colors">
                Ver todos los artículos <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestPosts.map((post: any) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Closing call to action */}
      <section className="relative isolate overflow-hidden bg-primary-dark text-white py-20 md:py-24">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-secondary/60 to-transparent" />
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="eyebrow text-secondary justify-center">Te asesoramos</p>
          <h2 className="mt-5 text-3xl md:text-5xl leading-tight text-white">¿Qué reproductores necesita tu granja?</h2>
          <p className="mt-5 text-lg text-white/70">
            Cuéntanos tu altura, tu número de madres y tu meta. Te recomendamos los ejemplares adecuados.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={waLink("Hola Granja Saosini, quisiera asesoría sobre reproductores.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-primary-dark hover:text-white px-7 py-3.5"
            >
              <MessageCircle className="w-5 h-5" /> Escríbenos por WhatsApp
            </a>
            <Link href="/catalogo" className="btn-outline text-white/90 border-white/30 hover:border-white px-7 py-3.5">
              Ver reproductores
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
