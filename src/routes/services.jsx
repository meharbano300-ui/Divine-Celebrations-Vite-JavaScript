import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Flower2, Wind, Lightbulb, Armchair, Sparkles, ArrowUpRight, Check, Leaf, Palette, Scissors, Zap, Gem } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { FloralOrn } from "@/components/site/FloralOrn";
import { useRevealOnScroll } from "@/components/site/useReveal";
import { ArtisanFrame } from "@/components/site/ArtisanFrame";
import svcFloral from "@/assets/service-floral.jpg";
import svcDrapery from "@/assets/service-drapery.jpg";
import svcLighting from "@/assets/service-lighting.jpg";
import svcRentals from "@/assets/service-rentals.jpg";
import lux1 from "@/assets/lux-1.jpg";
import lux3 from "@/assets/lux-3.jpg";
import showcase from "@/assets/showcase.jpg";
const BALLOON_IMG_URL = "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1600&q=85";

// Balloons custom icon (Lucide has no direct "Balloons") — use Sparkles as elegant proxy
const BalloonsIcon = Sparkles;
export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [{
      title: "Services — Floral, Balloons, Drapery, Lighting & Rentals · Divine"
    }, {
      name: "description",
      content: "Couture event services from Divine: floral design, balloons design, event drapery, lighting design and luxury rentals — Atlanta &amp; Southeast."
    }, {
      property: "og:title",
      content: "Services — Divine"
    }, {
      property: "og:description",
      content: "Floral design, balloons, drapery, lighting and rentals — every discipline composed under one couture roof."
    }]
  }),
  component: ServicesPage
});
const SERVICES = [{
  id: "floral",
  name: "Floral Design",
  icon: Flower2,
  image: svcFloral,
  eyebrow: "N° 01 — Divine's Heart",
  tagline: "Gardens, unbound.",
  blurb: "Whether you decide to use silk or fresh florals, our design studio can customize any arrangement to compliment your style and color scheme.",
  details: ["Cascading ceremony arches and floral chandeliers", "Sculptural centrepieces and low garden runners", "Hand tied bridal bouquets and boutonnières", "Full room installations, ceiling to floor"],
  mark: {
    icon: Leaf,
    label: "Silk & Fresh Florals"
  },
  gallery: "View Floral Gallery"
}, {
  id: "balloons",
  name: "Balloon Design",
  icon: BalloonsIcon,
  image: BALLOON_IMG_URL,
  eyebrow: "N° 02 — Softly Sculpted",
  tagline: "Make your celebration pop.",
  blurb: "Balloons are a fun and affordable way to fill a room and incorporate any color scheme or theme. We specialize in organic balloon arches, balloon walls, balloon columns, balloon backdrops and centerpieces. With our balloon designs we can make your celebration pop!!!",
  details: ["Organic ceremony arches and photo walls", "Chrome, matte and pearl finish palettes", "Ceiling clouds, chandeliers and floating gardens", "Milestone number and monogram sculptures"],
  mark: {
    icon: Palette,
    label: "Any Color, Any Theme"
  },
  gallery: "View Balloon Gallery"
}, {
  id: "drapery",
  name: "Event Drapery",
  icon: Wind,
  image: svcDrapery,
  eyebrow: "N° 03 — Soft Architecture",
  tagline: "Silk ceilings, sweeping walls.",
  blurb: "Our experienced team of professionals can transform any event space with pipe and drape that will set the tone for your one of a kind celebration. We offer many fabrics to choose from.",
  details: ["Perimeter Room Wrap", "Chuppah", "Canopy (round or square)", "Fabric backdrops", "Entryway and Exits", "Stage Sets", "Ceremony Drape"],
  mark: {
    icon: Scissors,
    label: "Custom Fabrics"
  },
  gallery: "View Drapery Gallery"
}, {
  id: "lighting",
  name: "Lighting",
  icon: Lightbulb,
  image: svcLighting,
  eyebrow: "N° 04 — Light As Experience",
  tagline: "Create your unique mood.",
  blurb: "Specialty lighting is used to add another dimension to your event. Create your unique mood with our custom lighting techniques. You can choose from color washing, spotlighting focal points such as adding shimmer and glimmer to your cake or tablescapes, or accenting your stage. If you desire a dramatic effect add cold sparklers to wow your guests.",
  details: ["Cascade and crystal chandeliers", "Warm uplighting and pin spot centrepieces", "Custom monogram &amp; pattern gobos", "Dance floor cinema and DMX cues"],
  mark: {
    icon: Zap,
    label: "Cold Sparklers Available"
  },
  gallery: "View Lighting Gallery"
}, {
  id: "rentals",
  name: "Rentals",
  icon: Armchair,
  image: svcRentals,
  eyebrow: "N° 05 — The Boutique",
  tagline: "Transform your celebration.",
  blurb: "Do you want to transform your celebration? Incorporating unique event rentals in your set up will make your celebration stand out from the rest. Our design team can assist you in choosing the perfect look. Click here to view our rentals and availability.",
  details: ["Chiavari, Louis and throne seating in gold, ivory, noir", "China, chargers, crystal and cut glassware", "Velvet linens, silk runners, hand embroidered napkins", "Bars, arches, plinths, candelabra and neon signage"],
  mark: {
    icon: Gem,
    label: "Curated Selection"
  },
  gallery: "View Rental Gallery"
}];
const HERO_IMAGES = [showcase, svcFloral, svcDrapery, svcLighting, svcRentals, lux1, lux3];
const HERO_PHRASES = [{
  a: "Services Composed",
  b: "Like Couture."
}, {
  a: "Five Disciplines,",
  b: "One Studio."
}, {
  a: "Built By Hand,",
  b: "Set With Care."
}, {
  a: "From First Stem,",
  b: "To Last Sconce."
}];
function ServicesPage() {
  useRevealOnScroll();
  const [imgIdx, setImgIdx] = useState(0);
  const [phraseIdx, setPhraseIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setImgIdx(i => (i + 1) % HERO_IMAGES.length), 4200);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const t = setInterval(() => setPhraseIdx(i => (i + 1) % HERO_PHRASES.length), 4200);
    return () => clearInterval(t);
  }, []);
  const phrase = HERO_PHRASES[phraseIdx];
  return <div className="min-h-screen bg-white text-[#0a0a0a] overflow-x-clip">
      <SiteHeader />

      {/* HERO — full-screen slider */}
      <section className="relative min-h-screen w-full overflow-hidden bg-black text-white">
        {HERO_IMAGES.map((src, i) => <img key={i} src={src} alt="" aria-hidden className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-out ${i === imgIdx ? "opacity-100 animate-hero-zoom" : "opacity-0"}`} />)}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/70" />
        <div className="absolute inset-6 border border-[#e6c785]/40 pointer-events-none" />
        <div className="absolute inset-10 border border-[#e6c785]/15 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 min-h-screen flex flex-col justify-center pt-32 pb-16">
          <div className="flex items-center gap-3 text-[#f0d78a] text-[11px] tracking-[0.5em] uppercase mb-6 font-semibold">
            <FloralOrn side="left" dark /> Divine
          </div>
          <h1 className="font-display leading-[0.98] text-[clamp(2.5rem,5.8vw,5.6rem)] max-w-4xl min-h-[9rem] lg:min-h-[13rem]">
            <span key={`a-${phraseIdx}`} className="hero-text-lr">
              {phrase.a}
            </span>
            <span key={`b-${phraseIdx}`} className="hero-text-lr italic font-bold" style={{
            color: "#f5deb3",
            textShadow: "0 2px 0 #4a3208, 0 4px 30px rgba(0,0,0,0.9), 0 0 60px rgba(230,199,133,0.5)",
            animationDelay: "0.35s"
          }}>
              {phrase.b}
            </span>
          </h1>
          <p className="mt-8 max-w-2xl font-serif text-lg lg:text-xl text-[#f5eede] leading-relaxed">
            Five disciplines. One Divine. From the first cut stem to the last dimmed sconce, every element of your celebration is built under a single hand.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {SERVICES.map(s => <a key={s.id} href={`#${s.id}`} className="group inline-flex items-center gap-2 border border-[#e6c785]/60 hover:border-[#e6c785] hover:bg-[#e6c785]/10 px-4 py-2 text-[10px] tracking-[0.3em] uppercase font-semibold text-[#f5eede]">
                <s.icon size={13} className="text-[#e6c785]" /> {s.name}
              </a>)}
          </div>
        </div>
      </section>

      {/* SERVICES — alternating rich rows */}
      <section className="relative py-20 px-6 lg:px-16 max-w-7xl mx-auto space-y-24">
        {SERVICES.map((s, i) => {
        const reverse = i % 2 === 1;
        return <article key={s.id} id={s.id} className="relative scroll-mt-28 grid lg:grid-cols-12 gap-10 items-center">

              <div className={`reveal ${reverse ? "from-right lg:order-2" : "from-left"} lg:col-span-7 relative min-h-[520px] group`}>
                <ArtisanFrame variant="soft" side={reverse ? "right" : "left"} className="h-full min-h-[520px]">
                  <img src={s.image} alt={s.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-110 animate-ken" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/25" />
                  <div className="absolute top-10 right-12 px-3 py-2 bg-black/60 backdrop-blur-sm border border-[#e6c785]/50 text-[#e6c785] text-[10px] tracking-[0.4em] uppercase font-semibold flex items-center gap-2 float-gentle">
                    <s.icon size={12} /> N° 0{i + 1}
                  </div>
                  <div className="absolute top-10 left-12 w-14 h-14 rounded-full border border-[#e6c785]/50 bg-black/40 backdrop-blur-sm flex items-center justify-center animate-pulse-ring">
                    <s.icon size={22} className="text-[#e6c785]" strokeWidth={1.4} />
                  </div>
                  <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[80%] text-center text-white">
                    <div className="text-[10px] tracking-[0.5em] uppercase text-[#e6c785] font-semibold">{s.eyebrow}</div>
                    <div className="font-display text-3xl lg:text-4xl mt-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">{s.tagline}</div>
                  </div>
                </ArtisanFrame>
              </div>

              <div className={`reveal ${reverse ? "from-left lg:order-1" : "from-right"} lg:col-span-5 flex flex-col lg:min-h-[520px]`}>
                <div className="flex items-center gap-3 text-[#4a3208] text-[11px] tracking-[0.5em] uppercase mb-4 font-bold">
                  <FloralOrn side="left" /> {s.eyebrow}
                </div>
                <h2 className="font-display text-4xl lg:text-5xl leading-tight text-[#050505]">
                  <s.icon className="inline-block mr-3 text-[#6b4a0e]" size={34} strokeWidth={1.5} />
                  {s.name}
                </h2>
                <p className="mt-6 font-serif text-lg text-[#1a1410] leading-relaxed italic">{s.tagline}</p>
                <p className="mt-4 font-serif text-lg text-[#1a1410] leading-relaxed">{s.blurb}</p>

                <ul className="mt-8 space-y-4 flex-1">
                  {s.details.map(d => <li key={d} className="flex items-start gap-3">
                      <span className="mt-1 shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-[#f7f0dd] to-[#d4b56a] ring-1 ring-[#8a6416]/40 flex items-center justify-center">
                        <Check size={12} className="text-[#4a3208]" strokeWidth={2.5} />
                      </span>
                      <span className="font-serif text-[#050505]" dangerouslySetInnerHTML={{
                  __html: d
                }} />
                    </li>)}
                </ul>

                <div className="mt-8 flex items-center gap-4 flex-nowrap">
                  {s.id !== "rentals" && <>
                      <span className="inline-flex items-center gap-2 text-[12px] tracking-[0.3em] uppercase font-bold text-[#4a3208] whitespace-nowrap">
                        <s.icon size={16} className="text-[#6b4a0e]" strokeWidth={1.8} />
                        {s.id === "floral" ? "Floral" : s.id === "balloons" ? "Balloon" : s.id === "drapery" ? "Drapery" : s.name}
                      </span>
                      <span className="h-6 w-px bg-[#8a6416]/40 shrink-0" />
                    </>}
                  {s.id === "rentals" ? <Link to="/rentals" className="group inline-flex items-center gap-2 border border-[#4a3208] text-[#4a3208] hover:bg-[#4a3208] hover:text-[#e6c785] px-5 py-2.5 tracking-[0.3em] text-[11px] uppercase font-bold transition-colors whitespace-nowrap">
                      {s.gallery} <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link> : <Link to="/services/$service" params={{
                service: s.id
              }} className="group inline-flex items-center gap-2 border border-[#4a3208] text-[#4a3208] hover:bg-[#4a3208] hover:text-[#e6c785] px-5 py-2.5 tracking-[0.3em] text-[11px] uppercase font-bold transition-colors whitespace-nowrap">
                      {s.gallery} <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>}

                </div>
              </div>
            </article>;
      })}
      </section>

      {/* WHY DIVIN strip */}
      <section className="relative bg-black text-white py-20 overflow-hidden">
        <img src={lux1} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/85" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-16">
          <div className="reveal max-w-3xl">
            <div className="flex items-center gap-3 text-[#e6c785] text-[11px] tracking-[0.5em] uppercase mb-5 font-semibold">
              <FloralOrn side="left" dark /> Crafted Under One Roof
            </div>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight">
              Every service composed <span className="italic text-gold-bright">by Divine</span>.
            </h2>
            <p className="mt-6 font-serif text-lg text-[#f5eede] leading-relaxed">
              Floral, balloons, drapery, lighting and rentals — all designed, sourced and installed by our in-house team. No hand-offs, no mismatched vision, no third-party delays.
            </p>
          </div>
          <div className="mt-12 grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[{
            icon: Flower2,
            t: "Floral Studio",
            d: "Silk & fresh arrangements cut to your palette."
          }, {
            icon: Sparkles,
            t: "Balloon Atelier",
            d: "Organic shapes, custom colors, statement installs."
          }, {
            icon: Wind,
            t: "Drapery Shop",
            d: "Pipe, fabric and canopy builds in-house."
          }, {
            icon: Lightbulb,
            t: "Lighting Lab",
            d: "Uplights, gobos, cold sparklers and control."
          }, {
            icon: Armchair,
            t: "Rental Boutique",
            d: "Curated seating, china, linens and statement pieces."
          }].map(c => <div key={c.t} className="reveal gold-frame relative p-5 bg-[#0d0906]">
                <c.icon className="text-[#e6c785]" size={24} strokeWidth={1.5} />
                <div className="mt-3 font-display text-lg">{c.t}</div>
                <div className="mt-2 font-serif text-sm text-[#f5eede] leading-relaxed">{c.d}</div>
              </div>)}
          </div>

          <div className="reveal mt-14 flex flex-wrap items-center gap-5">
            <Link to="/rentals" className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#4a3208] via-[#8a6416] to-[#d4b56a] text-black px-8 py-4 tracking-[0.3em] text-xs uppercase font-bold shine-on-hover">
              Browse The Rental Boutique
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-3 border border-[#e6c785] text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition-colors px-8 py-4 tracking-[0.3em] text-xs uppercase font-semibold">
              Reserve A Consultation
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>;
}