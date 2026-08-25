import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useRef, useState, useCallback } from "react";
import { Flower2, Wind, Lightbulb, Armchair, Sparkles, ArrowUpRight, ArrowLeft, ArrowRight, Leaf, ZoomIn, ZoomOut, X, Camera, Sparkle } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { FloralOrn } from "@/components/site/FloralOrn";
import { useRevealOnScroll } from "@/components/site/useReveal";
import cutoutPeony from "@/assets/cutout-peony.png";
import { BALLOON_COLLECTIONS } from "@/lib/balloon-collections";
import lt1 from "@/assets/gallery/lighting/lighting-1.webp";
import lt2 from "@/assets/gallery/lighting/lighting-2.webp";
import lt3 from "@/assets/gallery/lighting/lighting-3.webp";
import lt4 from "@/assets/gallery/lighting/lighting-4.webp";
import lt5 from "@/assets/gallery/lighting/lighting-5.webp";
import lt6 from "@/assets/gallery/lighting/lighting-6.webp";
import lt7 from "@/assets/gallery/lighting/lighting-7.webp";
import lt8 from "@/assets/gallery/lighting/lighting-8.webp";
import lt9 from "@/assets/gallery/lighting/lighting-9.webp";
import lt10 from "@/assets/gallery/lighting/lighting-10.webp";
import lt11 from "@/assets/gallery/lighting/lighting-11.webp";
import lt12 from "@/assets/gallery/lighting/lighting-12.webp";
import lt13 from "@/assets/gallery/lighting/lighting-13.webp";
import lt14 from "@/assets/gallery/lighting/lighting-14.webp";
import lt15 from "@/assets/gallery/lighting/lighting-15.webp";
import lt16 from "@/assets/gallery/lighting/lighting-16.webp";
import fl1 from "@/assets/gallery/floral/floral-1.webp";
import fl2 from "@/assets/gallery/floral/floral-2.webp";
import fl3 from "@/assets/gallery/floral/floral-3.webp";
import fl4 from "@/assets/gallery/floral/floral-4.webp";
import fl5 from "@/assets/gallery/floral/floral-5.webp";
import fl6 from "@/assets/gallery/floral/floral-6.webp";
import fl7 from "@/assets/gallery/floral/floral-7.webp";
import fl8 from "@/assets/gallery/floral/floral-8.webp";
import fl9 from "@/assets/gallery/floral/floral-9.webp";
import fl10 from "@/assets/gallery/floral/floral-10.webp";
import fl11 from "@/assets/gallery/floral/floral-11.webp";
import fl12 from "@/assets/gallery/floral/floral-12.webp";
import fl13 from "@/assets/gallery/floral/floral-13.webp";
import fl14 from "@/assets/gallery/floral/floral-14.webp";
import fl15 from "@/assets/gallery/floral/floral-15.webp";
import fl16 from "@/assets/gallery/floral/floral-16.webp";
import fl17 from "@/assets/gallery/floral/floral-17.webp";
import fl18 from "@/assets/gallery/floral/floral-18.webp";
import fl19 from "@/assets/gallery/floral/floral-19.webp";
import fl20 from "@/assets/gallery/floral/floral-20.webp";
import fl21 from "@/assets/gallery/floral/floral-21.webp";
import fl22 from "@/assets/gallery/floral/floral-22.webp";
import fl23 from "@/assets/gallery/floral/floral-23.webp";
import fl24 from "@/assets/gallery/floral/floral-24.webp";
import dr1 from "@/assets/gallery/drapery/drapery-1.webp";
import dr2 from "@/assets/gallery/drapery/drapery-2.webp";
import dr3 from "@/assets/gallery/drapery/drapery-3.webp";
import dr4 from "@/assets/gallery/drapery/drapery-4.webp";
import dr5 from "@/assets/gallery/drapery/drapery-5.webp";
import dr6 from "@/assets/gallery/drapery/drapery-6.webp";
import dr7 from "@/assets/gallery/drapery/drapery-7.webp";
import dr8 from "@/assets/gallery/drapery/drapery-8.webp";
import dr9 from "@/assets/gallery/drapery/drapery-9.webp";
import dr10 from "@/assets/gallery/drapery/drapery-10.webp";
import dr11 from "@/assets/gallery/drapery/drapery-11.webp";
import dr12 from "@/assets/gallery/drapery/drapery-12.webp";
const LIGHTING_PLATES = [{
  src: lt1,
  caption: "Chandelier centrepiece"
}, {
  src: lt2,
  caption: "Amber wash over the floor"
}, {
  src: lt3,
  caption: "Sparkler send-off"
}, {
  src: lt4,
  caption: "Golden bokeh evening"
}, {
  src: lt5,
  caption: "Strung bistro constellation"
}, {
  src: lt6,
  caption: "Candlelight tablescape"
}, {
  src: lt7,
  caption: "Warm glow, soft focus"
}, {
  src: lt8,
  caption: "Festoon canopy at dusk"
}, {
  src: lt9,
  caption: "Pin-spot centrepiece glow"
}, {
  src: lt10,
  caption: "Uplit ballroom in gold"
}, {
  src: lt11,
  caption: "Monogram gobo projection"
}, {
  src: lt12,
  caption: "Cold sparklers, first dance"
}, {
  src: lt13,
  caption: "Draped ceiling of light"
}, {
  src: lt14,
  caption: "Dance floor cinema"
}, {
  src: lt15,
  caption: "Crystal cascade fixture"
}, {
  src: lt16,
  caption: "Fairy-lit garden reception"
}];
const FLORAL_PLATES = [{
  src: fl1,
  caption: "Ceremony arch in full bloom"
}, {
  src: fl2,
  caption: "Hand-tied bridal bouquet"
}, {
  src: fl3,
  caption: "Blush & ivory composition"
}, {
  src: fl4,
  caption: "Garden roses, close study"
}, {
  src: fl5,
  caption: "Soft pastel arrangement"
}, {
  src: fl6,
  caption: "Peonies at first light"
}, {
  src: fl7,
  caption: "Bridal bouquet, closeup"
}, {
  src: fl8,
  caption: "Wildflower centrepiece"
}, {
  src: fl9,
  caption: "Orchid cascade installation"
}, {
  src: fl10,
  caption: "Rose wall in blush"
}, {
  src: fl11,
  caption: "Eucalyptus table runner"
}, {
  src: fl12,
  caption: "Tulip garden urn"
}, {
  src: fl13,
  caption: "Dahlia and greenery mantle"
}, {
  src: fl14,
  caption: "Sweetheart table florals"
}, {
  src: fl15,
  caption: "Lavender and white meadow"
}, {
  src: fl16,
  caption: "Hanging floral chandelier"
}, {
  src: fl17,
  caption: "Garden-picked aisle posies"
}, {
  src: fl18,
  caption: "Ranunculus detail"
}, {
  src: fl19,
  caption: "Floral hoop over the table"
}, {
  src: fl20,
  caption: "Cascading bouquet in ivory"
}, {
  src: fl21,
  caption: "Blossom canopy overhead"
}, {
  src: fl22,
  caption: "Vintage gold compote"
}, {
  src: fl23,
  caption: "Floral wreath detail"
}, {
  src: fl24,
  caption: "Grand entrance installation"
}];

