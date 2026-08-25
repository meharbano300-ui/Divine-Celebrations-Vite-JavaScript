import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Heart, Cake, Baby, X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCcw, Camera, Maximize2 } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { FloralOrn } from "@/components/site/FloralOrn";
import { useRevealOnScroll } from "@/components/site/useReveal";
import { CATEGORY_INFO } from "@/lib/gallery-data";
export const Route = createFileRoute("/gallery/$category")({
  head: ({
    params
  }) => {
    const info = CATEGORY_INFO[params.category];
    const title = info ? `${info.label} — Divine Gallery` : "Gallery — Divine";
    return {
      meta: [{
        title
      }, {
        name: "description",
        content: info?.desc ?? "Divine Celebration gallery."
      }, {
        property: "og:title",
        content: title
      }, {
        property: "og:description",
        content: info?.desc ?? "Divine Celebration gallery."
      }]
    };
  },
  loader: ({
    params
  }) => {
    if (!CATEGORY_INFO[params.category]) throw notFound();
    return {
      category: params.category
    };
  },
  component: CategoryPage
});
const ICON = {
  weddings: Heart,
  birthdays: Cake,
  "baby-showers": Baby
};
function TypeText({
  text,
  delay = 0,
  speed = 90
}) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const start = window.setTimeout(() => {
      const id = window.setInterval(() => {
        setN(v => {
          if (v >= text.length) {
            window.clearInterval(id);
            return v;
          }
          return v + 1;
        });
      }, speed);
    }, delay);
    return () => window.clearTimeout(start);
  }, [text, delay, speed]);
  return <span>{text.slice(0, n)}</span>;
}

