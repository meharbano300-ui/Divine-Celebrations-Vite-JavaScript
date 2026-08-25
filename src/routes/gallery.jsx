import { createFileRoute, Link, Outlet, useMatches, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart, Cake, Baby, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import cutoutRoses from "@/assets/cutout-roses.png";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { FloralOrn } from "@/components/site/FloralOrn";
import { useRevealOnScroll } from "@/components/site/useReveal";
import { CATEGORY_INFO, BIRTHDAY_IMAGES, WEDDING_IMAGES, BABY_IMAGES } from "@/lib/gallery-data";
export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [{
      title: "Gallery — Divine Celebration Atelier"
    }, {
      name: "description",
      content: "A curated archive of birthdays, weddings, and baby showers styled by the Divine Celebration."
    }, {
      property: "og:title",
      content: "Gallery — Divine Celebration"
    }, {
      property: "og:description",
      content: "Birthdays, weddings, baby showers — the Divine archive."
    }]
  }),
  component: GalleryLayout
});
function GalleryLayout() {
  const matches = useMatches();
  const isChild = matches.some(m => m.routeId === "/gallery/$category");
  if (isChild) return <Outlet />;
  return <GalleryIndex />;
}

/* ---------- SLIDES ---------- */

const SLIDES = [{
  slug: "birthdays",
  kicker: "Volume II · Birthdays",
  title: "A birthday",
  italic: "worth remembering.",
  tagline: "Milestone nights styled to the last sparkler.",
  paragraph: "Chandelier-lit dinners, gold balloon skies, pink neon walls and cakes crowned in fresh peonies.",
  image: BIRTHDAY_IMAGES[0].src,
  accent: "#f3b6d0"
}, {
  slug: "weddings",
  kicker: "Volume I · Weddings",
  title: "A wedding",
  italic: "written in gold.",
  tagline: "Ceremonies staged like private cathedrals.",
  paragraph: "Ivory garden roses, three-tier cakes dressed in peonies, long candlelit tables and rose arbors.",
  image: WEDDING_IMAGES[0].src,
  accent: "#e6c785"
}, {
  slug: "baby-showers",
  kicker: "Volume III · Baby Showers",
  title: "A little arrival,",
  italic: "grandly received.",
  tagline: "Soft canopies for the softest guest of honour.",
  paragraph: "Peony arches, tulle canopies, fondant booties on sky-blue tiers — an editorial welcome.",
  image: BABY_IMAGES[0].src,
  accent: "#b8d8f0"
}];
const CAT_ICON = {
  weddings: Heart,
  birthdays: Cake,
  "baby-showers": Baby
};

/* ---------- TYPEWRITER WORD (loops: types then erases) ---------- */
function TypewriterWord({
  word,
  className = ""
}) {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState("typing");
  useEffect(() => {
    let t;
    if (phase === "typing") {
      if (text.length < word.length) {
        t = window.setTimeout(() => setText(word.slice(0, text.length + 1)), 110);
      } else {
        t = window.setTimeout(() => setPhase("hold"), 1400);
      }
    } else if (phase === "hold") {
      t = window.setTimeout(() => setPhase("erasing"), 400);
    } else if (phase === "erasing") {
      if (text.length > 0) {
        t = window.setTimeout(() => setText(word.slice(0, text.length - 1)), 60);
      } else {
        t = window.setTimeout(() => setPhase("pause"), 500);
      }
    } else {
      t = window.setTimeout(() => setPhase("typing"), 300);
    }
    return () => window.clearTimeout(t);
  }, [text, phase, word]);
  return <span className={className}>
      {text}
      <span className="inline-block w-[2px] h-[0.9em] align-middle bg-current ml-1 animate-pulse" aria-hidden />
    </span>;
}