/* All imagery loaded strictly by URL — nothing stored in the project. */
const u = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;
const SERVICES = [{
  slug: "floral",
  name: "Floral Design",
  icon: Flower2,
  no: "N° 01",
  eyebrow: "Divine's Heart",
  tagline: "Gardens, unbound.",
  plates: FLORAL_PLATES
}, {
  slug: "balloons",
  name: "Balloon Design",
  icon: Sparkles,
  no: "N° 02",
  eyebrow: "Softly Sculpted",
  tagline: "Make your celebration pop.",
  plates: [{
    src: u("1530103862676-de8c9debad1d"),
    caption: "Confetti & pastel spheres"
  }, {
    src: u("1527529482837-4698179dc6ce"),
    caption: "Golden hour balloon field"
  }, {
    src: u("1464347744102-11db6282f854"),
    caption: "Single statement sphere"
  }, {
    src: u("1514525253161-7a46d19cd819"),
    caption: "Celebration in motion"
  }, {
    src: u("1533294455009-a77b7557d2d1"),
    caption: "Warm glow installation"
  }, {
    src: u("1602631985686-1bb0e6a8696e"),
    caption: "Milestone party palette"
  }, {
    src: u("1607344645866-009c320b63e0"),
    caption: "Chrome & pearl cluster"
  }, {
    src: u("1583875762487-5f8f7c718d14"),
    caption: "Soft blush arrangement"
  }]
}, {
  slug: "drapery",
  name: "Event Drapery",
  icon: Wind,
  no: "N° 03",
  eyebrow: "Soft Architecture",
  tagline: "Silk ceilings, sweeping walls.",
  plates: [{
    src: dr1,
    caption: "Ballroom under silk"
  }, {
    src: dr2,
    caption: "Ivory folds, close study"
  }, {
    src: dr3,
    caption: "Veiled ceremony moment"
  }, {
    src: dr4,
    caption: "Reception in soft drape"
  }, {
    src: dr5,
    caption: "Canopy over the aisle"
  }, {
    src: dr6,
    caption: "Fabric as light-catcher"
  }, {
    src: dr7,
    caption: "Sweeping wall treatment"
  }, {
    src: dr8,
    caption: "Draped ceremony arch"
  }, {
    src: dr9,
    caption: "Silk backdrop in bloom"
  }, {
    src: dr10,
    caption: "Cathedral of fabric"
  }, {
    src: dr11,
    caption: "Soft architecture study"
  }, {
    src: dr12,
    caption: "Couture drape detail"
  }]
}, {
  slug: "lighting",
  name: "Lighting",
  icon: Lightbulb,
  no: "N° 04",
  eyebrow: "Light As Experience",
  tagline: "Create your unique mood.",
  plates: LIGHTING_PLATES
}, {
  slug: "rentals",
  name: "Rentals",
  icon: Armchair,
  no: "N° 05",
  eyebrow: "The Boutique",
  tagline: "Transform your celebration.",
  plates: [{
    src: u("1464366400600-7168b8af9bc3"),
    caption: "Long table, layered crystal"
  }, {
    src: u("1510076857177-7470076d4098"),
    caption: "Garden reception set"
  }, {
    src: u("1523438885200-e635ba2c371e"),
    caption: "Gilded place setting"
  }, {
    src: u("1478145046317-39f10e56b5e9"),
    caption: "China & charger detail"
  }, {
    src: u("1505236858219-8359eb29e329"),
    caption: "Banquet in candlelight"
  }, {
    src: u("1522413452208-996ff3f3e740"),
    caption: "Toast-ready glassware"
  }, {
    src: u("1511578314322-379afb476865"),
    caption: "Ballroom fully dressed"
  }, {
    src: u("1521543832500-49e69fb2bea2"),
    caption: "Lounge & accent pieces"
  }]
}];
const bySlug = slug => SERVICES.find(s => s.slug === slug);
export const Route = createFileRoute("/services_/$service")({
  loader: ({
    params
  }) => {
    if (!bySlug(params.service)) throw notFound();
    return null;
  },
  head: ({
    params
  }) => {
    const s = bySlug(params.service);
    const title = s ? `${s.name} — Divine Event Design` : "Service — Divine";
    const desc = s ? `${s.tagline} A curated look at Divine's ${s.name.toLowerCase()} atelier.` : "Couture event services by Divine.";
    return {
      meta: [{
        title
      }, {
        name: "description",
        content: desc
      }, {
        property: "og:title",
        content: title
      }, {
        property: "og:description",
        content: desc
      }]
    };
  },
  component: ServiceDetailPage,
  notFoundComponent: ServiceNotFound,
  errorComponent: ServiceNotFound
});
function ServiceNotFound() {
  return <div className="min-h-screen bg-white text-[#0a0a0a]">
      <SiteHeader />
      <div className="flex flex-col items-center justify-center py-48 px-6 text-center">
        <FloralOrn side="left" />
        <h1 className="font-display text-4xl mt-6">This atelier page doesn't exist.</h1>
        <Link to="/services" className="mt-8 inline-flex items-center gap-2 border border-[#4a3208] text-[#4a3208] hover:bg-[#4a3208] hover:text-[#e6c785] px-6 py-3 tracking-[0.3em] text-[11px] uppercase font-bold transition-colors">
          <ArrowLeft size={14} /> All Services
        </Link>
      </div>
      <SiteFooter />
    </div>;
}

