import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Crown, Heart, Sparkles, Feather, Star, Award, ArrowUpRight, Quote, MapPin, Diamond, Gem, Scissors, Leaf, Flame, Wine, Music2, Camera, CalendarHeart } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { FloralOrn } from "@/components/site/FloralOrn";
import { useRevealOnScroll } from "@/components/site/useReveal";
import { ArtisanFrame } from "@/components/site/ArtisanFrame";
import aboutImg from "@/assets/about.jpg";
import heroChandelier from "@/assets/12.jpg";
import lux1 from "@/assets/lux-1.jpg";
import lux2 from "@/assets/lux-2.jpg";
import lux3 from "@/assets/lux-3.jpg";
import lux4 from "@/assets/lux-4.jpg";
import showcase from "@/assets/showcase.jpg";
import collage1 from "@/assets/collage-1.jpg";
import collage2 from "@/assets/collage-2.jpg";
import collage3 from "@/assets/collage-3.jpg";
import collage4 from "@/assets/collage-4.jpg";
import cutoutPeony from "@/assets/cutout-peony.png";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "About — Divine · Luxury Event House in Atlanta"
    }, {
      name: "description",
      content: "Meet the atelier behind Divine — a Stockbridge, Georgia luxury event house shaping weddings and private affairs with couture florals, drapery and lighting."
    }, {
      property: "og:title",
      content: "About — Divine"
    }, {
      property: "og:description",
      content: "The story, philosophy and hands behind Divine — over a decade of luxury event design in Atlanta."
    }]
  }),
  component: AboutPage
});
const HERO_SLIDES = [aboutImg, heroChandelier, showcase, lux1, lux4, collage1];
const HERO_PHRASES = [{
  title: "A Quiet House",
  italic: "Of Loud Beauty."
}, {
  title: "Fifteen Years",
  italic: "In Full Bloom."
}, {
  title: "Where Silk Meets",
  italic: "Candlelight."
}, {
  title: "Composed By Hand,",
  italic: "Remembered Forever."
}];
function HeroSlider() {
  const [imgIdx, setImgIdx] = useState(0);
  const [phraseIdx, setPhraseIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setImgIdx(i => (i + 1) % HERO_SLIDES.length), 4200);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const t = setInterval(() => setPhraseIdx(i => (i + 1) % HERO_PHRASES.length), 4000);
    return () => clearInterval(t);
  }, []);
  const phrase = HERO_PHRASES[phraseIdx];
  return <section className="relative min-h-screen w-full overflow-hidden bg-black text-white">
      {/* Background slider */}
      {HERO_SLIDES.map((src, i) => <img key={i} src={src} alt="" aria-hidden className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-out ${i === imgIdx ? "opacity-100 animate-hero-zoom" : "opacity-0"}`} />)}
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/70" />
      <div className="absolute inset-6 border border-[#e6c785]/40 pointer-events-none" />
      <div className="absolute inset-10 border border-[#e6c785]/15 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 min-h-screen flex flex-col justify-center pt-32 pb-16">
        <div className="font-freight flex items-center gap-3 text-[#f0d78a] text-[11px] tracking-[0.5em] uppercase mb-6 font-semibold">
          <FloralOrn side="left" dark /> About The House
        </div>

        <h1 className="font-display leading-[0.98] text-[clamp(2.5rem,5.8vw,5.8rem)] max-w-4xl min-h-[9rem] lg:min-h-[13rem]">
          <span key={`t-${phraseIdx}`} className="block text-swap">
            {phrase.title}
          </span>
          <span key={`i-${phraseIdx}`} className="block italic font-bold text-swap" style={{
          color: "#f5deb3",
          textShadow: "0 2px 0 #4a3208, 0 4px 30px rgba(0,0,0,0.9), 0 0 60px rgba(230,199,133,0.5)",
          animationDelay: "0.3s"
        }}>
            {phrase.italic}
          </span>
        </h1>

        <p className="mt-8 max-w-2xl font-serif text-lg lg:text-xl text-[#f5eede] leading-relaxed">
          For over a decade Divine has quietly shaped some of the South's
          most treasured weddings and private affairs.
        </p>

        {/* Slide dots */}
        <div className="mt-10 flex items-center gap-3">
          {HERO_SLIDES.map((_, i) => <button key={i} onClick={() => setImgIdx(i)} aria-label={`Slide ${i + 1}`} className={`h-[3px] transition-all duration-500 ${i === imgIdx ? "w-12 bg-[#e6c785]" : "w-6 bg-[#e6c785]/30"}`} />)}
        </div>
      </div>
    </section>;
}
function FloralBreaker({
  dark = false
}) {
  return <div className={`floral-breaker ${dark ? "on-dark" : ""}`}>
      <span className="fb-line" />
      <svg viewBox="0 0 24 24" className="fb-flower" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5.5" rx="1.9" ry="3.4" fill="currentColor" fillOpacity="0.2" />
          <ellipse cx="12" cy="18.5" rx="1.9" ry="3.4" fill="currentColor" fillOpacity="0.2" />
          <ellipse cx="5.5" cy="12" rx="3.4" ry="1.9" fill="currentColor" fillOpacity="0.2" />
          <ellipse cx="18.5" cy="12" rx="3.4" ry="1.9" fill="currentColor" fillOpacity="0.2" />
          <ellipse cx="7.2" cy="7.2" rx="1.4" ry="2.4" transform="rotate(-45 7.2 7.2)" fill="currentColor" fillOpacity="0.15" />
          <ellipse cx="16.8" cy="7.2" rx="1.4" ry="2.4" transform="rotate(45 16.8 7.2)" fill="currentColor" fillOpacity="0.15" />
          <ellipse cx="7.2" cy="16.8" rx="1.4" ry="2.4" transform="rotate(45 7.2 16.8)" fill="currentColor" fillOpacity="0.15" />
          <ellipse cx="16.8" cy="16.8" rx="1.4" ry="2.4" transform="rotate(-45 16.8 16.8)" fill="currentColor" fillOpacity="0.15" />
          <circle cx="12" cy="12" r="2.4" fill="currentColor" />
        </g>
      </svg>
      <span className="fb-line" />
    </div>;
}
const TESTIMONIALS_DATA = [{
  q: "The room felt like a novel we had already read. Divine knew our story before we told it.",
  n: "Ava & Marcus",
  e: "Ballroom Wedding, 2026",
  icon: Heart
}, {
  q: "Every candle, every stem, every fold of silk — invisible perfection.",
  n: "Olivia P.",
  e: "40th Birthday Atelier",
  icon: Flame
}, {
  q: "Not a single photograph I would edit. From a photographer, the highest praise.",
  n: "Studio Bellamy",
  e: "Editorial partner",
  icon: Camera
}, {
  q: "They composed a room that felt like a hush before a first dance. Unforgettable.",
  n: "Priya & Elan",
  e: "Garden Reception, 2026",
  icon: Diamond
}, {
  q: "White glove from the first sketch to the last cleared candle. Nothing was ours to worry about.",
  n: "The Whitmore Family",
  e: "50th Anniversary",
  icon: Crown
}, {
  q: "Fifteen years of taste, poured into a single evening. Our guests still speak of it.",
  n: "Renée & James",
  e: "Estate Wedding, 2026",
  icon: Sparkles
}];
function TestimonialsPager() {
  const perPage = 3;
  const pages = Math.ceil(TESTIMONIALS_DATA.length / perPage);
  const [page, setPage] = useState(0);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const t = setInterval(() => {
      // fade out, swap, fade in
      setVisible(false);
      setTimeout(() => {
        setPage(p => (p + 1) % pages);
        setVisible(true);
      }, 450);
    }, 5000);
    return () => clearInterval(t);
  }, [pages]);
  const current = TESTIMONIALS_DATA.slice(page * perPage, page * perPage + perPage);
  return <div>
      <div className={`grid md:grid-cols-3 gap-6 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`} key={page}>
        {current.map((t, i) => <div key={`${page}-${i}`} className="group relative overflow-hidden rounded-[1.15rem] bg-gradient-to-br from-[#faf7f0] via-white to-[#faf7f0] pt-8 px-6 pb-6 shadow-[0_18px_45px_-30px_rgba(74,50,8,0.4)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_55px_-28px_rgba(74,50,8,0.5)]" style={{
        animation: `slide-in-up 0.6s cubic-bezier(0.2,0.7,0.2,1) ${i * 120}ms both`
      }}>
            {/* top accent bar */}
            <span className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#4a3208] via-[#e6c785] to-[#4a3208]" />
            {/* oversized watermark quote */}
            <Quote className="pointer-events-none absolute -top-2 right-3 text-[#8a6416]/10 transition-transform duration-500 group-hover:scale-110" size={90} strokeWidth={1} fill="currentColor" />

            <p className="relative mt-1 font-serif italic text-[15px] text-[#050505] leading-relaxed min-h-[5.5rem]">&ldquo;{t.q}&rdquo;</p>

            <div className="mt-4 flex items-center gap-3 border-t border-[#8a6416]/20 pt-4">
              <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4a3208] to-[#8a6416] flex items-center justify-center shrink-0 shadow-inner">
                <t.icon className="text-[#f5deb3]" size={15} strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <div className="font-display text-base text-[#050505] leading-tight truncate">{t.n}</div>
                <div className="text-[9px] tracking-[0.3em] uppercase text-[#4a3208] font-bold truncate">{t.e}</div>
              </div>
              <div className="ml-auto flex flex-col items-end gap-1">
                <div className="flex gap-0.5">
                  {Array.from({
                length: 5
              }).map((_, k) => <Star key={k} size={10} className="fill-[#8a6416] text-[#8a6416]" />)}
                </div>
              </div>
            </div>
          </div>)}
      </div>

      {/* page indicators */}
      <div className="mt-10 flex items-center justify-center gap-3">
        {Array.from({
        length: pages
      }).map((_, i) => <button key={i} onClick={() => {
        setVisible(false);
        setTimeout(() => {
          setPage(i);
          setVisible(true);
        }, 300);
      }} aria-label={`Testimonial page ${i + 1}`} className={`h-[3px] transition-all duration-500 ${i === page ? "w-14 bg-[#4a3208]" : "w-6 bg-[#8a6416]/30 hover:bg-[#8a6416]/60"}`} />)}
      </div>
    </div>;
}
function AboutPage() {
  useRevealOnScroll();
  return <div className="min-h-screen bg-white text-[#0a0a0a] overflow-x-clip">
      <SiteHeader />

      <HeroSlider />

      {/* SECTION 1 — Our Story */}
      <section className="relative py-24 px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="reveal from-left lg:col-span-6 relative min-h-[560px] group">
            <ArtisanFrame variant="leaf" side="left" className="h-full min-h-[560px]">
              <img src={lux1} alt="Divine Celebration" className="absolute inset-0 w-full h-full object-cover animate-ken transition-transform duration-[1400ms] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/40" />
              <div className="absolute top-8 right-12 px-4 py-2 bg-black/60 backdrop-blur-sm border border-[#e6c785]/40 text-[#e6c785] text-[10px] tracking-[0.4em] uppercase font-semibold float-gentle">
                <Sparkles size={12} className="inline mr-2" /> Since 2026
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-[#e6c785]/40 flex items-center justify-center bg-black/30 backdrop-blur-sm animate-pulse-ring">
                <div className="text-center text-[#f5deb3]">
                  <div className="font-display text-4xl leading-none">15</div>
                  <div className="mt-1 text-[9px] tracking-[0.35em] uppercase">Years</div>
                </div>
              </div>
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                <div className="text-[10px] tracking-[0.5em] uppercase font-semibold text-[#e6c785]">Est. 2026</div>
                <div className="font-display text-2xl">Stockbridge, GA</div>
              </div>
            </ArtisanFrame>
          </div>
          <div className="reveal from-right lg:col-span-6">
            <div className="flex items-center gap-3 text-[#4a3208] text-[11px] tracking-[0.5em] uppercase mb-5 font-bold">
              <FloralOrn side="left" /> What We Do
            </div>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight text-[#050505]">
              An event styling &amp; rental house in <span className="italic text-gold-grad">Stockbridge</span>.
            </h2>
            <p className="mt-6 font-serif text-lg text-[#1a1410] leading-relaxed">
              We are an event styling and rental company located in Stockbridge, Georgia, serving clients throughout the state and surrounding areas. We offer custom décor, lighting and more for weddings, birthdays, corporate events or any celebration.
            </p>
            <p className="mt-4 font-serif text-lg text-[#1a1410] leading-relaxed">
              Whether your event is large, small, traditional or cutting edge, with our 15 years of professional design experience, we are sure to exceed your expectations. From our large range of products and décor, to our dependable support staff, our creative design and eye for detail will turn your event into an unforgettable experience for both you and your guests.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {[{
              icon: Scissors,
              l: "By hand"
            }, {
              icon: Leaf,
              l: "Fresh daily"
            }, {
              icon: Gem,
              l: "Heirloom"
            }].map(x => <div key={x.l} className="border border-[#8a6416]/30 p-4 text-center bg-[#faf7f0]/60 hover-lift">
                  <x.icon size={22} className="mx-auto text-[#6b4a0e]" strokeWidth={1.4} />
                  <div className="mt-2 text-[10px] tracking-[0.3em] uppercase font-bold text-[#4a3208]">{x.l}</div>
                </div>)}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION — PARALLAX: fixed dark bg, white box scrolling over */}
      <section className="relative parallax-fixed py-14 px-6 lg:px-16" style={{
      backgroundImage: `linear-gradient(rgba(5,5,5,0.55), rgba(5,5,5,0.55)), url(${showcase})`
    }}>
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/40 via-transparent to-black/40" />
        <div className="relative max-w-6xl mx-auto">
          <div className="reveal bg-white text-[#050505] gold-frame relative p-5 lg:p-8 shadow-[0_60px_140px_-40px_rgba(0,0,0,0.75)]">
            <div className="flex items-center gap-3 text-[#4a3208] text-[10px] tracking-[0.5em] uppercase mb-3 font-bold">
              <FloralOrn side="left" /> A Night In The Room
            </div>
            <h2 className="font-display text-3xl lg:text-4xl leading-tight">
              The candles are lit at <span className="italic text-gold-grad">6:47.</span>
            </h2>
            <p className="mt-3 font-serif text-base text-[#1a1410] leading-relaxed max-w-2xl">
              While the world outside stands still, our atelier moves. Silks are pressed, tapers trimmed, stems cut once more.
            </p>

            <div className="mt-5 grid md:grid-cols-4 gap-3">

              {[{
              icon: Flame,
              t: "1,240",
              l: "Candles lit"
            }, {
              icon: Wine,
              t: "84",
              l: "Charger settings"
            }, {
              icon: Music2,
              t: "6:47pm",
              l: "First taper"
            }, {
              icon: Camera,
              t: "12min",
              l: "Before doors"
            }].map((s, i) => <div key={s.l} className="reveal border border-[#8a6416]/40 bg-[#faf7f0] p-3 text-center hover-lift" style={{
              transitionDelay: `${i * 100}ms`
            }}>
                  <s.icon size={16} className="mx-auto text-[#6b4a0e]" strokeWidth={1.4} />
                  <div className="mt-1.5 font-display text-xl text-gold-grad leading-none">{s.t}</div>
                  <div className="mt-1 text-[9px] tracking-[0.4em] uppercase font-bold text-[#4a3208]">{s.l}</div>
                </div>)}
            </div>

            <div className="mt-6 grid md:grid-cols-2 gap-5">
              {[{
              src: collage3,
              tag: "Silks pressed",
              time: "6:12pm"
            }, {
              src: collage2,
              tag: "Final taper",
              time: "6:47pm"
            }].map((m, i) => <div key={i} className="reveal group relative aspect-[16/9] overflow-hidden rounded-[1.25rem] bg-black shadow-[0_30px_60px_-30px_rgba(74,50,8,0.6)] ring-1 ring-[#8a6416]/40" style={{
              transitionDelay: `${i * 150}ms`
            }}>
                  <img src={m.src} alt="Atelier moment" loading="lazy" className="absolute inset-0 w-full h-full object-cover animate-ken transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  {/* inner traced frame */}
                  <div className="pointer-events-none absolute inset-3 rounded-[0.9rem] border border-[#e6c785]/45" />
                  {/* corner index chip */}
                  <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 backdrop-blur-md border border-[#e6c785]/40">
                    <span className="font-display text-sm text-[#f5deb3] leading-none">0{i + 1}</span>
                    <span className="h-3 w-px bg-[#e6c785]/50" />
                    <span className="text-[8px] tracking-[0.35em] uppercase font-bold text-[#e6c785]">{m.time}</span>
                  </div>
                  {/* Circular gold rotating badge — top right (matches services page circles) */}
                  <div className="absolute top-3 right-3 w-14 h-14 z-[3]">
                    <div className="absolute inset-0 rounded-full bg-black/55 backdrop-blur-md border border-[#e6c785]/50 shadow-[0_10px_25px_-10px_rgba(0,0,0,0.6)]" />
                    <div className="animate-spin-slow absolute inset-0">
                      <svg viewBox="0 0 100 100" className="w-full h-full">
                        <defs><path id={`aboutBadge-${i}`} d="M50,50 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0" /></defs>
                        <text className="font-display" fill="#e6c785" fontSize="9.5" letterSpacing="2.4">
                          <textPath href={`#aboutBadge-${i}`}>DIVIN  •  ATELIER  •  ATL  •</textPath>
                        </text>
                      </svg>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="text-[#e6c785]" size={14} strokeWidth={1.6} />
                    </div>
                  </div>
                  {/* caption bar */}
                  <div className="absolute bottom-0 inset-x-0 p-4 translate-y-1 opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="h-px w-10 bg-gradient-to-r from-[#e6c785] to-transparent" />
                    <div className="mt-2 font-editorial italic text-[15px] text-[#f5eede]">{m.tag}</div>
                  </div>
                </div>)}
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3 — Founder */}
      <section className="relative py-24 px-6 lg:px-16 max-w-7xl mx-auto">
        {/* soft decorative rules */}
        <div className="pointer-events-none absolute left-0 top-24 h-px w-24 bg-gradient-to-r from-[#8a6416]/60 to-transparent" />
        <div className="pointer-events-none absolute right-0 bottom-24 h-px w-24 bg-gradient-to-l from-[#8a6416]/60 to-transparent" />

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1 lg:min-h-[620px] flex flex-col justify-center">
            <div className="reveal flex items-center gap-3 text-[#4a3208] text-[11px] tracking-[0.5em] uppercase mb-5 font-bold">
              <FloralOrn side="left" /> The Founder
            </div>
            {/* heading: slide left → right */}
            <h2 className="reveal font-display text-4xl lg:text-5xl leading-tight text-[#050505]">
              <span className="heading-slide-lr block">A <span className="italic text-gold-grad">florist&apos;s hands</span>,</span>
              <span className="heading-slide-lr block" style={{
              animationDelay: "0.25s"
            }}>
                a <span className="italic text-gold-grad">director&apos;s eye</span>.
              </span>
            </h2>
            {/* text: slides in from the left just after the heading */}
            <div className="reveal from-left" style={{
            animationDelay: "0.7s"
          }}>
              <p className="mt-6 font-serif text-lg text-[#1a1410] leading-relaxed">
                Our creativity and attention to detail is what we are most known for. From consultation to delivery and everything in between, your event is sure to be divine. Our mission is to offer a smooth and positive rental and design experience. There are so many reasons to celebrate, tell a story, divinely your own. We will bring your vision.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3 font-serif text-[#1a1410]">
                {[{
                icon: Star,
                t: "Featured, Southern Bride, 2026"
              }, {
                icon: Award,
                t: "Wedding Wire Couples’ Choice, 5 years running"
              }, {
                icon: MapPin,
                t: "Design residencies, Paris & Charleston"
              }, {
                icon: CalendarHeart,
                t: "820+ celebrations composed"
              }].map(x => <div key={x.t} className="group flex items-center gap-3 border-l-2 border-[#8a6416]/40 pl-4 py-2 bg-[#faf7f0]/40 hover:border-[#8a6416] hover:bg-[#faf7f0] transition-colors">
                    <span className="w-8 h-8 rounded-full border border-[#8a6416]/50 flex items-center justify-center bg-white shrink-0">
                      <x.icon size={14} className="text-[#6b4a0e]" strokeWidth={1.6} />
                    </span>
                    <span className="text-[15px]">{x.t}</span>
                  </div>)}
              </div>

              {/* signature-like flourish */}
              <div className="mt-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#8a6416]/60 to-transparent" />
                <span className="font-display italic text-2xl text-gold-grad">— Divine</span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#8a6416]/60 to-transparent" />
              </div>
            </div>
          </div>

          <div className="reveal from-right lg:col-span-7 order-1 lg:order-2 relative lg:min-h-[620px] group" style={{
          animationDelay: "0.2s"
        }}>
            {/* Editorial arch portrait — no oval blob. Double gold rule offset. */}
            <div className="relative mx-auto w-full max-w-[520px] aspect-[4/5] lg:aspect-auto lg:h-[620px]">
              {/* offset gold rule frame behind (desktop only — mobile keeps image edge-to-edge) */}
              <div className="hidden lg:block absolute -left-4 -top-4 w-full h-full border border-[#8a6416]/70 rounded-[2.25rem]" />
              <div className="hidden lg:block absolute -right-6 -bottom-6 w-full h-full border border-[#e6c785]/40 rounded-[2.25rem]" />

              {/* softly rounded image */}
              <div className="relative w-full h-full overflow-hidden rounded-[2.25rem] shadow-[0_40px_80px_-30px_rgba(74,50,8,0.55)]">
                <img src={lux4} alt="Founder at work" className="absolute inset-0 w-full h-full object-cover animate-ken transition-transform duration-[1400ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-black/20" />

                {/* keyline inside */}
                <div className="absolute inset-3 border border-[#e6c785]/50 pointer-events-none rounded-[2rem]" />

                <div className="absolute top-10 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/60 backdrop-blur-sm border border-[#e6c785]/40 text-[#e6c785] text-[10px] tracking-[0.4em] uppercase font-semibold float-gentle">
                  <Feather size={12} className="inline mr-2" /> Est. 2026
                </div>

                <div className="absolute bottom-10 right-6 w-[62%] text-right text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                  <div className="text-[10px] tracking-[0.5em] uppercase font-semibold text-[#e6c785]">Creative Director</div>
                  <div className="font-display text-2xl lg:text-3xl leading-tight mt-1">In the atelier,<br /><span className="italic text-gold-bright">Wednesday morning.</span></div>
                </div>
              </div>

              {/* floating peony bouquet cutout — no bg, spills out */}
              <img src={cutoutPeony} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute -left-16 -bottom-10 w-56 lg:w-72 float-gentle drop-shadow-[0_20px_30px_rgba(0,0,0,0.35)] rotate-[-6deg]" />

              {/* polaroid inset — tilted secondary photo */}
              <div className="absolute -right-4 top-10 w-28 lg:w-36 rotate-[7deg] bg-white p-2 pb-6 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.45)] border border-[#8a6416]/20">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={collage1} alt="Atelier detail" className="absolute inset-0 w-full h-full object-cover" />
                </div>
                <div className="mt-2 text-center font-serif italic text-[11px] tracking-[0.12em] text-[#4a3208]">— by hand, always</div>
              </div>

              {/* small brass seal */}
              <div className="absolute -left-6 top-6 w-14 h-14 rounded-full border border-[#8a6416] bg-[#faf7f0] flex flex-col items-center justify-center text-[#4a3208] rotate-[-8deg] shadow-md">
                <Crown size={14} />
                <div className="text-[7px] tracking-[0.25em] uppercase font-bold mt-0.5">Atelier</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 5 — Testimonials (3-at-a-time rotating pager) */}
      <section className="relative -mt-10 pt-0 pb-20 overflow-hidden bg-gradient-to-b from-white via-[#faf7f0]/50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="reveal text-center max-w-3xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-3 text-[#4a3208] text-[11px] tracking-[0.5em] uppercase mb-5 font-bold">
              <FloralOrn side="left" /> Kind Words <FloralOrn side="right" />
            </div>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight text-[#050505]">
              Whispers from <span className="italic text-gold-grad">those we have adorned</span>.
            </h2>

          </div>

          <TestimonialsPager />
        </div>
      </section>

      {/* SECTION 6 — Numbers & CTA (bg image prominent) */}
      <section className="relative text-white py-20 overflow-hidden">
        <img src={showcase} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover animate-ken opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/75 to-black/90" />
        <div className="absolute inset-6 border border-[#e6c785]/25 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-16">
          <div className="reveal text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 text-[#e6c785] text-[11px] tracking-[0.5em] uppercase mb-5 font-semibold">
              <FloralOrn side="left" dark /> By The Numbers <FloralOrn side="right" dark />
            </div>
            <h2 className="font-display text-3xl lg:text-5xl leading-tight drop-shadow-[0_2px_20px_rgba(0,0,0,0.9)]">
              Fifteen years, one <span className="italic text-gold-bright">standard of care</span>.
            </h2>
          </div>
          <div className="mt-10 grid md:grid-cols-4 gap-6 text-center">
            {[{
            n: "15+",
            l: "Years crafting"
          }, {
            n: "820",
            l: "Events styled"
          }, {
            n: "1.2k",
            l: "Candle points, avg."
          }, {
            n: "∞",
            l: "Moments made"
          }].map((s, i) => <div key={s.l} className="reveal" style={{
            transitionDelay: `${i * 120}ms`
          }}>
                <div className="font-display text-5xl lg:text-6xl text-gold-bright leading-none drop-shadow-[0_2px_20px_rgba(0,0,0,0.6)]">{s.n}</div>
                <div className="mt-3 text-[11px] tracking-[0.4em] uppercase text-[#f5eede] font-bold">{s.l}</div>
              </div>)}
          </div>

          <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-5">
            <Link to="/services" className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#4a3208] via-[#8a6416] to-[#d4b56a] text-black px-8 py-4 tracking-[0.3em] text-xs uppercase font-bold shine-on-hover">
              Explore Our Services
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-3 border border-[#e6c785] text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition-colors px-8 py-4 tracking-[0.3em] text-xs uppercase font-semibold">
              <Crown size={14} /> Reserve A Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* image ribbon — marquee */}
      <section className="bg-gradient-to-r from-[#faf7f0] via-white to-[#faf7f0] py-6 overflow-hidden border-y border-[#8a6416]/20">
        <div className="marquee-mask">
          <div className="marquee-track fast gap-4 items-center">
            {[lux2, lux3, collage2, collage4, lux1, collage1, collage3, lux4, lux2, lux3, collage2, collage4].map((src, i) => <div key={i} className="relative shrink-0 w-56 h-40 overflow-hidden gold-frame bg-black">
                <img src={src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              </div>)}
          </div>
        </div>
      </section>

      {/* Floral breaker before footer */}
      <section className="bg-white py-10 px-6">
        <div className="max-w-4xl mx-auto">
          <FloralBreaker />
        </div>
      </section>

      <SiteFooter />
    </div>;
}