/* ---------- SLIDER ---------- */
function HeroCarousel() {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(null);
  const [paused, setPaused] = useState(false);
  const n = SLIDES.length;
  const navigate = useNavigate();
  const goTo = next => {
    setPrev(p => {
      // set prev to current i by using functional form via closure
      return i;
    });
    setI((next % n + n) % n);
    window.setTimeout(() => setPrev(null), 1200);
  };

  // Auto-advance — always uses fresh state
  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => {
      setPrev(i);
      setI(v => (v + 1) % n);
      window.setTimeout(() => setPrev(null), 1200);
    }, 3200);
    return () => window.clearTimeout(id);
  }, [i, paused, n]);
  const slide = SLIDES[i];
  return <section className="relative min-h-[78vh] w-full overflow-hidden bg-[#0b0806] flex items-center" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* Slides stack */}
      {SLIDES.map((s, idx) => {
      let state = "next";
      if (idx === i) state = "current";else if (idx === prev) state = "prev";
      const translate = state === "current" ? "translate-x-0" : state === "prev" ? "-translate-x-full" : "translate-x-full";
      return <div key={idx} aria-hidden={state !== "current"} className={`absolute inset-0 transition-transform duration-[1100ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${translate}`}>
            <div className="absolute inset-0 overflow-hidden">
              <img src={s.image} alt={s.title} className={`absolute inset-0 w-full h-full object-cover ${state === "current" ? "animate-kenburns" : ""}`} />
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/85" />
              <div className="absolute inset-0 mix-blend-soft-light opacity-70" style={{
            background: `radial-gradient(60% 60% at 50% 40%, ${s.accent}55 0%, transparent 70%)`
          }} />
            </div>

            {/* Overlay content */}
            <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 lg:px-24 text-white">
              <div className="max-w-3xl">
                {/* Kicker with ornament — animates in with slide */}
                <div className={`flex items-center gap-3 text-[10px] tracking-[0.6em] uppercase font-bold mb-6 ${state === "current" ? "animate-slide-up" : "opacity-0"}`} style={{
              color: s.accent,
              animationDelay: "0.2s"
            }}>
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0 text-[#8a6416]" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                      <ellipse cx="12" cy="5.5" rx="1.9" ry="3.4" fill="currentColor" fillOpacity="0.35" />
                      <ellipse cx="12" cy="18.5" rx="1.9" ry="3.4" fill="currentColor" fillOpacity="0.35" />
                      <ellipse cx="5.5" cy="12" rx="3.4" ry="1.9" fill="currentColor" fillOpacity="0.35" />
                      <ellipse cx="18.5" cy="12" rx="3.4" ry="1.9" fill="currentColor" fillOpacity="0.35" />
                      <circle cx="12" cy="12" r="2" fill="currentColor" />
                    </g>
                  </svg>
                  <span>{s.kicker}</span>
                </div>

                {/* Title — word by word reveal */}
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight">
                  <span className="block overflow-hidden">
                    <span className={`inline-block ${state === "current" ? "animate-word-rise" : "opacity-0 translate-y-full"}`} style={{
                  animationDelay: "0.4s"
                }}>
                      {s.title}
                    </span>
                  </span>
                  <span className="block overflow-hidden">
                    <span className={`inline-block italic ${state === "current" ? "animate-word-rise" : "opacity-0 translate-y-full"}`} style={{
                  animationDelay: "0.6s",
                  background: `linear-gradient(90deg, ${s.accent} 0%, #fff5d1 50%, ${s.accent} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text"
                }}>
                      {s.italic}
                    </span>
                  </span>
                </h1>

                {/* Tagline */}
                <p className={`mt-5 font-serif text-base sm:text-lg text-[#f3e8c8] italic max-w-xl ${state === "current" ? "animate-slide-up" : "opacity-0"}`} style={{
              animationDelay: "0.8s"
            }}>
                  {s.tagline}
                </p>

                {/* CTA — creative gilded button */}
                <div className={`mt-8 ${state === "current" ? "animate-slide-up" : "opacity-0"}`} style={{
              animationDelay: "1s"
            }}>
                  <button type="button" onClick={() => navigate({
                to: "/gallery/$category",
                params: {
                  category: s.slug
                }
              })} className="group relative inline-flex items-center gap-5 pl-3 pr-4 py-2 rounded-xl bg-black/35 backdrop-blur-md ring-1 ring-white/25 hover:ring-[#e6c785] transition-all duration-500 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] hover:shadow-[0_25px_70px_-15px_rgba(230,199,133,0.55)] cursor-pointer border-r-2 border-b-2 border-[#e6c785]/70" style={{
                ["--acc"]: s.accent,
                boxShadow: "inset -1px -1px 0 0 rgba(230,199,133,0.35), 0 20px 60px -20px rgba(0,0,0,0.8)"
              }}>
                    {/* outer double border accent on right & bottom */}
                    <span aria-hidden className="pointer-events-none absolute -right-1.5 -bottom-1.5 rounded-xl border-r-2 border-b-2 border-[#e6c785]/50" style={{
                  top: 4,
                  left: 4
                }} />
                    {/* animated gilded orb */}
                    <span className="relative flex items-center justify-center w-12 h-12 rounded-lg overflow-hidden shrink-0" style={{
                  background: `linear-gradient(135deg, ${s.accent}, #fff5d1 50%, ${s.accent})`
                }}>
                      <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_30%_30%,#ffffffcc,transparent_60%)]" />
                      <ArrowUpRight size={18} className="relative text-[#1a1310] transition-transform duration-500 group-hover:rotate-45" strokeWidth={2.4} />
                    </span>
                    <span className="pr-8 flex flex-col items-start leading-none">
                      <span className="text-[9px] tracking-[0.45em] uppercase font-bold text-white/60">Enter</span>
                      <span className="mt-1 font-display italic text-lg text-white group-hover:text-[color:var(--acc)] transition-colors">
                        the collection
                      </span>
                    </span>
                    {/* subtle sweep */}
                    <span className="pointer-events-none absolute inset-0 rounded-xl overflow-hidden">
                      <span className="absolute -inset-y-2 -left-1/2 w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100 group-hover:left-full transition-all duration-1000 ease-out" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>;
    })}

      {/* Bottom chrome: dots + arrows (no progress bar, no numeral, no "next" tag) */}
      <div className="absolute bottom-0 inset-x-0 z-20">
        <div className="flex items-center justify-between gap-6 px-6 sm:px-12 lg:px-24 py-6 text-white">
          <div className="flex items-center gap-2.5">
            {SLIDES.map((_, idx) => <button key={idx} onClick={() => goTo(idx)} aria-label={`Slide ${idx + 1}`} className={`h-1.5 rounded-full transition-all ${idx === i ? "w-12 bg-[#e6c785]" : "w-4 bg-white/30 hover:bg-white/60"}`} />)}
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => goTo(i - 1)} aria-label="Previous" className="w-11 h-11 rounded-full border border-white/30 hover:border-[#e6c785] hover:bg-[#e6c785] hover:text-black transition flex items-center justify-center">
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => goTo(i + 1)} aria-label="Next" className="w-11 h-11 rounded-full border border-white/30 hover:border-[#e6c785] hover:bg-[#e6c785] hover:text-black transition flex items-center justify-center">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>;
}