/* ---------- Roll & Spread hero slideshow ---------- */
function RollSpreadHero({
  svc,
  onZoom
}) {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const tick = useRef(0);
  const timer = useRef(null);
  const advance = useCallback((dir = 1) => {
    tick.current += 1;
    setCurrent(c => {
      setPrev(c);
      return (c + dir + svc.plates.length) % svc.plates.length;
    });
  }, [svc.plates.length]);
  useEffect(() => {
    timer.current = setInterval(() => advance(1), 5200);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [advance]);
  const Icon = svc.icon;
  return <section className="relative min-h-screen w-full overflow-hidden bg-black text-white roll-stage">
      {/* incoming image — unrolls upward from below, with slow ken-burns */}
      <div key={`in-${svc.slug}-${current}-${tick.current}`} className="absolute inset-0 roll-incoming z-10">
        <img src={svc.plates[current].src} alt={svc.plates[current].caption} className="w-full h-full object-cover animate-ken" />
      </div>

      {/* outgoing image — splits and rolls open to left & right */}
      {prev !== null && <>
          <div key={`L-${svc.slug}-${prev}-${tick.current}`} className="absolute inset-0 roll-half-left z-20">
            <img src={svc.plates[prev].src} alt="" aria-hidden className="w-full h-full object-cover" />
          </div>
          <div key={`R-${svc.slug}-${prev}-${tick.current}`} className="absolute inset-0 roll-half-right z-20">
            <img src={svc.plates[prev].src} alt="" aria-hidden className="w-full h-full object-cover" />
          </div>
        </>}

      {/* dark vignette */}
      <div className="absolute inset-0 z-30 bg-gradient-to-b from-black/70 via-black/25 to-black/85" />
      <div className="absolute inset-0 z-30 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.6)_100%)]" />

      {/* gold film-strip frame */}
      <div className="absolute inset-4 sm:inset-8 z-30 pointer-events-none border border-[#e6c785]/30" />
      <div className="absolute inset-6 sm:inset-10 z-30 pointer-events-none border border-[#e6c785]/15" />

      {/* corner camera brackets */}
      {["tl", "tr", "bl", "br"].map(c => <span key={c} className={`cam-corner cam-${c} z-40`} />)}

      {/* hero content */}
      <div className="relative z-40 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="flex items-center gap-3 text-[#e6c785] text-[11px] tracking-[0.55em] uppercase font-semibold animate-reveal">
          <FloralOrn side="left" dark /> {svc.no} — {svc.eyebrow} <FloralOrn side="right" dark />
        </div>
        <h1 className="mt-6 font-display text-5xl sm:text-7xl lg:text-8xl leading-[1.02] animate-reveal">
          <Icon className="inline-block mr-4 -mt-3 text-[#e6c785]" size={52} strokeWidth={1.2} />
          {svc.name}
        </h1>
        <p className="mt-6 font-serif italic text-xl sm:text-2xl text-white/90 animate-reveal">
          {svc.tagline}
        </p>

        {/* caption of current plate */}
        <div className="mt-6 text-[11px] tracking-[0.45em] uppercase text-white/70">
          <span key={`cap-${current}`} className="inline-block animate-reveal">
            {String(current + 1).padStart(2, "0")} · {svc.plates[current].caption}
          </span>
        </div>

        {/* progress dots */}
        <div className="mt-10 flex items-center gap-3">
          {svc.plates.map((_, i) => <button key={i} aria-label={`Go to slide ${i + 1}`} onClick={() => {
          if (i === current) return;
          tick.current += 1;
          setPrev(current);
          setCurrent(i);
        }} className="relative h-[3px] w-10 overflow-hidden bg-white/20 hover:bg-white/40 transition-colors">
              {i === current && <span key={tick.current} className="svc-progress absolute inset-y-0 left-0 bg-[#e6c785]" />}
              {i < current && <span className="absolute inset-0 bg-[#e6c785]/60" />}
            </button>)}
        </div>

      </div>

      {/* prev / next arrows */}
      <button aria-label="Previous slide" onClick={() => advance(-1)} className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-40 h-12 w-12 flex items-center justify-center border border-[#e6c785]/40 text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition-colors">
        <ArrowLeft size={16} />
      </button>
      <button aria-label="Next slide" onClick={() => advance(1)} className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-40 h-12 w-12 flex items-center justify-center border border-[#e6c785]/40 text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition-colors">
        <ArrowRight size={16} />
      </button>
    </section>;
}

/* ---------- Zoom lightbox ---------- */
function Lightbox({
  plates,
  index,
  onClose,
  onIndex
}) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    setScale(1);
  }, [index]);
  useEffect(() => {
    const onKey = e => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % plates.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + plates.length) % plates.length);
      if (e.key === "+" || e.key === "=") setScale(s => Math.min(3, s + 0.25));
      if (e.key === "-") setScale(s => Math.max(1, s - 0.25));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, plates.length, onClose, onIndex]);
  const p = plates[index];
  return <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col animate-reveal">
      {/* top bar */}
      <div className="flex items-center justify-between px-6 py-4 text-[#e6c785]">
        <div className="flex items-center gap-2 text-[11px] tracking-[0.4em] uppercase">
          <Camera size={14} /> {String(index + 1).padStart(2, "0")} / {String(plates.length).padStart(2, "0")}
        </div>
        <div className="flex items-center gap-2">
          <button aria-label="Zoom out" onClick={() => setScale(s => Math.max(1, s - 0.25))} className="h-10 w-10 flex items-center justify-center border border-[#e6c785]/40 hover:bg-[#e6c785] hover:text-black transition-colors">
            <ZoomOut size={16} />
          </button>
          <span className="w-14 text-center text-xs tracking-widest">{Math.round(scale * 100)}%</span>
          <button aria-label="Zoom in" onClick={() => setScale(s => Math.min(3, s + 0.25))} className="h-10 w-10 flex items-center justify-center border border-[#e6c785]/40 hover:bg-[#e6c785] hover:text-black transition-colors">
            <ZoomIn size={16} />
          </button>
          <button aria-label="Close" onClick={onClose} className="ml-3 h-10 w-10 flex items-center justify-center border border-[#e6c785]/40 hover:bg-[#e6c785] hover:text-black transition-colors">
            <X size={16} />
          </button>
        </div>
      </div>

      {/* image */}
      <div className="flex-1 overflow-auto flex items-center justify-center p-6">
        <img key={p.src} src={p.src} alt={p.caption} style={{
        transform: `scale(${scale})`,
        transition: "transform 0.35s ease"
      }} className="max-h-full max-w-full object-contain origin-center" />
      </div>

      {/* footer */}
      <div className="flex items-center justify-between px-6 py-4 text-white/80">
        <button onClick={() => onIndex((index - 1 + plates.length) % plates.length)} className="inline-flex items-center gap-2 text-[11px] tracking-[0.4em] uppercase text-[#e6c785] hover:text-white transition-colors">
          <ArrowLeft size={14} /> Prev
        </button>
        <span className="font-serif italic text-sm">{p.caption}</span>
        <button onClick={() => onIndex((index + 1) % plates.length)} className="inline-flex items-center gap-2 text-[11px] tracking-[0.4em] uppercase text-[#e6c785] hover:text-white transition-colors">
          Next <ArrowRight size={14} />
        </button>
      </div>
    </div>;
}