/* ---------- HERO SLIDER (category-specific) ---------- */
function CategorySlider({
  images,
  label
}) {
  const [i, setI] = useState(0);
  const n = images.length;
  useEffect(() => {
    const id = setInterval(() => setI(v => (v + 1) % n), 4500);
    return () => clearInterval(id);
  }, [n]);
  const go = dir => setI(v => (v + dir + n) % n);
  return <section className="relative w-full h-[65vh] min-h-[480px] max-h-[720px] overflow-hidden bg-black">
      {images.map((im, idx) => <div key={idx} className="absolute inset-0 transition-opacity duration-1000" style={{
      opacity: idx === i ? 1 : 0
    }} aria-hidden={idx !== i}>
          <img src={im.src} alt={im.title} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/85" />
        </div>)}

      <div className="relative z-10 h-full flex flex-col items-center justify-end pb-16 lg:pb-24 px-6 text-center text-white">
        <div className="flex items-center justify-center gap-3 text-[#e6c785] text-[10px] tracking-[0.55em] uppercase mb-4 font-bold">
          <FloralOrn side="left" /> {label} <FloralOrn side="right" />
        </div>
        <h1 className="font-display text-5xl lg:text-7xl leading-[1.02]">
          <span className="italic text-gold-grad">{images[i].title}</span>
        </h1>
        <p className="mt-4 max-w-xl font-serif text-base lg:text-lg text-[#e9dcb8]">{images[i].caption}</p>
        <div className="mt-6 flex items-center gap-2.5">
          {images.map((_, idx) => <button key={idx} onClick={() => setI(idx)} aria-label={`Slide ${idx + 1}`} className={`h-1.5 rounded-full transition-all ${idx === i ? "w-10 bg-[#e6c785]" : "w-4 bg-white/40 hover:bg-white/70"}`} />)}
        </div>
      </div>

      <button onClick={() => go(-1)} aria-label="Previous" className="absolute z-20 left-4 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-[#e6c785]/40 text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition flex items-center justify-center"><ChevronLeft size={22} /></button>
      <button onClick={() => go(1)} aria-label="Next" className="absolute z-20 right-4 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-[#e6c785]/40 text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition flex items-center justify-center"><ChevronRight size={22} /></button>
    </section>;
}
function CategoryPage() {
  const {
    category
  } = Route.useLoaderData();
  const info = CATEGORY_INFO[category];
  const subCollections = info.subCollections;
  const images = subCollections ? subCollections.flatMap(s => s.images) : info.images;
  const sliderImages = info.images.slice(0, 8);
  const [lightbox, setLightbox] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [off, setOff] = useState({
    x: 0,
    y: 0
  });
  useRevealOnScroll();
  const reset = () => {
    setZoom(1);
    setOff({
      x: 0,
      y: 0
    });
  };
  const openAt = i => {
    setLightbox(i);
    reset();
  };
  const step = dir => {
    setLightbox(v => v === null ? null : (v + dir + images.length) % images.length);
    reset();
  };
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = e => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "+" || e.key === "=") setZoom(z => Math.min(4, z + 0.25));
      if (e.key === "-") setZoom(z => Math.max(1, z - 0.25));
      if (e.key === "0") reset();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightbox, images.length]);
  const Icon = ICON[category];
  return <div className="min-h-screen bg-white text-[#1a1310]">
      <SiteHeader />
      <div className="pt-24" />

      {/* SLIDER */}
      <CategorySlider images={sliderImages} label={info.kicker} />

      {/* WHITE GALLERY SECTION */}
      <section className="relative bg-white py-14 lg:py-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1500px] mx-auto">
          {/* back + intro */}
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12 reveal">
            <div>
              <Link to="/gallery" className="inline-flex items-center gap-2 text-[10px] tracking-[0.4em] uppercase text-[#8a6416] hover:text-[#1a1310] font-bold mb-5">
                <ArrowLeft size={13} /> The Archive
              </Link>
              <h2 className="font-display text-4xl lg:text-6xl leading-[1.05] text-[#1a1310] scroll-heading">
                <TypeText text={`${info.label} `} />
                <span className="italic gilded-shine text-[#8a6416]"><TypeText text="Collection" delay={(info.label.length + 1) * 90} /></span>
                <span className="type-caret">|</span>
              </h2>
              <p className="mt-4 max-w-2xl font-serif text-base lg:text-lg text-[#5a4a38]">{info.desc}</p>
            </div>
            <div className="flex items-center gap-3 rounded-full bg-[#faf6ec] ring-1 ring-[#c9a84c]/40 px-5 py-2.5 text-[#8a6416] shadow-sm">
              <Icon size={14} strokeWidth={1.8} />
              <span className="text-[10px] tracking-[0.4em] uppercase font-bold">{images.length} Frames</span>
            </div>
          </div>

          {/* GRID with titles — refined luxury cards, reduced image height */}
          {(subCollections ?? [{
          label: "",
          images
        }]).map((sub, subIdx) => {
          const offset = subCollections ? subCollections.slice(0, subIdx).reduce((n, s) => n + s.images.length, 0) : 0;
          return <div key={sub.label || "all"} className={subIdx > 0 ? "mt-16 lg:mt-20" : ""}>
                {sub.label && <div className="reveal mb-8 lg:mb-10 flex items-center gap-4">
                    <span className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-[#c9a84c]/60" />
                    <h3 className="font-display text-2xl lg:text-4xl italic text-[#8a6416] whitespace-nowrap">
                      {sub.label}
                    </h3>
                    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c9a84c]/60" />
                    <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-[#8a6416]">
                      {sub.images.length} Frames
                    </span>
                  </div>}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">
                  {sub.images.map((im, i) => {
                const lightboxIndex = offset + i;
                return <button key={i} onClick={() => openAt(lightboxIndex)} className="reveal group text-left overflow-hidden rounded-xl bg-white ring-1 ring-[#c9a84c]/30 hover:ring-[#8a6416]/70 transition-all duration-500 hover:-translate-y-1.5 shadow-[0_10px_30px_-15px_rgba(138,100,22,0.25)] hover:shadow-[0_35px_60px_-25px_rgba(138,100,22,0.5)]" style={{
                  transitionDelay: `${i % 4 * 60}ms`
                }}>
                        <div className="relative aspect-[5/4] overflow-hidden">
                          <img src={im.src} alt={im.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
                          {/* soft gradient */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                          {/* gold inner border */}
                          <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-white/30 group-hover:border-[#e6c785]/80 transition-colors" />
                          {/* corner brackets */}
                          <div className="pointer-events-none absolute top-2 left-2 w-6 h-6 border-t border-l border-[#e6c785]/60" />
                          <div className="pointer-events-none absolute top-2 right-2 w-6 h-6 border-t border-r border-[#e6c785]/60" />
                          <div className="pointer-events-none absolute bottom-2 left-2 w-6 h-6 border-b border-l border-[#e6c785]/60" />
                          <div className="pointer-events-none absolute bottom-2 right-2 w-6 h-6 border-b border-r border-[#e6c785]/60" />

                          {/* frame number chip */}
                          <div className="absolute top-3.5 left-3.5 rounded-full bg-white/95 backdrop-blur-md px-2.5 py-1 shadow ring-1 ring-[#c9a84c]/50 text-[9px] tracking-[0.35em] uppercase font-bold text-[#8a6416]">
                            {String(i + 1).padStart(2, "0")}
                          </div>

                          {/* cute camera badge top-right */}
                          <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/95 backdrop-blur-md ring-1 ring-[#c9a84c]/50 shadow flex items-center justify-center text-[#8a6416] group-hover:bg-[#e6c785] group-hover:text-[#1a1310] transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                            <Camera size={13} strokeWidth={2} />
                          </div>

                          {/* view chip on hover */}
                          <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-[#e6c785] px-2.5 py-1 text-[9px] tracking-[0.3em] uppercase font-bold text-[#1a1310] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow">
                            <Maximize2 size={10} strokeWidth={2.5} /> View
                          </div>

                          {/* title over image */}
                          <div className="absolute bottom-3 left-3 right-16 text-white">
                            <div className="font-display italic text-lg leading-tight drop-shadow">
                              {im.title}
                            </div>
                          </div>
                        </div>

                        <div className="px-4 py-3.5 bg-white flex items-center justify-between gap-3">
                          <div className="font-serif text-[15px] text-[#5a4a38] leading-snug line-clamp-2 flex-1">
                            {im.caption}
                          </div>
                          <span className="shrink-0 w-7 h-7 rounded-full bg-[#faf6ec] ring-1 ring-[#c9a84c]/40 flex items-center justify-center text-[#8a6416] group-hover:bg-[#e6c785] group-hover:text-[#1a1310] transition">
                            <ArrowLeft size={12} className="rotate-[135deg]" />
                          </span>
                        </div>
                      </button>;
              })}
                </div>
              </div>;
        })}

          {/* Other volumes — refined styling */}
          <div className="mt-24 pt-14 relative">
            {/* ornamental divider */}
            <div className="absolute top-0 inset-x-0 flex items-center justify-center gap-4 text-[#c9a84c]">
              <span className="h-px flex-1 max-w-xs bg-gradient-to-r from-transparent to-[#c9a84c]/50" />
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
                  <ellipse cx="12" cy="5.5" rx="1.9" ry="3.4" fill="currentColor" fillOpacity="0.2" />
                  <ellipse cx="12" cy="18.5" rx="1.9" ry="3.4" fill="currentColor" fillOpacity="0.2" />
                  <ellipse cx="5.5" cy="12" rx="3.4" ry="1.9" fill="currentColor" fillOpacity="0.2" />
                  <ellipse cx="18.5" cy="12" rx="3.4" ry="1.9" fill="currentColor" fillOpacity="0.2" />
                  <ellipse cx="7.2" cy="7.2" rx="1.4" ry="2.4" transform="rotate(-45 7.2 7.2)" fill="currentColor" fillOpacity="0.12" />
                  <ellipse cx="16.8" cy="7.2" rx="1.4" ry="2.4" transform="rotate(45 16.8 7.2)" fill="currentColor" fillOpacity="0.12" />
                  <ellipse cx="7.2" cy="16.8" rx="1.4" ry="2.4" transform="rotate(45 7.2 16.8)" fill="currentColor" fillOpacity="0.12" />
                  <ellipse cx="16.8" cy="16.8" rx="1.4" ry="2.4" transform="rotate(-45 16.8 16.8)" fill="currentColor" fillOpacity="0.12" />
                  <circle cx="12" cy="12" r="2" fill="currentColor" />
                </g>
              </svg>
              <span className="h-px flex-1 max-w-xs bg-gradient-to-l from-transparent to-[#c9a84c]/50" />
            </div>

            <div className="text-center mb-10">
              <div className="text-[#8a6416] text-[10px] tracking-[0.55em] uppercase font-bold mb-3">Continue Browsing</div>
              <h3 className="font-display text-4xl lg:text-5xl text-[#1a1310]">
                Other <span className="italic text-[#8a6416]">Collections</span>
              </h3>
              <div className="mt-4 mx-auto w-16 h-px bg-[#c9a84c]" />
            </div>

            <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
              {Object.values(CATEGORY_INFO).filter(c => c.slug !== category).map((c, idx) => {
              const CI = ICON[c.slug];
              return <Link key={c.slug} to="/gallery/$category" params={{
                category: c.slug
              }} className="reveal group relative block overflow-hidden rounded-xl ring-1 ring-[#c9a84c]/40 hover:ring-[#8a6416]/80 transition-all duration-500 hover:-translate-y-1.5 shadow-[0_20px_50px_-25px_rgba(138,100,22,0.35)] hover:shadow-[0_40px_80px_-30px_rgba(138,100,22,0.55)]" style={{
                transitionDelay: `${idx * 100}ms`
              }}>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img src={c.images[0].src} alt={c.label} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1600ms] group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
                      {/* corner floral brackets */}
                      <div className="pointer-events-none absolute inset-4 rounded-[1.15rem] border border-[#e6c785]/35 group-hover:border-[#e6c785]/70 transition-colors" />
                      <div className="pointer-events-none absolute top-2 left-2 w-10 h-10 border-t border-l border-[#e6c785]/60" />
                      <div className="pointer-events-none absolute top-2 right-2 w-10 h-10 border-t border-r border-[#e6c785]/60" />
                      <div className="pointer-events-none absolute bottom-2 left-2 w-10 h-10 border-b border-l border-[#e6c785]/60" />
                      <div className="pointer-events-none absolute bottom-2 right-2 w-10 h-10 border-b border-r border-[#e6c785]/60" />

                      {/* volume badge top */}
                      <div className="absolute top-5 left-5 flex items-center gap-2 rounded-full bg-black/50 backdrop-blur-md px-3.5 py-1.5 ring-1 ring-[#e6c785]/40">
                        <CI size={12} className="text-[#e6c785]" strokeWidth={2} />
                        <span className="text-[9px] tracking-[0.45em] uppercase font-bold text-[#e6c785]">{c.kicker}</span>
                      </div>
                      <div className="absolute top-5 right-5 rounded-full bg-white/95 backdrop-blur-md px-3 py-1 ring-1 ring-[#c9a84c]/50 text-[9px] tracking-[0.35em] uppercase font-bold text-[#1a1310]">
                        {c.images.length} Frames
                      </div>

                      <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                        <div className="font-display text-3xl lg:text-4xl italic leading-none mb-2">{c.label}</div>
                        <p className="font-serif text-sm text-white/75 line-clamp-1 max-w-md">{c.desc}</p>
                        <div className="mt-4 inline-flex items-center gap-3 rounded-full bg-[#e6c785]/95 px-4 py-2 text-[#1a1310] shadow-lg opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                          <span className="text-[9px] tracking-[0.4em] uppercase font-bold">Open Collection</span>
                          <span className="w-6 h-6 rounded-full bg-[#1a1310] text-[#e6c785] flex items-center justify-center">
                            <ArrowLeft size={12} className="rotate-[135deg]" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>;
            })}
            </div>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightbox !== null && <div className="fixed inset-0 z-[90] bg-black/97 backdrop-blur-xl flex flex-col">
          <div className="flex items-center justify-between gap-3 px-4 lg:px-8 py-4 border-b border-[#e6c785]/20">
            <div className="flex items-center gap-3 text-[#e6c785]">
              <Camera size={16} />
              <span className="text-[10px] tracking-[0.4em] uppercase font-bold">
                {info.label} · {String(lightbox + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setZoom(z => Math.max(1, z - 0.25))} aria-label="Zoom out" className="w-10 h-10 rounded-full bg-black/60 border border-[#e6c785]/40 text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition flex items-center justify-center"><ZoomOut size={16} /></button>
              <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-[#e6c785] w-12 text-center">{Math.round(zoom * 100)}%</span>
              <button onClick={() => setZoom(z => Math.min(4, z + 0.25))} aria-label="Zoom in" className="w-10 h-10 rounded-full bg-black/60 border border-[#e6c785]/40 text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition flex items-center justify-center"><ZoomIn size={16} /></button>
              <button onClick={reset} aria-label="Reset" className="w-10 h-10 rounded-full bg-black/60 border border-[#e6c785]/40 text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition flex items-center justify-center"><RotateCcw size={15} /></button>
              <button onClick={() => setLightbox(null)} aria-label="Close" className="ml-2 w-10 h-10 rounded-full bg-black/60 border border-[#e6c785]/40 text-[#e6c785] hover:bg-red-500 hover:text-white hover:border-red-500 transition flex items-center justify-center"><X size={18} /></button>
            </div>
          </div>

          <div className="relative flex-1 overflow-hidden select-none">
            <button onClick={() => step(-1)} aria-label="Previous" className="absolute left-3 lg:left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-black/60 border border-[#e6c785]/40 text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition flex items-center justify-center"><ChevronLeft size={22} /></button>
            <button onClick={() => step(1)} aria-label="Next" className="absolute right-3 lg:right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-black/60 border border-[#e6c785]/40 text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition flex items-center justify-center"><ChevronRight size={22} /></button>
            <div className="absolute inset-0 flex items-center justify-center p-4" onWheel={e => setZoom(z => Math.min(4, Math.max(1, z + (e.deltaY < 0 ? 0.15 : -0.15))))} onDoubleClick={() => setZoom(z => z > 1 ? 1 : 2)} style={{
          cursor: zoom > 1 ? "grab" : "zoom-in"
        }}>
              <img src={images[lightbox].src} alt={images[lightbox].title} draggable={false} className="max-w-full max-h-full object-contain transition-transform duration-200 will-change-transform" style={{
            transform: `translate(${off.x}px, ${off.y}px) scale(${zoom})`
          }} onMouseDown={e => {
            if (zoom <= 1) return;
            const start = {
              x: e.clientX,
              y: e.clientY,
              ox: off.x,
              oy: off.y
            };
            const move = ev => setOff({
              x: start.ox + (ev.clientX - start.x),
              y: start.oy + (ev.clientY - start.y)
            });
            const up = () => {
              window.removeEventListener("mousemove", move);
              window.removeEventListener("mouseup", up);
            };
            window.addEventListener("mousemove", move);
            window.addEventListener("mouseup", up);
          }} />
            </div>
          </div>

          <div className="border-t border-[#e6c785]/20 px-4 lg:px-8 py-3">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-display text-xl italic text-[#e6c785]">{images[lightbox].title}</div>
                <div className="font-serif text-sm text-[#d9c9a8] mt-0.5">{images[lightbox].caption}</div>
              </div>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {images.map((t, ti) => <button key={ti} onClick={() => openAt(ti)} aria-label={`Frame ${ti + 1}`} className={`relative flex-shrink-0 w-16 h-16 rounded-md overflow-hidden ring-1 transition ${ti === lightbox ? "ring-2 ring-[#e6c785] scale-105" : "ring-[#e6c785]/25 opacity-60 hover:opacity-100"}`}>
                  <img src={t.src} alt="" className="absolute inset-0 w-full h-full object-cover" />
                </button>)}
            </div>
          </div>
        </div>}

      <SiteFooter />
    </div>;
}