/* ---------- CATEGORY BOXES ---------- */
function CategoryVolumes() {
  const order = ["birthdays", "weddings", "baby-showers"];
  return <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
      {order.map((slug, idx) => {
      const c = CATEGORY_INFO[slug];
      const Icon = CAT_ICON[slug];
      const cover = c.images[0].src;
      const peek1 = c.images[1]?.src;
      const peek2 = c.images[2]?.src;
      return <Link key={slug} to="/gallery/$category" params={{
        category: slug
      }} className="reveal group relative block" style={{
        transitionDelay: `${idx * 120}ms`
      }}>
            <div className="relative rounded-xl overflow-hidden ring-1 ring-[#c9a84c]/40 group-hover:ring-[#8a6416]/80 shadow-[0_30px_60px_-25px_rgba(138,100,22,0.35)] transition-all duration-700 group-hover:-translate-y-2 group-hover:shadow-[0_50px_90px_-25px_rgba(138,100,22,0.55)]">
              <div className="relative aspect-[5/5.3] overflow-hidden bg-black">
                <img src={cover} alt={c.label} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />
                <div className="pointer-events-none absolute inset-4 rounded-[1.15rem] border border-[#e6c785]/40 group-hover:border-[#e6c785]/80 transition-colors" />
                <div className="pointer-events-none absolute -top-1 -left-1 w-16 h-16 border-t-2 border-l-2 border-[#e6c785]/50 rounded-tl-[1.5rem]" />
                <div className="pointer-events-none absolute -top-1 -right-1 w-16 h-16 border-t-2 border-r-2 border-[#e6c785]/50 rounded-tr-[1.5rem]" />
                <div className="pointer-events-none absolute -bottom-1 -left-1 w-16 h-16 border-b-2 border-l-2 border-[#e6c785]/50 rounded-bl-[1.5rem]" />
                <div className="pointer-events-none absolute -bottom-1 -right-1 w-16 h-16 border-b-2 border-r-2 border-[#e6c785]/50 rounded-br-[1.5rem]" />

                <div className="absolute top-6 left-6 flex items-center gap-2 rounded-full bg-black/60 backdrop-blur-md px-4 py-2 ring-1 ring-[#e6c785]/40">
                  <Icon size={13} className="text-[#e6c785]" strokeWidth={2} />
                  <span className="text-[10px] tracking-[0.45em] uppercase font-bold text-[#e6c785]">{c.kicker}</span>
                </div>

                <div className="absolute top-6 right-6 rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1.5 ring-1 ring-[#c9a84c]/50 shadow">
                  <span className="text-[9px] tracking-[0.35em] uppercase font-bold text-[#1a1310]">
                    {Math.min(c.images.length, 8)} Frames
                  </span>
                </div>

                <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3 opacity-0 translate-x-6 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-700 delay-100">
                  {peek1 && <div className="w-16 h-20 rounded-lg overflow-hidden ring-1 ring-[#e6c785]/60 shadow-xl">
                      <img src={peek1} alt="" className="w-full h-full object-cover" />
                    </div>}
                  {peek2 && <div className="w-16 h-20 rounded-lg overflow-hidden ring-1 ring-[#e6c785]/60 shadow-xl">
                      <img src={peek2} alt="" className="w-full h-full object-cover" />
                    </div>}
                </div>

                <div className="absolute bottom-0 inset-x-0 p-7 text-white">
                  <div className="text-[10px] tracking-[0.5em] uppercase font-bold text-[#e6c785] mb-2">
                    Enter the archive
                  </div>
                  <div className="font-display text-4xl lg:text-5xl leading-[1] mb-3">
                    {c.label}
                  </div>
                  <p className="font-serif text-sm text-white/80 leading-relaxed line-clamp-2 max-w-xs">
                    {c.desc}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-3 pt-4 border-t border-[#e6c785]/30 w-full max-w-[240px]">
                    <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-[#e6c785]">
                      Open collection
                    </span>
                    <ArrowUpRight size={16} className="text-[#e6c785] transition-transform group-hover:rotate-45" />
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-3 font-display text-8xl italic text-[#c9a84c]/25 group-hover:text-[#c9a84c]/60 transition-colors pointer-events-none select-none">
              0{idx + 1}
            </div>
          </Link>;
    })}
    </div>;
}

/* ---------- MAIN PAGE ---------- */

/* ---------- ATELIER SIGNATURE (little section under the 3 boxes) ---------- */
function AtelierSignature() {
  return <div className="reveal mt-20 lg:mt-24">
      <div className="relative mx-auto max-w-4xl">
        {/* floating florals — on top of the card, at top-left and bottom-right */}
        <img src={cutoutRoses} alt="" aria-hidden="true" className="pointer-events-none select-none absolute z-20 -top-14 -left-10 w-40 lg:w-52 rotate-[-14deg] opacity-95 drop-shadow-[0_20px_25px_rgba(138,100,22,0.35)]" />
        <img src={cutoutRoses} alt="" aria-hidden="true" className="pointer-events-none select-none absolute z-20 -bottom-14 -right-10 w-40 lg:w-52 rotate-[160deg] scale-x-[-1] opacity-95 drop-shadow-[0_20px_25px_rgba(138,100,22,0.35)]" />

        {/* invitation ticket */}
        <div className="relative bg-[#fbf4de] text-[#1a1310] px-8 sm:px-12 lg:px-16 py-10 lg:py-12 shadow-[0_40px_80px_-40px_rgba(138,100,22,0.45)]" style={{
        clipPath: "polygon(0 12px, 12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px))"
      }}>
          {/* inner double frame */}
          <div className="pointer-events-none absolute inset-3 border border-[#c9a84c]/50" />
          <div className="pointer-events-none absolute inset-[14px] border border-[#c9a84c]/25" />

          {/* perforation dots on the sides */}
          <div className="pointer-events-none absolute left-[-6px] top-1/2 -translate-y-1/2 flex flex-col gap-2">
            {Array.from({
            length: 7
          }).map((_, i) => <span key={i} className="w-3 h-3 rounded-full bg-white ring-1 ring-[#c9a84c]/40" />)}
          </div>
          <div className="pointer-events-none absolute right-[-6px] top-1/2 -translate-y-1/2 flex flex-col gap-2">
            {Array.from({
            length: 7
          }).map((_, i) => <span key={i} className="w-3 h-3 rounded-full bg-white ring-1 ring-[#c9a84c]/40" />)}
          </div>

          <div className="relative text-center">
            {/* top ornament */}
            <div className="flex items-center justify-center gap-3 text-[#8a6416] text-[10px] tracking-[0.55em] uppercase font-bold mb-5">
              <span>Divine Celebration</span>
            </div>

            {/* monogram */}
            <div className="mx-auto mb-6 relative w-16 h-16 flex items-center justify-center">
              <span className="absolute inset-0 rounded-full border border-[#c9a84c]/60" />
              <span className="absolute inset-1.5 rounded-full border border-[#c9a84c]/30" />
              <span className="font-display italic text-3xl text-[#8a6416] leading-none">D</span>
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 bg-[#c9a84c]" />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rotate-45 bg-[#c9a84c]" />
            </div>

            {/* headline */}
            <p className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.15]">
              Every celebration <span className="italic text-[#8a6416]">deserves</span>
              <br />
              a story worth reprinting.
            </p>

            {/* signature */}
            <div className="mt-6 flex items-center justify-center text-[#8a6416]">
              <span className="font-display italic text-lg">the Divine Celebration</span>
            </div>

            {/* stamp row */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[10px] tracking-[0.4em] uppercase font-bold text-[#8a6416]">
              <span className="inline-flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-[#c9a84c]" /> Hand-styled</span>
              <span className="inline-flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-[#c9a84c]" /> On-site</span>
              <span className="inline-flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-[#c9a84c]" /> One-of-a-kind</span>
            </div>
          </div>
        </div>
      </div>
    </div>;
}
function GalleryIndex() {
  useRevealOnScroll();
  return <div className="min-h-screen bg-white text-[#1a1310]">
      <SiteHeader />
      <div className="pt-16 lg:pt-24" />

      {/* SLIDER */}
      <HeroCarousel />

      {/* CATEGORIES SECTION */}
      <section className="relative bg-white pt-10 lg:pt-14 pb-20 lg:pb-28 px-4 sm:px-6 lg:px-10 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: "radial-gradient(circle at 20% 20%, #c9a84c 0%, transparent 40%), radial-gradient(circle at 80% 80%, #8a6416 0%, transparent 40%)"
      }} />

        <div className="relative max-w-[1500px] mx-auto">
          <div className="text-center reveal max-w-3xl mx-auto mb-10 lg:mb-14">
            <div className="flex items-center justify-center gap-4 text-[#8a6416] text-[10px] tracking-[0.6em] uppercase font-bold mb-6">
              <FloralOrn side="left" />
              <span>Three Volumes</span>
              <FloralOrn side="right" />
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl leading-[1.02] text-[#1a1310]">
              <span>Choose</span>{" "}
              <span>your</span>{" "}
              <TypewriterWord word="occasion." className="italic gilded-shine text-[#8a6416]" />
            </h2>
            <p className="mt-6 font-serif text-base lg:text-lg text-[#5a4a38] leading-relaxed">
              The Divine archive is organised by celebration. Open a volume to browse every frame photographed on-site
              by our atelier. Nothing staged, nothing generic.
            </p>
            <div className="mt-8 flex items-center justify-center text-[#c9a84c]">
              <span className="text-[10px] tracking-[0.5em] uppercase font-bold">Birthdays · Weddings · Baby Showers</span>
            </div>
          </div>

          <CategoryVolumes />

          <AtelierSignature />
        </div>
      </section>

      <SiteFooter />
    </div>;
}