/* ---------- Gallery card with camera corners + hover overlay ---------- */
function PlateCard({
  plate,
  index,
  onZoom,
  variant
}) {
  const aspect = variant === "tall" ? "aspect-[3/4]" : variant === "wide" ? "aspect-[4/3]" : "aspect-square";
  const hoverAnim = index % 3 === 0 ? "plate-hover-zoom" : index % 3 === 1 ? "plate-hover-tilt" : "plate-hover-slide";
  return <figure className={`reveal roll-reveal plate-card group relative overflow-hidden bg-[#faf7f0] ring-1 ring-[#8a6416]/25 ${hoverAnim}`} style={{
    transitionDelay: `${index % 4 * 110}ms`
  }}>
      {/* camera corner brackets */}
      {["tl", "tr", "bl", "br"].map(c => <span key={c} className={`cam-corner cam-${c} cam-gold z-30`} />)}

      <div className={`overflow-hidden ${aspect}`}>
        <img src={plate.src} alt={plate.caption} loading="lazy" className="plate-img w-full h-full object-cover" />
      </div>

      {/* dark hover overlay with caption + zoom */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-end p-5 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="flex-1">
          <div className="text-[10px] tracking-[0.4em] uppercase text-[#e6c785]">
            Plate {String(index + 1).padStart(2, "0")}
          </div>
          <div className="mt-1 font-serif text-white text-sm">{plate.caption}</div>
        </div>
      </div>

      {/* zoom button */}
      <button onClick={onZoom} aria-label="Zoom image" className="absolute top-3 right-3 z-30 h-10 w-10 flex items-center justify-center bg-black/70 text-[#e6c785] border border-[#e6c785]/50 opacity-0 group-hover:opacity-100 hover:bg-[#e6c785] hover:text-black transition-all duration-300 translate-y-1 group-hover:translate-y-0">
        <ZoomIn size={15} />
      </button>

      {/* caption strip */}
      <figcaption className="flex items-center justify-between px-4 py-3 border-t border-[#8a6416]/20 bg-[#faf7f0]">
        <span className="font-serif text-sm text-[#1a1410] truncate">{plate.caption}</span>
        <span className="font-display italic text-[#8a6416] text-sm shrink-0 ml-3">
          {String(index + 1).padStart(2, "0")}
        </span>
      </figcaption>
    </figure>;
}

/* ---------- Page ---------- */
function ServiceDetailPage() {
  const {
    service
  } = Route.useParams();
  const svc = bySlug(service);
  useRevealOnScroll();
  const [lightbox, setLightbox] = useState(null);
  return <div key={svc.slug} className="min-h-screen bg-white text-[#0a0a0a] overflow-x-clip">
      <SiteHeader />

      <RollSpreadHero svc={svc} onZoom={i => setLightbox(i)} />

      {/* Gallery — either 3 balloon collections OR the standard 8 plates */}
      {svc.slug === "balloons" ? <section className="max-w-7xl mx-auto px-6 lg:px-16 pt-24 pb-28">
          <div className="reveal text-center max-w-3xl mx-auto mb-14">
            <div className="flex items-center justify-center gap-4 text-[#8a6416] text-[10px] tracking-[0.6em] uppercase font-bold mb-6">
              <FloralOrn side="left" />
              <span>Three Balloon Volumes</span>
              <FloralOrn side="right" />
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-[#1a1310]">
              <span className="typewriter italic text-[#8a6416]">Choose your silhouette.</span>
            </h2>
            <div className="mt-6 text-[10px] tracking-[0.5em] uppercase font-bold text-[#c9a84c]">
              Traditional Arches · Organic Garlands · Balloon Columns
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {BALLOON_COLLECTIONS.map((c, idx) => <Link key={c.slug} to="/services/balloons/$collection" params={{
          collection: c.slug
        }} className="reveal group relative block" style={{
          transitionDelay: `${idx * 120}ms`
        }}>
                <div className="relative rounded-xl overflow-hidden ring-1 ring-[#c9a84c]/40 group-hover:ring-[#8a6416]/80 shadow-[0_30px_60px_-25px_rgba(138,100,22,0.35)] transition-all duration-700 group-hover:-translate-y-2 group-hover:shadow-[0_50px_90px_-25px_rgba(138,100,22,0.55)]">
                  <div className="relative aspect-[5/5.3] overflow-hidden bg-black">
                    <img src={c.cover} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />
                    <div className="absolute inset-0 mix-blend-soft-light opacity-70" style={{
                background: `radial-gradient(60% 60% at 50% 40%, ${c.accent}55 0%, transparent 70%)`
              }} />
                    <div className="pointer-events-none absolute inset-4 rounded-[1.15rem] border border-[#e6c785]/40 group-hover:border-[#e6c785]/80 transition-colors" />
                    <div className="pointer-events-none absolute -top-1 -left-1 w-16 h-16 border-t-2 border-l-2 border-[#e6c785]/50 rounded-tl-[1.5rem]" />
                    <div className="pointer-events-none absolute -top-1 -right-1 w-16 h-16 border-t-2 border-r-2 border-[#e6c785]/50 rounded-tr-[1.5rem]" />
                    <div className="pointer-events-none absolute -bottom-1 -left-1 w-16 h-16 border-b-2 border-l-2 border-[#e6c785]/50 rounded-bl-[1.5rem]" />
                    <div className="pointer-events-none absolute -bottom-1 -right-1 w-16 h-16 border-b-2 border-r-2 border-[#e6c785]/50 rounded-br-[1.5rem]" />

                    <div className="absolute top-6 left-6 flex items-center gap-2 rounded-full bg-black/60 backdrop-blur-md px-4 py-2 ring-1 ring-[#e6c785]/40">
                      <Sparkles size={13} className="text-[#e6c785]" strokeWidth={2} />
                      <span className="text-[10px] tracking-[0.45em] uppercase font-bold text-[#e6c785]">{c.kicker}</span>
                    </div>

                    <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3 opacity-0 translate-x-6 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-700 delay-100 z-10">
                      {c.plates[1] && <div className="w-16 h-20 rounded-lg overflow-hidden ring-1 ring-[#e6c785]/60 shadow-xl">
                          <img src={c.plates[1].src} alt="" className="w-full h-full object-cover" />
                        </div>}
                      {c.plates[2] && <div className="w-16 h-20 rounded-lg overflow-hidden ring-1 ring-[#e6c785]/60 shadow-xl">
                          <img src={c.plates[2].src} alt="" className="w-full h-full object-cover" />
                        </div>}
                    </div>

                    <div className="absolute bottom-0 inset-x-0 p-7 text-white">
                      <div className="text-[10px] tracking-[0.5em] uppercase font-bold text-[#e6c785] mb-2">
                        Signature silhouette
                      </div>
                      <div className="font-display text-4xl lg:text-5xl leading-[1] mb-3">
                        {c.name}
                      </div>
                      <p className="font-serif text-sm text-white/80 leading-relaxed line-clamp-2 max-w-xs">
                        {c.desc}
                      </p>
                      <div className="mt-5 inline-flex items-center gap-3 pt-4 border-t border-[#e6c785]/30 w-full max-w-[240px]">
                        <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-[#e6c785]">
                          View Collection
                        </span>
                        <ArrowUpRight size={16} className="text-[#e6c785] transition-transform group-hover:rotate-45" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -top-6 -right-3 font-display text-8xl italic text-[#c9a84c]/25 group-hover:text-[#c9a84c]/60 transition-colors pointer-events-none select-none">
                  0{idx + 1}
                </div>
              </Link>)}
          </div>

          <AtelierNote svc={svc} />
        </section> : <section className="max-w-7xl mx-auto px-6 lg:px-16 pt-24 pb-28">
          <div className="reveal flex flex-col sm:flex-row sm:items-end sm:justify-between mb-14 gap-6">
            <div>
              <div className="flex items-center gap-3 text-[#4a3208] text-[11px] tracking-[0.5em] uppercase font-bold">
                <FloralOrn side="left" /> The {svc.name} Celebration
              </div>
              <h2 key={svc.slug} className="mt-4 font-display text-4xl lg:text-6xl leading-tight">
                <span className="typewriter italic text-gold-grad">
                  {svc.name} Collection
                </span>
              </h2>
            </div>
            <div className="text-[11px] tracking-[0.4em] uppercase font-bold text-[#4a3208] flex items-center gap-2">
              <Camera size={14} /> {svc.plates.length} Frames
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">
            {svc.plates.map((p, i) => <button key={p.src} onClick={() => setLightbox(i)} className="reveal group shine-rl text-left overflow-hidden rounded-xl bg-white ring-1 ring-[#c9a84c]/30 hover:ring-[#8a6416]/70 transition-all duration-500 ease-out hover:-translate-y-3 hover:scale-[1.015] shadow-[0_10px_30px_-15px_rgba(138,100,22,0.25)] hover:shadow-[0_45px_70px_-25px_rgba(138,100,22,0.55)]" style={{
          transitionDelay: `${i % 4 * 60}ms`
        }}>
                <div className="relative aspect-[5/4] overflow-hidden rounded-t-xl">
                  <img src={p.src} alt={p.caption} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                  <div className="pointer-events-none absolute inset-2.5 border border-white/30 group-hover:border-[#e6c785]/80 transition-colors" />
                  <div className="pointer-events-none absolute top-2 left-2 w-6 h-6 border-t border-l border-[#e6c785]/60" />
                  <div className="pointer-events-none absolute top-2 right-2 w-6 h-6 border-t border-r border-[#e6c785]/60" />
                  <div className="pointer-events-none absolute bottom-2 left-2 w-6 h-6 border-b border-l border-[#e6c785]/60" />
                  <div className="pointer-events-none absolute bottom-2 right-2 w-6 h-6 border-b border-r border-[#e6c785]/60" />

                  <div className="absolute top-3.5 left-3.5 double-border bg-white/95 backdrop-blur-md px-2.5 py-1 shadow text-[9px] tracking-[0.35em] uppercase font-bold text-[#8a6416]">
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <Camera size={20} strokeWidth={2} className="absolute top-3.5 right-3.5 text-white drop-shadow group-hover:text-[#e6c785] transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110" />

                  <div className="absolute bottom-3 right-3 flex items-center gap-1 double-border bg-[#e6c785] px-2.5 py-1 text-[9px] tracking-[0.3em] uppercase font-bold text-[#1a1310] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow">
                    <ZoomIn size={10} strokeWidth={2.5} /> View
                  </div>

                  <div className="absolute bottom-3 left-3 right-16 text-white">
                    <div className="font-display italic text-lg leading-tight drop-shadow">
                      Plate {String(i + 1).padStart(2, "0")}
                    </div>
                  </div>
                </div>

                <div className="px-4 py-3.5 bg-white flex items-center justify-between gap-3 border-t border-[#c9a84c]/30">
                  <div className="font-serif text-xs text-[#5a4a38] leading-snug line-clamp-2 flex-1 flex items-center gap-2">
                    <Sparkle size={13} strokeWidth={1.6} className="caption-icon shrink-0" />
                    <span>{p.caption}</span>
                  </div>
                  <span className="shrink-0 w-7 h-7 double-border bg-[#faf6ec] flex items-center justify-center text-[#8a6416] group-hover:bg-[#e6c785] group-hover:text-[#1a1310] transition">
                    <ArrowUpRight size={12} />
                  </span>
                </div>
              </button>)}
          </div>

          <AtelierNote svc={svc} />
        </section>}

      <SiteFooter />

      {lightbox !== null && <Lightbox plates={svc.plates} index={lightbox} onClose={() => setLightbox(null)} onIndex={i => setLightbox(i)} />}
    </div>;
}

/* ---------- Atelier signature note (below the plate grid) ---------- */
function AtelierNote({
  svc
}) {
  return <div className="reveal mt-20 lg:mt-24">
      <div className="relative mx-auto max-w-4xl">
        {/* floating peony cutouts — different flower than gallery's roses */}
        <img src={cutoutPeony} alt="" aria-hidden="true" className="pointer-events-none select-none absolute z-20 -top-16 -left-12 w-40 lg:w-52 rotate-[-18deg] opacity-95 drop-shadow-[0_20px_25px_rgba(138,100,22,0.35)]" />
        <img src={cutoutPeony} alt="" aria-hidden="true" className="pointer-events-none select-none absolute z-20 -bottom-16 -right-12 w-40 lg:w-52 rotate-[155deg] scale-x-[-1] opacity-95 drop-shadow-[0_20px_25px_rgba(138,100,22,0.35)]" />

        {/* atelier plaque — slightly different silhouette than the gallery invitation ticket */}
        <div className="relative bg-[#f8f1de] text-[#1a1310] px-8 sm:px-12 lg:px-16 py-10 lg:py-12 shadow-[0_40px_80px_-40px_rgba(138,100,22,0.45)] rounded-[1.5rem]">
          <div className="pointer-events-none absolute inset-3 border border-[#c9a84c]/50" />
          <div className="pointer-events-none absolute inset-[14px] border border-[#c9a84c]/25" />

          <div className="relative text-center">
            <div className="flex items-center justify-center gap-3 text-[#8a6416] text-[10px] tracking-[0.55em] uppercase font-bold mb-5">
              <span>The Divine Celebration</span>
            </div>

            {/* wax-seal style monogram */}
            <div className="mx-auto mb-6 relative w-16 h-16 flex items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-[#c9a84c]/15 border border-[#c9a84c]/60" />
              <span className="absolute inset-1.5 rounded-full border border-[#c9a84c]/30" />
              <Leaf size={22} strokeWidth={1.4} className="text-[#8a6416]" />
              <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#c9a84c]" />
              <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#c9a84c]" />
            </div>

            <p className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15]">
              Every {svc.name.toLowerCase()} moment <span className="italic text-[#8a6416]">composed</span>
              <br />
              by hand, under one roof.
            </p>

            <div className="mt-6 flex items-center justify-center text-[#8a6416]">
              <span className="font-display italic text-lg">— signed, Divine</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[10px] tracking-[0.4em] uppercase font-bold text-[#8a6416]">
              <span className="inline-flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-[#c9a84c]" /> {svc.eyebrow}</span>
              <span className="inline-flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-[#c9a84c]" /> Bespoke</span>
              <span className="inline-flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-[#c9a84c]" /> Installed on-site</span>
            </div>
          </div>
        </div>
      </div>
    </div>;
}