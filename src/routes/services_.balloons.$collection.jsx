import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useRef, useState, useCallback } from "react";
import { Sparkles, ArrowUpRight, ArrowLeft, ArrowRight, ZoomIn, ZoomOut, X, Camera, Sparkle } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { FloralOrn } from "@/components/site/FloralOrn";
import { useRevealOnScroll } from "@/components/site/useReveal";
import cutoutPeony from "@/assets/cutout-peony.png";
import { BALLOON_COLLECTIONS, bySlug } from "@/lib/balloon-collections";
export const Route = createFileRoute("/services_/balloons/$collection")({
  loader: ({
    params
  }) => {
    if (!bySlug(params.collection)) throw notFound();
    return null;
  },
  head: ({
    params
  }) => {
    const c = bySlug(params.collection);
    const title = c ? `${c.name} — Divine Balloon Design` : "Balloon Collection — Divine";
    const desc = c ? `${c.tagline} ${c.desc}` : "A curated balloon collection by Divine Celebration.";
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
  component: BalloonCollectionPage,
  notFoundComponent: CollectionNotFound,
  errorComponent: CollectionNotFound
});
function CollectionNotFound() {
  return <div className="min-h-screen bg-white text-[#0a0a0a]">
      <SiteHeader />
      <div className="flex flex-col items-center justify-center py-48 px-6 text-center">
        <FloralOrn side="left" />
        <h1 className="font-display text-4xl mt-6">This balloon collection doesn't exist.</h1>
        <Link to="/services/$service" params={{
        service: "balloons"
      }} className="mt-8 inline-flex items-center gap-2 border border-[#4a3208] text-[#4a3208] hover:bg-[#4a3208] hover:text-[#e6c785] px-6 py-3 tracking-[0.3em] text-[11px] uppercase font-bold transition-colors">
          <ArrowLeft size={14} /> All Balloon Volumes
        </Link>
      </div>
      <SiteFooter />
    </div>;
}

/* ---------- Roll & Spread hero (same style as service detail) ---------- */
function CollectionHero({
  col
}) {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const tick = useRef(0);
  const timer = useRef(null);
  const advance = useCallback((dir = 1) => {
    tick.current += 1;
    setCurrent(c => {
      setPrev(c);
      return (c + dir + col.plates.length) % col.plates.length;
    });
  }, [col.plates.length]);
  useEffect(() => {
    timer.current = setInterval(() => advance(1), 5200);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [advance]);
  return <section className="relative min-h-screen w-full overflow-hidden bg-black text-white roll-stage">
      <div key={`in-${col.slug}-${current}-${tick.current}`} className="absolute inset-0 roll-incoming z-10">
        <img src={col.plates[current].src} alt={col.plates[current].caption} className="w-full h-full object-cover animate-ken" />
      </div>

      {prev !== null && <>
          <div key={`L-${col.slug}-${prev}-${tick.current}`} className="absolute inset-0 roll-half-left z-20">
            <img src={col.plates[prev].src} alt="" aria-hidden className="w-full h-full object-cover" />
          </div>
          <div key={`R-${col.slug}-${prev}-${tick.current}`} className="absolute inset-0 roll-half-right z-20">
            <img src={col.plates[prev].src} alt="" aria-hidden className="w-full h-full object-cover" />
          </div>
        </>}

      <div className="absolute inset-0 z-30 bg-gradient-to-b from-black/70 via-black/25 to-black/85" />
      <div className="absolute inset-0 z-30 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.6)_100%)]" />
      <div className="absolute inset-4 sm:inset-8 z-30 pointer-events-none border border-[#e6c785]/30" />
      <div className="absolute inset-6 sm:inset-10 z-30 pointer-events-none border border-[#e6c785]/15" />

      {["tl", "tr", "bl", "br"].map(c => <span key={c} className={`cam-corner cam-${c} z-40`} />)}

      <div className="relative z-40 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="flex items-center gap-3 text-[#e6c785] text-[11px] tracking-[0.55em] uppercase font-semibold animate-reveal">
          <FloralOrn side="left" dark /> {col.kicker} <FloralOrn side="right" dark />
        </div>
        <h1 className="mt-6 font-display text-5xl sm:text-7xl lg:text-8xl leading-[1.02] animate-reveal">
          <Sparkles className="inline-block mr-4 -mt-3 text-[#e6c785]" size={52} strokeWidth={1.2} />
          {col.name}
        </h1>
        <p className="mt-6 font-serif italic text-xl sm:text-2xl text-white/90 animate-reveal">
          {col.tagline}
        </p>

        <div className="mt-6 text-[11px] tracking-[0.45em] uppercase text-white/70">
          <span key={`cap-${current}`} className="inline-block animate-reveal">
            {String(current + 1).padStart(2, "0")} · {col.plates[current].caption}
          </span>
        </div>

        <div className="mt-10 flex items-center gap-3">
          {col.plates.map((_, i) => <button key={i} aria-label={`Go to slide ${i + 1}`} onClick={() => {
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

      <button aria-label="Previous slide" onClick={() => advance(-1)} className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-40 h-12 w-12 flex items-center justify-center border border-[#e6c785]/40 text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition-colors">
        <ArrowLeft size={16} />
      </button>
      <button aria-label="Next slide" onClick={() => advance(1)} className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-40 h-12 w-12 flex items-center justify-center border border-[#e6c785]/40 text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition-colors">
        <ArrowRight size={16} />
      </button>
    </section>;
}

/* ---------- Lightbox ---------- */
function Lightbox({
  plates,
  index,
  onClose,
  onIndex
}) {
  const [scale, setScale] = useState(1);
  useEffect(() => setScale(1), [index]);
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
      <div className="flex-1 overflow-auto flex items-center justify-center p-6">
        <img key={p.src} src={p.src} alt={p.caption} style={{
        transform: `scale(${scale})`,
        transition: "transform 0.35s ease"
      }} className="max-h-full max-w-full object-contain origin-center" />
      </div>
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

/* ---------- Page ---------- */
function BalloonCollectionPage() {
  const {
    collection
  } = Route.useParams();
  const col = bySlug(collection);
  useRevealOnScroll();
  const [lightbox, setLightbox] = useState(null);
  const others = BALLOON_COLLECTIONS.filter(c => c.slug !== col.slug);
  return <div key={col.slug} className="min-h-screen bg-white text-[#0a0a0a] overflow-x-clip">
      <SiteHeader />

      <CollectionHero col={col} />

      <section className="max-w-7xl mx-auto px-6 lg:px-16 pt-24 pb-28">
        {/* breadcrumb / back */}
        <div className="reveal mb-10 flex flex-wrap items-center gap-3 text-[11px] tracking-[0.35em] uppercase font-bold text-[#8a6416]">
          <Link to="/services/$service" params={{
          service: "balloons"
        }} className="inline-flex items-center gap-2 border border-[#4a3208]/40 hover:border-[#4a3208] px-4 py-2 text-[#4a3208] hover:bg-[#4a3208] hover:text-[#e6c785] transition-colors">
            <ArrowLeft size={12} /> All Balloon Volumes
          </Link>
          <span className="text-[#c9a84c]">/</span>
          <span className="text-[#4a3208]">{col.name}</span>
        </div>

        <div className="reveal flex flex-col sm:flex-row sm:items-end sm:justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[#4a3208] text-[11px] tracking-[0.5em] uppercase font-bold">
              <FloralOrn side="left" /> {col.eyebrow}
            </div>
            <h2 className="mt-4 font-display text-4xl lg:text-6xl leading-tight">
              <span className="typewriter italic text-[#8a6416]">{col.name}</span>
            </h2>

            <p className="mt-5 font-serif text-lg text-[#1a1410] leading-relaxed">{col.desc}</p>
          </div>
          <div className="text-[11px] tracking-[0.4em] uppercase font-bold text-[#4a3208] flex items-center gap-2">
            <Camera size={14} /> {col.plates.length} Frames
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {col.plates.map((p, i) => <button key={p.src} onClick={() => setLightbox(i)} className="reveal group shine-rl text-left overflow-hidden rounded-xl bg-white ring-1 ring-[#c9a84c]/30 hover:ring-[#8a6416]/70 transition-all duration-500 ease-out hover:-translate-y-3 hover:scale-[1.01] shadow-[0_10px_30px_-15px_rgba(138,100,22,0.25)] hover:shadow-[0_45px_70px_-25px_rgba(138,100,22,0.55)]" style={{
          transitionDelay: `${i % 2 * 90}ms`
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
                <div className="font-serif text-sm sm:text-base text-[#5a4a38] leading-snug line-clamp-2 flex-1 flex items-center gap-2">
                  <Sparkle size={15} strokeWidth={1.6} className="caption-icon shrink-0" />
                  <span>{p.caption}</span>
                </div>

                <span className="shrink-0 w-7 h-7 double-border bg-[#faf6ec] flex items-center justify-center text-[#8a6416] group-hover:bg-[#e6c785] group-hover:text-[#1a1310] transition">
                  <ArrowUpRight size={12} />
                </span>
              </div>
            </button>)}
        </div>

        {/* Explore the other two collections */}
        <div className="reveal mt-24">
          <div className="flex items-center gap-4 text-[#8a6416] text-[10px] tracking-[0.55em] uppercase font-bold mb-8">
            <FloralOrn side="left" />
            <span>Explore the other volumes</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {others.map(o => <Link key={o.slug} to="/services/balloons/$collection" params={{
            collection: o.slug
          }} className="group relative block overflow-hidden rounded-xl ring-1 ring-[#c9a84c]/40 hover:ring-[#8a6416]/70 transition-all duration-500 hover:-translate-y-2 shadow-[0_20px_50px_-25px_rgba(138,100,22,0.4)]">
                <div className="relative aspect-[16/8] overflow-hidden bg-black">
                  <img src={o.cover} alt={o.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-black/50" />
                  <div className="absolute inset-0 flex flex-col justify-center px-8 text-white">
                    <div className="text-[10px] tracking-[0.5em] uppercase font-bold text-[#e6c785] mb-2">
                      {o.kicker}
                    </div>
                    <div className="font-display text-3xl lg:text-4xl">{o.name}</div>
                    <div className="mt-4 inline-flex items-center gap-2 text-[10px] tracking-[0.4em] uppercase font-bold text-[#e6c785]">
                      View Collection <ArrowUpRight size={14} />
                    </div>
                  </div>
                </div>
              </Link>)}
          </div>
        </div>

        <AtelierNote col={col} />
      </section>

      <SiteFooter />

      {lightbox !== null && <Lightbox plates={col.plates} index={lightbox} onClose={() => setLightbox(null)} onIndex={i => setLightbox(i)} />}
    </div>;
}

/* ---------- Atelier note signature ---------- */
function AtelierNote({
  col
}) {
  return <div className="reveal mt-20 lg:mt-24">
      <div className="relative mx-auto max-w-4xl">
        <img src={cutoutPeony} alt="" aria-hidden="true" className="pointer-events-none select-none absolute z-20 -top-16 -left-12 w-40 lg:w-52 rotate-[-18deg] opacity-95 drop-shadow-[0_20px_25px_rgba(138,100,22,0.35)]" />
        <img src={cutoutPeony} alt="" aria-hidden="true" className="pointer-events-none select-none absolute z-20 -bottom-16 -right-12 w-40 lg:w-52 rotate-[155deg] scale-x-[-1] opacity-95 drop-shadow-[0_20px_25px_rgba(138,100,22,0.35)]" />
        <div className="relative bg-[#f8f1de] text-[#1a1310] px-8 sm:px-12 lg:px-16 py-10 lg:py-12 shadow-[0_40px_80px_-40px_rgba(138,100,22,0.45)] rounded-[1.5rem]">
          <div className="pointer-events-none absolute inset-3 border border-[#c9a84c]/50" />
          <div className="pointer-events-none absolute inset-[14px] border border-[#c9a84c]/25" />
          <div className="relative text-center">
            <div className="flex items-center justify-center gap-3 text-[#8a6416] text-[10px] tracking-[0.55em] uppercase font-bold mb-5">
              <span>The Divine Balloon Atelier</span>
            </div>
            <div className="mx-auto mb-6 relative w-16 h-16 flex items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-[#c9a84c]/15 border border-[#c9a84c]/60" />
              <span className="absolute inset-1.5 rounded-full border border-[#c9a84c]/30" />
              <Sparkles size={22} strokeWidth={1.4} className="text-[#8a6416]" />
              <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#c9a84c]" />
              <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#c9a84c]" />
            </div>
            <p className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15]">
              Every {col.name.toLowerCase()} <span className="italic text-[#8a6416]">composed</span>
              <br />
              by hand, hand-inflated on-site.
            </p>
            <div className="mt-6 flex items-center justify-center text-[#8a6416]">
              <span className="font-display italic text-lg">— signed, Divine</span>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[10px] tracking-[0.4em] uppercase font-bold text-[#8a6416]">
              <span className="inline-flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-[#c9a84c]" /> {col.eyebrow}</span>
              <span className="inline-flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-[#c9a84c]" /> Bespoke palette</span>
              <span className="inline-flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-[#c9a84c]" /> Installed on-site</span>
            </div>
          </div>
        </div>
      </div>
    </div>;
}