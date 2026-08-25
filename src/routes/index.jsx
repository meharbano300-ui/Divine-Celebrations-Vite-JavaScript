import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Sparkles, Flower2, Wind, Lightbulb, Armchair, Cake, Heart, MapPin, Phone, Mail, ArrowUpRight, Star, Play, Crown, Gem, Music2, Diamond, Feather, Users, Calendar, Clock } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { FloralOrn } from "@/components/site/FloralOrn";
import { useRevealOnScroll } from "@/components/site/useReveal";
import aboutImg from "@/assets/about.jpg";
import svcFloral from "@/assets/service-floral.jpg";
import svcDrapery from "@/assets/service-drapery.jpg";
import svcLighting from "@/assets/service-lighting.jpg";
import svcRentals from "@/assets/service-rentals.jpg";
import collage1 from "@/assets/collage-1.jpg";
import collage3 from "@/assets/collage-3.jpg";
import showcase from "@/assets/showcase.jpg";
import lux1 from "@/assets/lux-1.jpg";
import lux2 from "@/assets/lux-2.jpg";
import lux3 from "@/assets/lux-3.jpg";
import lux4 from "@/assets/lux-4.jpg";
import heroChandelier from "@/assets/12.jpg";
import cutoutRoses from "@/assets/cutout-roses.png";
import cutoutSprig from "@/assets/cutout-sprig.png";
import opulenceBouquet from "@/assets/opulence-center-bouquet.jpg";
import logo from "@/assets/logo.png";
import divineLogoMark from "@/assets/divine-logo-mark.png";
export const Route = createFileRoute("/")({
  component: Index
});
const SERVICES = [{
  name: "Floral Design",
  icon: Flower2,
  image: svcFloral,
  blurb: "Cascading gardens, sculptural arches, hand tied heirloom bouquets."
}, {
  name: "Event Drapery",
  icon: Wind,
  image: svcDrapery,
  blurb: "Silk ceilings, sweeping backdrops, couture soft architecture."
}, {
  name: "Lighting",
  icon: Lightbulb,
  image: svcLighting,
  blurb: "Chandeliers, warm uplighting and dance floor cinema."
}, {
  name: "Luxury Rentals",
  icon: Armchair,
  image: svcRentals,
  blurb: "Chiavari chairs, gilded chargers, crystal, velvet and mirror bars."
}, {
  name: "Birthday Divines",
  icon: Cake,
  image: lux3,
  blurb: "Milestone celebrations styled with couture detail."
}, {
  name: "Signature Weddings",
  icon: Heart,
  image: lux2,
  blurb: "From vision to vows, full service design and production."
}];
const ABOUT_IMAGES = [lux1, lux4, aboutImg, lux2, showcase];
const HERO_IMAGES = [heroChandelier, showcase, lux1, aboutImg, collage1, collage3];
const RENTAL_HEADING_L1 = "An Inventory Curated";
const RENTAL_HEADING_L2 = "For The Extraordinary.";
const RENTAL_HEADING_FULL = RENTAL_HEADING_L1 + " " + RENTAL_HEADING_L2;
function PillarsHeadingRotator() {
  const phrases = [{
    text: "Four Pillars,",
    italic: false
  }, {
    text: "One Divine Standard.",
    italic: true
  }];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx(i => (i + 1) % phrases.length), 2600);
    return () => clearInterval(id);
  }, []);
  const current = phrases[idx];
  return <span className="relative inline-block align-baseline" style={{
    minWidth: "12ch"
  }}>
      <span key={idx} className={"inline-block pillars-rotate-in " + (current.italic ? "font-display italic text-gold-grad font-normal" : "")}>
        {current.text}
      </span>
    </span>;
}
function Index() {
  useRevealOnScroll();
  const [hoveredService, setHoveredService] = useState(0);
  const [showcaseMode, setShowcaseMode] = useState("media");
  const [aboutIdx, setAboutIdx] = useState(0);
  const [heroImageIdx, setHeroImageIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [rentalTypeLen, setRentalTypeLen] = useState(0);
  const [momentIdx, setMomentIdx] = useState(0);
  const [momentTyped, setMomentTyped] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setShowcaseMode(m => m === "media" ? "text" : "media"), 4500);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const t = setInterval(() => setAboutIdx(i => (i + 1) % ABOUT_IMAGES.length), 3200);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const t = setInterval(() => setHeroImageIdx(i => (i + 1) % HERO_IMAGES.length), 3800);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    // Word-by-word autocomplete: types the full heading, holds, restarts.
    const total = RENTAL_HEADING_FULL.length;
    const t = setInterval(() => {
      setRentalTypeLen(l => {
        // hold at full for a beat, then restart
        if (l >= total + 14) return 0;
        return l + 1;
      });
    }, 95);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const words = ["A Journey of a Lifetime", "Two Hearts, One Promise", "The Union of Two Souls"];
    const current = words[momentIdx];
    if (momentTyped < current.length) {
      const t = setTimeout(() => setMomentTyped(n => n + 1), 55);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setMomentTyped(0);
      setMomentIdx(i => (i + 1) % words.length);
    }, 1600);
    return () => clearTimeout(t);
  }, [momentTyped, momentIdx]);
  const rentalTypedLen = Math.min(rentalTypeLen, RENTAL_HEADING_FULL.length);
  const rentalLine1 = RENTAL_HEADING_FULL.slice(0, Math.min(rentalTypedLen, RENTAL_HEADING_L1.length));
  const rentalLine2 = rentalTypedLen > RENTAL_HEADING_L1.length + 1 ? RENTAL_HEADING_FULL.slice(RENTAL_HEADING_L1.length + 1, rentalTypedLen) : "";
  const rentalCaretOnLine2 = rentalTypedLen > RENTAL_HEADING_L1.length;
  const FAQS = [{
    q: "How far in advance should we book?",
    a: "Signature weddings 9 to 14 months ahead. Boutique events 3 to 5 months. Off season dates open earlier.",
    i: Calendar
  }, {
    q: "Do you travel outside Atlanta?",
    a: "Yes, throughout the Southeast and destination worldwide with a small travel divin fee.",
    i: MapPin
  }, {
    q: "Can we rent items without a full design package?",
    a: "Absolutely. Our Rental Boutique is available a la carte, delivered white glove.",
    i: Armchair
  }, {
    q: "What is a typical investment?",
    a: "Full designs begin at $15,000. Rental only orders begin at $850. Each proposal is bespoke.",
    i: Gem
  }, {
    q: "Do you handle florals in house?",
    a: "Yes. Our floral divin sources heirloom blooms weekly from Ecuador, Holland and local Georgia growers.",
    i: Flower2
  }, {
    q: "Can you coordinate music and lighting together?",
    a: "Every event includes a synchronized lighting and music design brief tuned to your first dance.",
    i: Music2
  }, {
    q: "Do you offer full weekend planning?",
    a: "Yes. Welcome dinners, rehearsal, ceremony, reception and farewell brunch, all under one divin.",
    i: Clock
  }, {
    q: "Can we schedule a private showroom visit?",
    a: "Absolutely. Our Stockbridge salon is open by appointment Tuesday through Saturday.",
    i: Users
  }];
  return <div className="min-h-screen bg-white text-[#0a0a0a] overflow-x-clip">
      <SiteHeader />

      {/* HERO */}
      <section id="home" className="relative min-h-screen w-full overflow-hidden bg-black">
        <div className="absolute inset-0 animate-box-open">
          {HERO_IMAGES.map((src, i) => <img key={i} src={src} alt="" aria-hidden="true" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-in-out ${heroImageIdx === i ? "opacity-100 animate-ken z-[1]" : "opacity-0 z-0"}`} />)}
          <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/40 via-black/20 to-black/65" />
          <div className="absolute inset-0 z-[2] bg-gradient-to-r from-black/55 to-transparent" />
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center animate-seal z-[5]">
          <div className="cube-flash" />
          <div className="relative w-[280px] h-[280px] lg:w-[340px] lg:h-[340px]">
            {/* outer slow rotating ring with tracked text */}
            <div className="absolute inset-0 animate-spin-slow">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <defs>
                  <path id="heroRing" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
                  <linearGradient id="heroGold" x1="0" x2="1">
                    <stop offset="0%" stopColor="#4a3208" />
                    <stop offset="50%" stopColor="#e6c785" />
                    <stop offset="100%" stopColor="#8a6416" />
                  </linearGradient>
                </defs>
                <circle cx="100" cy="100" r="88" fill="none" stroke="url(#heroGold)" strokeWidth="0.7" opacity="0.9" />
                <circle cx="100" cy="100" r="82" fill="none" stroke="#e6c785" strokeWidth="0.35" strokeDasharray="1 3" opacity="0.6" />
                <text className="font-display" fill="#e6c785" fontSize="7.2" letterSpacing="4.5">
                  <textPath href="#heroRing" startOffset="0">
                    DIVINE  ·  CELEBRATION  ·  EST 2026  ·  ATLANTA  ·  DIVINE  ·  CELEBRATION  ·  EST 2026  ·  ATLANTA  ·
                  </textPath>
                </text>
              </svg>
            </div>

            {/* counter-rotating inner ring */}
            <div className="absolute inset-8 animate-spin-slow" style={{
            animationDirection: "reverse",
            animationDuration: "40s"
          }}>
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <circle cx="100" cy="100" r="70" fill="none" stroke="#e6c785" strokeWidth="0.4" opacity="0.5" />
                {Array.from({
                length: 24
              }).map((_, i) => {
                const a = i / 24 * Math.PI * 2;
                const x1 = 100 + Math.cos(a) * 72;
                const y1 = 100 + Math.sin(a) * 72;
                const x2 = 100 + Math.cos(a) * 78;
                const y2 = 100 + Math.sin(a) * 78;
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e6c785" strokeWidth="0.5" opacity="0.75" />;
              })}
              </svg>
            </div>

            {/* center medallion */}
            <div className="absolute inset-[24%] rounded-full bg-gradient-to-br from-[#1a1005] via-black to-[#1a1005] border border-[#e6c785]/70 shadow-[0_0_60px_-5px_rgba(230,199,133,0.55),inset_0_0_30px_rgba(230,199,133,0.15)] flex items-center justify-center animate-pulse-ring">
              <div className="absolute inset-2 rounded-full border border-[#e6c785]/30" />
              <div className="relative flex flex-col items-center gap-1">
                <Diamond className="text-[#e6c785]" size={18} strokeWidth={1.2} />
                <img src={divineLogoMark} alt="Divine Celebrations" className="h-7 lg:h-9 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]" />
                <div className="text-[9px] tracking-[0.35em] uppercase text-[#f5deb3] font-semibold">Celebration</div>
                <div className="text-[10px] tracking-[0.45em] text-[#e6c785] font-semibold mt-0.5">2026</div>
                <Crown className="text-[#e6c785] mt-0.5" size={12} strokeWidth={1.3} />
              </div>
            </div>

            {/* corner sparkle accents */}
            <Sparkles className="absolute -top-2 left-1/2 -translate-x-1/2 text-[#e6c785] float-gentle" size={14} />
            <Sparkles className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-[#e6c785] float-gentle" size={14} style={{
            animationDelay: "0.8s"
          }} />
            <Gem className="absolute top-1/2 -left-2 -translate-y-1/2 text-[#e6c785] float-gentle" size={12} style={{
            animationDelay: "0.4s"
          }} />
            <Gem className="absolute top-1/2 -right-2 -translate-y-1/2 text-[#e6c785] float-gentle" size={12} style={{
            animationDelay: "1.2s"
          }} />
          </div>
        </div>

        <div className="relative z-10 min-h-screen flex flex-col justify-center pt-28 pb-24 px-6 lg:px-16 max-w-7xl mx-auto">
          <div className="opacity-0 animate-reveal" style={{
          animationDelay: "1.4s"
        }}>
            <div className="font-freight flex items-center gap-3 text-[#f0d78a] text-[11px] tracking-[0.5em] uppercase mb-6 font-semibold">
              <FloralOrn side="left" dark />
              Atlanta, Est. Since Forever Moments
            </div>
            <h1 key={heroImageIdx} className="font-display text-white leading-[0.95] text-[clamp(2.65rem,6.35vw,5.95rem)] letter-in drop-shadow-[0_6px_28px_rgba(0,0,0,0.7)]">
              {"A Celebration".split("").map((ch, i) => <span key={i} style={{
              animationDelay: `${0.05 + i * 0.045}s`
            }}>{ch === " " ? "\u00A0" : ch}</span>)}
              <br />
              <span className="italic letter-in font-bold" style={{
              color: "#f5deb3",
              textShadow: "0 2px 0 #4a3208, 0 4px 30px rgba(0,0,0,0.9), 0 0 60px rgba(230,199,133,0.5)"
            }}>
                {"Beautifully Divine".split("").map((ch, i) => <span key={i} style={{
                animationDelay: `${0.75 + i * 0.045}s`
              }}>{ch === " " ? "\u00A0" : ch}</span>)}
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-white text-lg font-serif leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
              Couture event design, drapery, floral, lighting and luxury rentals, crafted for weddings, milestone birthdays and private celebrations that linger long after the last dance.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link to="/services" className="double-frame-br text-[#4a3208] group inline-flex items-center gap-3 bg-gradient-to-r from-[#4a3208] via-[#8a6416] to-[#d4b56a] !text-black border-t border-l border-r border-b border-[#4a3208]/70 px-8 py-4 tracking-[0.3em] text-xs uppercase font-bold hover:shadow-[0_20px_60px_-15px_rgba(212,181,106,0.9)] transition-all shine-on-hover">
                <Crown size={14} /> Explore Divine
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              <Link to="/" hash="contact" className="double-frame-br text-[#e6c785] inline-flex items-center gap-3 !text-white border border-[#e6c785] px-8 py-4 tracking-[0.3em] text-xs uppercase font-semibold hover:bg-[#e6c785]/15 transition">
                <Play size={14} /> Begin Your Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT preview */}
      <section id="about" className="relative py-16 lg:py-20 px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">
          <div className="reveal relative min-h-[560px] lg:min-h-[680px] group">
            {/* Modern editorial composition — soft rounded frame, floating stat, vertical marquee */}
            <div className="relative mx-auto w-full max-w-[560px] h-[540px] lg:h-[660px]">

              {/* Ambient gold aurora blob */}
              <div className="absolute -inset-6 rounded-[3rem] bg-[radial-gradient(circle_at_30%_20%,rgba(230,199,133,0.35),transparent_60%),radial-gradient(circle_at_80%_90%,rgba(138,100,22,0.25),transparent_55%)] blur-2xl -z-10" />

              {/* Dotted grid backdrop */}
              <div className="absolute -left-8 top-8 w-40 h-40 opacity-40 -z-[1]" style={{
              backgroundImage: "radial-gradient(#8a6416 1px, transparent 1px)",
              backgroundSize: "12px 12px"
            }} />

              {/* Vertical marquee rail — left side */}
              <div className="hidden lg:flex absolute -left-14 top-16 bottom-16 w-8 flex-col items-center justify-between z-[6]">
                <span className="h-24 w-px bg-gradient-to-b from-transparent via-[#8a6416] to-transparent" />
                <div className="[writing-mode:vertical-rl] rotate-180 font-sans text-[10px] tracking-[0.6em] uppercase text-[#4a3208] font-semibold">
                  Est • 2013 • Divine • Atlanta
                </div>
                <span className="h-24 w-px bg-gradient-to-b from-transparent via-[#8a6416] to-transparent" />
              </div>

              {/* Main image card — soft modern rounded, big shadow, gold hairline */}
              <div className="relative w-full h-full overflow-hidden rounded-[2.25rem] shadow-[0_50px_100px_-30px_rgba(74,50,8,0.55)] ring-1 ring-[#8a6416]/40">
                {/* gold gradient border sheen */}
                <div className="pointer-events-none absolute inset-0 rounded-[2.25rem] p-[1.5px] bg-[conic-gradient(from_120deg,rgba(230,199,133,0.9),rgba(74,50,8,0.1),rgba(230,199,133,0.7),rgba(74,50,8,0.1),rgba(230,199,133,0.9))] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude] z-[4]" />

                {ABOUT_IMAGES.map((src, i) => <img key={i} src={src} alt="Luxury reception designed by Divine" loading="lazy" className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1400ms] ${aboutIdx === i ? "opacity-100 animate-ken" : "opacity-0"}`} />)}

                {/* subtle bottom-only vignette so captions stay legible without dulling the image */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Top-left chip — Now Featured */}
                <div className="absolute top-6 left-6 z-[5] inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/25 px-3.5 py-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#e6c785] opacity-70 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e6c785]" />
                  </span>
                  <span className="font-sans text-[10px] tracking-[0.35em] uppercase text-white/90 font-medium">Now Featured</span>
                </div>

                {/* Top-right spinning badge */}
                <div className="absolute top-6 right-6 w-20 h-20 z-[5]">
                  <div className="absolute inset-0 rounded-full bg-white border border-[#8a6416]/70 shadow-[0_10px_25px_-10px_rgba(74,50,8,0.55)]" />
                  <div className="animate-spin-slow absolute inset-0">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      <defs><path id="badgeCircle" d="M50,50 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0" /></defs>
                      <text className="font-display" fill="#4a3208" fontSize="9.5" letterSpacing="2.6">
                        <textPath href="#badgeCircle">DIVIN  •  DIVIN  •  ATL  •  2013  •</textPath>
                      </text>
                    </svg>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Crown className="text-[#4a3208]" size={20} strokeWidth={1.6} />
                  </div>
                </div>

                {/* Bottom editorial caption */}
                <div className="absolute bottom-8 left-8 right-8 z-[5] flex items-end justify-between gap-4">
                  <div className="text-white">
                    <div className="font-freight text-[10px] tracking-[0.5em] uppercase text-[#e6c785] font-semibold">Signature Suite</div>
                    <div className="font-display font-light text-2xl lg:text-3xl mt-1.5 leading-tight">
                      Grand Ballroom{" "}
                      <span className="font-display italic text-[#f5deb3]">'25</span>
                    </div>
                  </div>
                  {/* progress dots */}
                  <div className="flex flex-col gap-1.5">
                    {ABOUT_IMAGES.map((_, i) => <span key={i} className={`h-1 rounded-full transition-all duration-500 ${aboutIdx === i ? "w-8 bg-[#e6c785]" : "w-3 bg-white/50"}`} />)}
                  </div>
                </div>
              </div>

              {/* Floating stat card — nudged higher, sits behind the roses so they read cleanly */}
              <div className="absolute left-1 lg:-left-4 top-[58%] z-[8] w-40 rounded-2xl bg-[#faf7f0]/95 backdrop-blur-md border border-[#8a6416]/40 shadow-[0_25px_50px_-15px_rgba(0,0,0,0.6)] p-4 rotate-[-4deg] hover:rotate-0 transition-transform duration-500">
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-5xl leading-none text-[#050505]" style={{
                  fontVariationSettings: "'opsz' 144, 'wght' 400"
                }}>12</span>
                  <span className="font-editorial italic text-2xl text-[#8a6416]">+</span>
                </div>
                <div className="mt-1 font-sans text-[9px] tracking-[0.4em] uppercase text-[#4a3208] font-semibold">Years of<br />Quiet Craft</div>
                
                <div className="mt-2 flex items-center gap-1.5 text-[#8a6416]">
                  <Sparkles size={11} />
                  <span className="font-editorial italic text-[11px]">since 2013</span>
                </div>
              </div>

              {/* Floating polaroid — top right, overlapping outside */}
              <div className="absolute -right-4 lg:-right-6 top-24 w-28 lg:w-32 rotate-[7deg] hover:rotate-[3deg] transition-transform duration-500 z-[7]">
                <div className="bg-white p-2 pb-6 shadow-[0_25px_45px_-15px_rgba(0,0,0,0.5)] border border-[#8a6416]/25 rounded-sm">
                  <div className="relative aspect-[4/5] overflow-hidden bg-black rounded-sm">
                    <img src={collage1} alt="Divine detail" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                  </div>
                </div>
                {/* washi tape */}
                <span className="absolute -top-2.5 left-8 w-14 h-4 bg-[#e6c785]/80 rotate-[-6deg] shadow-sm" />
              </div>

              {/* Bottom-right stat pill — Events */}
              <div className="absolute -right-4 -bottom-4 z-[7] inline-flex items-center gap-3 rounded-full bg-black text-[#e6c785] pl-4 pr-5 py-2.5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] border border-[#8a6416]">
                <span className="w-6 h-6 rounded-full bg-[#e6c785] text-black flex items-center justify-center">
                  <Diamond size={11} strokeWidth={2.2} />
                </span>
                <div className="leading-none">
                  <span className="font-display text-lg">300+</span>
                  <span className="ml-2 font-sans text-[9px] tracking-[0.35em] uppercase text-white/80">Events Staged</span>
                </div>
              </div>

              {/* Floating roses bouquet — kept but subtler, bottom */}
              <img src={cutoutRoses} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute -left-20 -bottom-16 w-44 lg:w-56 float-gentle drop-shadow-[0_20px_30px_rgba(0,0,0,0.35)] rotate-[-10deg] z-[6] opacity-90" />

              {/* Sprig — top */}
              <img src={cutoutSprig} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute -right-14 -top-10 w-24 lg:w-32 float-gentle drop-shadow-[0_15px_25px_rgba(0,0,0,0.3)] rotate-[22deg] z-[6]" style={{
              animationDelay: "0.8s"
            }} />
            </div>
          </div>

          <div className="reveal reveal-delay-2 flex flex-col justify-center">
            <div className="flex items-center gap-3 text-[#4a3208] text-[11px] tracking-[0.5em] uppercase mb-6 font-bold">
              <FloralOrn side="left" /> About The House
            </div>
            <h2 className="font-display text-5xl lg:text-6xl leading-[1.05] text-[#050505]" style={{
            fontVariationSettings: "'opsz' 144, 'wght' 350"
          }}>
              <span className="heading-slide-rl">Where Every Detail</span>
              <span className="heading-slide-rl font-display italic text-gold-grad font-normal" style={{
              animationDelay: "0.35s"
            }}>Whispers Opulence.</span>
            </h2>
            <p className="mt-6 text-[#0a0a0a] text-lg leading-relaxed font-serif">
              Divine is a full service luxury event house based in Stockbridge, Georgia. For over a decade we have quietly shaped some of the South&apos;s most memorable weddings and private affairs, one heirloom bloom, one flickering candle, one hand set charger at a time.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-5">
              {[{
              icon: Heart,
              t: "Bespoke Design",
              d: "Every event begins on a blank canvas with no repeated palettes."
            }, {
              icon: Star,
              t: "White Glove Service",
              d: "Concierge planning from first consult to last farewell."
            }, {
              icon: Flower2,
              t: "In House Florals",
              d: "Studio grown installations by a dedicated floral divin."
            }, {
              icon: Armchair,
              t: "Rental Boutique",
              d: "600 plus curated furnishings, from gilded thrones to crystal."
            }].map(f => <div key={f.t} className="flex gap-4 group">
                  <div className="shrink-0 w-11 h-11 border border-[#8a6416]/70 flex items-center justify-center bg-white group-hover:bg-black transition-colors">
                    <f.icon size={18} className="text-[#6b4a0e] group-hover:text-[#e6c785] transition-colors" strokeWidth={1.7} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-[#0a0a0a]">{f.t}</h3>
                    <p className="text-sm text-[#1a1410] leading-relaxed mt-1 font-medium">{f.d}</p>
                  </div>
                </div>)}
            </div>
            <div className="mt-8">
              <Link to="/about" className="group inline-flex items-center gap-3 bg-black text-[#e6c785] px-7 py-3 tracking-[0.3em] text-[11px] uppercase font-bold border border-[#8a6416] hover:bg-[#4a3208] transition-colors shine-on-hover">
                Read Our Full Story
                <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* THE HOUSE PILLARS — 4 boxes with a decorated golden circle pinched between the middle two */}
      <section className="relative overflow-hidden pt-4 lg:pt-6 pb-10 lg:pb-14" style={{
      background: "linear-gradient(180deg,#faf7f0 0%,#f3ecdb 50%,#faf7f0 100%)"
    }}>
        {/* Ambient ornaments */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
          <div className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full border border-[#8a6416] animate-spin-slow" />
          <div className="absolute -bottom-52 -right-40 w-[680px] h-[680px] rounded-full border border-[#8a6416] animate-spin-slow" />
        </div>
        {/* decorative sprig removed per request */}

        <div className="relative max-w-7xl mx-auto px-6 lg:px-16">
          {/* Header */}
          <div className="reveal text-center max-w-3xl mx-auto mb-6 lg:mb-40 animate-fade-in">
            <div className="inline-flex items-center gap-3 text-[#4a3208] text-[11px] tracking-[0.5em] uppercase mb-3 font-bold">
              <FloralOrn side="left" /> The House Pillars <FloralOrn side="right" />
            </div>
            <h2 className="font-display text-4xl lg:text-6xl leading-[1.05] text-[#050505] whitespace-nowrap" style={{
            fontVariationSettings: "'opsz' 144, 'wght' 350"
          }}>
              <PillarsHeadingRotator />
            </h2>
            <p className="mt-3 text-[#1a1410] text-base lg:text-lg leading-relaxed font-serif">
              Every celebration we compose rests upon these quiet, unwavering promises — the disciplines that turn a room into a memory.
            </p>
          </div>

          {/* Grid + central medallion */}
          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
              {/* Box 1 — full */}
              <div className="reveal group relative bg-white border border-[#8a6416]/35 rounded-[1.75rem] p-5 lg:p-6 shadow-[0_30px_60px_-40px_rgba(74,50,8,0.55)] hover:shadow-[0_40px_80px_-30px_rgba(212,169,74,0.6)] transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] animate-fade-in overflow-hidden">
                <div className="pointer-events-none absolute top-0 right-0 w-44 h-44 bg-[radial-gradient(circle_at_top_right,rgba(55,40,15,0.14),transparent_70%)] z-[1]" />
                <div className="pointer-events-none absolute top-0 right-0 w-32 h-32 overflow-hidden z-10">
                  <div className="absolute top-[22px] -right-10 rotate-45 bg-gradient-to-r from-[#f5deb3] via-[#e6c785] to-[#d4b56a] text-[#4a3208] text-[10px] font-bold tracking-[0.35em] px-12 py-1.5 shadow-[0_6px_18px_-6px_rgba(212,169,74,0.55)]">
                    awards
                  </div>
                </div>
                <div className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[radial-gradient(circle,rgba(230,199,133,0.5),transparent_70%)]" />
                <div className="w-12 h-12 rounded-full border border-[#8a6416] flex items-center justify-center bg-[#faf7f0] group-hover:bg-black transition-colors group-hover:rotate-12 duration-500">
                  <Crown size={20} className="text-[#6b4a0e] group-hover:text-[#e6c785] transition-colors" strokeWidth={1.6} />
                </div>
                <h3 className="mt-4 font-display text-2xl lg:text-[24px] text-[#050505] leading-tight">Award-Winning Atelier</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-[#1a1410] font-serif">
                  A decade of accolades from the South&apos;s most discerning bridal editors — earned one hand-tied bouquet, one candlelit tablescape at a time.
                </p>
                <div className="mt-4 text-[10px] tracking-[0.35em] uppercase text-[#6b4a0e] font-bold">
                  Recognized Craft
                </div>
              </div>

              {/* Box 2 — right side scooped so the circle nests inside with a small gap */}
              <div className="reveal reveal-delay-1 relative group animate-fade-in" style={{
              animationDelay: "0.1s"
            }}>
                <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[1.4rem]" style={{
                background: "radial-gradient(circle at calc(100% + 14px) 40px, transparent 204px, rgba(212,169,74,0.8) 204.5px, rgba(212,169,74,0.8) 205px, transparent 205.5px)"
              }} />
                <div className="relative h-full bg-white border border-[#8a6416]/35 rounded-[1.4rem] p-5 lg:p-6 lg:pt-36 shadow-[0_30px_60px_-40px_rgba(74,50,8,0.55)] hover:shadow-[0_40px_80px_-30px_rgba(212,169,74,0.6)] transition-all duration-500 group-hover:-translate-y-2 flex flex-col justify-end" style={{
                WebkitMaskImage: "radial-gradient(circle at calc(100% + 14px) 40px, transparent 204px, #000 206px)",
                maskImage: "radial-gradient(circle at calc(100% + 14px) 40px, transparent 204px, #000 206px)"
              }}>
                  <div className="font-display italic text-[11px] tracking-[0.4em] uppercase text-[#8a6416]/70">02</div>
                  <div className="mt-2 flex items-baseline gap-3">
                    <span className="font-display text-6xl lg:text-7xl text-gold-grad leading-none transition-transform duration-500 group-hover:scale-110" style={{
                    fontVariationSettings: "'opsz' 144, 'wght' 350"
                  }}>10+</span>
                    <Gem size={16} className="text-[#8a6416]" />
                  </div>
                  <div className="mt-2 text-[11px] tracking-[0.4em] uppercase text-[#4a3208] font-bold">Years of Experience</div>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#1a1410] font-serif max-w-[14rem]">
                    A patient decade of ceremonies, silk drapery and heirloom florals refined into a house language of its own.
                  </p>
                </div>
              </div>

              {/* Box 3 — left side scooped so the circle nests inside with a small gap */}
              <div className="reveal reveal-delay-2 relative group animate-fade-in" style={{
              animationDelay: "0.2s"
            }}>
                <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[1.4rem]" style={{
                background: "radial-gradient(circle at -14px 40px, transparent 204px, rgba(212,169,74,0.8) 204.5px, rgba(212,169,74,0.8) 205px, transparent 205.5px)"
              }} />
                <div className="relative h-full bg-white border border-[#8a6416]/35 rounded-[1.4rem] p-5 lg:p-6 lg:pt-36 shadow-[0_30px_60px_-40px_rgba(74,50,8,0.55)] hover:shadow-[0_40px_80px_-30px_rgba(212,169,74,0.6)] transition-all duration-500 group-hover:-translate-y-2 flex flex-col justify-end" style={{
                WebkitMaskImage: "radial-gradient(circle at -14px 40px, transparent 204px, #000 206px)",
                maskImage: "radial-gradient(circle at -14px 40px, transparent 204px, #000 206px)"
              }}>
                  <div className="text-right font-display italic text-[11px] tracking-[0.4em] uppercase text-[#8a6416]/70">03</div>
                  <div className="mt-2 flex items-baseline gap-3 justify-end">
                    <Gem size={16} className="text-[#8a6416]" />
                    <span className="font-display text-6xl lg:text-7xl text-gold-grad leading-none transition-transform duration-500 group-hover:scale-110" style={{
                    fontVariationSettings: "'opsz' 144, 'wght' 350"
                  }}>30+</span>
                  </div>
                  <div className="mt-2 text-right text-[11px] tracking-[0.4em] uppercase text-[#4a3208] font-bold">Celebrations Composed</div>
                  <p className="mt-2 ml-auto text-right text-[12.5px] leading-relaxed text-[#1a1410] font-serif max-w-[14rem]">
                    From intimate vow renewals to 500-guest galas each one staged with the same white-glove discipline.
                  </p>
                </div>
              </div>

              {/* Box 4 — full */}
              <div className="reveal reveal-delay-3 group relative bg-white border border-[#8a6416]/35 rounded-[1.75rem] p-5 lg:p-6 shadow-[0_30px_60px_-40px_rgba(74,50,8,0.55)] hover:shadow-[0_40px_80px_-30px_rgba(212,169,74,0.6)] transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] animate-fade-in overflow-hidden" style={{
              animationDelay: "0.3s"
            }}>
                <div className="pointer-events-none absolute top-0 right-0 w-44 h-44 bg-[radial-gradient(circle_at_top_right,rgba(55,40,15,0.14),transparent_70%)] z-[1]" />
                <div className="pointer-events-none absolute top-0 right-0 w-32 h-32 overflow-hidden z-10">
                  <div className="absolute top-[22px] -right-10 rotate-45 bg-gradient-to-r from-[#f5deb3] via-[#e6c785] to-[#d4b56a] text-[#4a3208] text-[10px] font-bold tracking-[0.35em] px-12 py-1.5 shadow-[0_6px_18px_-6px_rgba(212,169,74,0.55)]">
                    bespoke
                  </div>
                </div>
                <div className="pointer-events-none absolute -bottom-16 -left-16 w-40 h-40 rounded-full bg-[radial-gradient(circle,rgba(230,199,133,0.5),transparent_70%)]" />
                <div className="w-12 h-12 rounded-full border border-[#8a6416] flex items-center justify-center bg-[#faf7f0] group-hover:bg-black transition-colors group-hover:rotate-12 duration-500">
                  <Feather size={20} className="text-[#6b4a0e] group-hover:text-[#e6c785] transition-colors" strokeWidth={1.6} />
                </div>
                <h3 className="mt-4 font-display text-2xl lg:text-[24px] text-[#050505] leading-tight">Bespoke Theme Couture</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-[#1a1410] font-serif">
                  No palette is ever repeated. From colour to china, every element is sketched, sampled and stitched to the couple&apos;s own story.
                </p>
                <div className="mt-4 text-[10px] tracking-[0.35em] uppercase text-[#6b4a0e] font-bold">
                  Made For You
                </div>
              </div>
            </div>

            {/* CENTER MEDALLION — cradled by the two middle boxes on lg+ */}
            <div className="pointer-events-none hidden lg:block absolute left-1/2 -translate-x-1/2 z-20" style={{
            top: "-110px"
          }}>

              <div className="relative w-[300px] h-[300px]">
                {/* Outer aurora glow */}
                <div className="absolute -inset-12 rounded-full bg-[radial-gradient(circle,rgba(230,199,133,0.6),rgba(138,100,22,0.18)_55%,transparent_75%)] blur-2xl" />

                {/* Rotating dashed ornamental ring */}
                <div className="absolute inset-[-26px] rounded-full border border-dashed border-[#8a6416]/50 animate-spin-slow" />
                {/* Counter ring — thin engraved */}
                <div className="absolute inset-[-14px] rounded-full border border-[#8a6416]/25" />
                {/* Conic gold ring */}
                <div className="absolute inset-[-4px] rounded-full p-[2px] bg-[conic-gradient(from_0deg,#4a3208,#e6c785,#8a6416,#f5deb3,#4a3208)] shadow-[0_25px_60px_-15px_rgba(74,50,8,0.55)]">
                  <div className="w-full h-full rounded-full bg-[#faf7f0]" />
                </div>

                {/* Inner image + engraved gold ring */}
                <div className="absolute inset-[6px] rounded-full overflow-hidden ring-1 ring-[#8a6416]/40 shadow-[inset_0_0_50px_rgba(74,50,8,0.45)]">
                  <img src={opulenceBouquet} alt="Divine celebration bouquet" loading="lazy" width={1024} height={1024} className="w-full h-full object-cover scale-110" />
                  {/* Warm cream vignette */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_35%,rgba(250,247,240,0.75)_100%)]" />
                  {/* Bottom black scrim for legibility */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                </div>

                {/* Center title cartouche — "Divine Celebration" */}
                <div className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-1.5 z-[3]">
                  <div className="flex items-center gap-1.5">
                    <Sparkles size={10} className="text-[#e6c785]" strokeWidth={2.2} />
                    <span className="font-display italic text-[10px] tracking-[0.45em] uppercase text-[#e6c785]/90">Signature</span>
                    <Sparkles size={10} className="text-[#e6c785]" strokeWidth={2.2} />
                  </div>
                  <div className="font-display text-[22px] leading-none text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]" style={{
                  fontVariationSettings: "'opsz' 144, 'wght' 380"
                }}>
                    <span className="italic text-gold-grad">Divine</span> Celebration
                  </div>
                  
                </div>

                {/* Four cardinal gold pearls */}
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#e6c785] shadow-[0_0_12px_rgba(230,199,133,0.9)]" />
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#e6c785] shadow-[0_0_12px_rgba(230,199,133,0.9)]" />
                <span className="absolute top-1/2 -left-2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#e6c785] shadow-[0_0_12px_rgba(230,199,133,0.9)]" />
                <span className="absolute top-1/2 -right-2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#e6c785] shadow-[0_0_12px_rgba(230,199,133,0.9)]" />
                {/* Diagonal small pearls */}
                <span className="absolute top-[14%] right-[10%] w-1.5 h-1.5 rounded-full bg-[#e6c785]/80 shadow-[0_0_8px_rgba(230,199,133,0.8)]" />
                <span className="absolute top-[14%] left-[10%] w-1.5 h-1.5 rounded-full bg-[#e6c785]/80 shadow-[0_0_8px_rgba(230,199,133,0.8)]" />
                <span className="absolute bottom-[14%] right-[10%] w-1.5 h-1.5 rounded-full bg-[#e6c785]/80 shadow-[0_0_8px_rgba(230,199,133,0.8)]" />
                <span className="absolute bottom-[14%] left-[10%] w-1.5 h-1.5 rounded-full bg-[#e6c785]/80 shadow-[0_0_8px_rgba(230,199,133,0.8)]" />

              </div>
            </div>

            {/* Mobile / tablet fallback medallion — hidden on mobile per request */}
          </div>
        </div>
      </section>

      {/* SERVICES preview */}
      <section id="services" className="relative bg-black text-white py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.06]">
          <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full border border-[#d4b56a] animate-spin-slow" />
          <div className="absolute -bottom-40 -right-32 w-[620px] h-[620px] rounded-full border border-[#d4b56a] animate-spin-slow" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-16">
          <div className="reveal max-w-2xl mb-12">
            <div className="flex items-center gap-3 text-[#f0d78a] text-[11px] tracking-[0.5em] uppercase mb-5 font-semibold">
              <FloralOrn side="left" dark /> Divine
            </div>
            <h2 className="font-display text-5xl lg:text-7xl leading-[1.02]">
              <span className="heading-slide-lr">Services Composed</span>
              <span className="heading-slide-lr italic text-gold-bright" style={{
              animationDelay: "0.35s"
            }}>Like Couture.</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-stretch">
            <div className="reveal reveal-delay-1 flex flex-col">
              {SERVICES.map((s, i) => {
              const active = hoveredService === i;
              return <button key={s.name} onMouseEnter={() => setHoveredService(i)} onFocus={() => setHoveredService(i)} className="group text-left border-t border-[#d4b56a]/25 last:border-b py-6 flex items-center justify-between gap-6 transition-colors">
                    <div className="flex items-center gap-6">
                      <span className={`font-display text-sm tracking-[0.3em] transition-colors ${active ? "text-[#e6c785]" : "text-[#d4b56a]/50"}`}>0{i + 1}</span>
                      <s.icon size={22} className={`transition-colors ${active ? "text-[#e6c785]" : "text-white/60"}`} strokeWidth={1.6} />
                      <span className={`font-display text-3xl lg:text-4xl transition-all duration-500 ${active ? "text-white translate-x-2" : "text-white/70"}`}>{s.name}</span>
                    </div>
                    <ArrowUpRight size={22} className={`shrink-0 transition-all ${active ? "text-[#e6c785] rotate-0" : "text-white/30 -rotate-45"}`} />
                  </button>;
            })}
              <div className="pt-8">
                <Link to="/services" className="group inline-flex items-center gap-3 border border-[#e6c785] text-[#e6c785] hover:bg-[#e6c785] hover:text-black px-7 py-3 tracking-[0.3em] text-[11px] uppercase font-bold transition-colors shine-on-hover">
                  See All Services
                  <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </div>
            </div>

            <div className="reveal reveal-delay-2">
              <div className="relative h-full min-h-[560px]">
                {/* Aurora glow */}
                <div className="absolute -inset-8 rounded-[3rem] bg-[radial-gradient(circle_at_70%_20%,rgba(230,199,133,0.28),transparent_60%),radial-gradient(circle_at_20%_80%,rgba(138,100,22,0.22),transparent_55%)] blur-2xl pointer-events-none" />

                {/* Corner index — huge outline number */}
                <div className="pointer-events-none absolute -top-4 -left-4 z-[6] font-display italic leading-none text-transparent select-none" style={{
                WebkitTextStroke: "1px rgba(230,199,133,0.6)",
                fontSize: "clamp(88px,10vw,140px)",
                fontVariationSettings: "'opsz' 144, 'wght' 300"
              }}>
                  0{hoveredService + 1}
                </div>

                {/* Main image stage — modern soft rounded, thick gold ring */}
                <div className="relative h-full min-h-[560px] overflow-hidden rounded-[2rem] ring-1 ring-[#e6c785]/50 shadow-[0_50px_120px_-30px_rgba(0,0,0,0.75)]">
                  {/* conic gold border sheen */}
                  <div className="pointer-events-none absolute inset-0 rounded-[2rem] p-[1.5px] bg-[conic-gradient(from_45deg,rgba(230,199,133,0.9),rgba(74,50,8,0.05),rgba(230,199,133,0.6),rgba(74,50,8,0.05),rgba(230,199,133,0.9))] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude] z-[4]" />

                  {SERVICES.map((s, i) => <img key={s.name} src={s.image} alt={s.name} loading="lazy" className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1200ms] ${hoveredService === i ? "opacity-100 animate-ken" : "opacity-0"}`} />)}
                  <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                  {/* Aperture crosshair */}
                  <div className="pointer-events-none absolute inset-6 rounded-[1.5rem] border border-white/10 z-[3]">
                    <span className="absolute -top-px left-8 h-2 w-px bg-[#e6c785]" />
                    <span className="absolute -top-px right-8 h-2 w-px bg-[#e6c785]" />
                    <span className="absolute -bottom-px left-8 h-2 w-px bg-[#e6c785]" />
                    <span className="absolute -bottom-px right-8 h-2 w-px bg-[#e6c785]" />
                    <span className="absolute top-8 -left-px w-2 h-px bg-[#e6c785]" />
                    <span className="absolute bottom-8 -left-px w-2 h-px bg-[#e6c785]" />
                    <span className="absolute top-8 -right-px w-2 h-px bg-[#e6c785]" />
                    <span className="absolute bottom-8 -right-px w-2 h-px bg-[#e6c785]" />
                  </div>

                  {/* Live badge top-right */}
                  <div className="absolute top-6 right-6 z-[5] inline-flex items-center gap-2 rounded-full bg-black/60 backdrop-blur-md border border-[#e6c785]/40 pl-2 pr-3.5 py-1.5">
                    <span className="w-4 h-4 rounded-full bg-[#e6c785] text-black flex items-center justify-center">
                      <Play size={9} strokeWidth={2.5} fill="black" />
                    </span>
                    <span className="font-sans text-[10px] tracking-[0.35em] uppercase text-white/90 font-medium">Live Reel</span>
                  </div>

                  {/* Meta strip — bottom-left, magazine style */}
                  <div className="absolute bottom-6 left-6 right-6 z-[5]">
                    <div className="flex items-center gap-2 text-[9px] tracking-[0.4em] uppercase text-[#e6c785]/90 font-semibold">
                      
                      Chapter 0{hoveredService + 1} / 0{SERVICES.length}
                    </div>
                    <div className="mt-3 flex items-end justify-between gap-4">
                      <div className="flex-1">
                        <div className="font-display italic text-4xl lg:text-5xl leading-[0.95] text-white" style={{
                        fontVariationSettings: "'opsz' 144, 'wght' 350"
                      }}>
                          {SERVICES[hoveredService].name}
                        </div>
                        <div className="mt-2 font-editorial italic text-[15px] text-white/85 leading-snug max-w-sm">
                          {SERVICES[hoveredService].blurb}
                        </div>
                      </div>
                      {/* progress bars */}
                      <div className="hidden sm:flex flex-col gap-1.5 pb-1">
                        {SERVICES.map((_, i) => <span key={i} className={`h-[3px] rounded-full transition-all duration-500 ${hoveredService === i ? "w-10 bg-[#e6c785]" : "w-4 bg-white/40"}`} />)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating index card — top right, overlapping */}
                <div className="absolute -top-6 -right-6 z-[7] hidden md:block rotate-[6deg] hover:rotate-0 transition-transform duration-500">
                  <div className="bg-[#faf7f0] border border-[#8a6416]/30 shadow-[0_25px_50px_-15px_rgba(0,0,0,0.55)] p-3 pb-4 w-40 rounded-sm">
                    <div className="text-[9px] tracking-[0.4em] uppercase text-[#4a3208] font-semibold">Divine · Files</div>
                    
                    <div className="mt-2 font-editorial italic text-lg text-[#050505] leading-tight">
                      {SERVICES[hoveredService].name}
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[#8a6416]">
                      <Gem size={12} />
                      <span className="font-sans text-[9px] tracking-[0.3em] uppercase">Signature</span>
                    </div>
                  </div>
                  <span className="absolute -top-2 right-6 w-10 h-3 bg-[#e6c785]/85 rotate-[8deg] shadow-sm" />
                </div>

                {/* Vertical marquee — outside right edge */}
                <div className="hidden lg:flex absolute -right-10 top-16 bottom-28 w-6 items-center justify-center z-[6]">
                  <div className="[writing-mode:vertical-rl] rotate-180 font-sans text-[10px] tracking-[0.55em] uppercase text-[#e6c785]/75 font-medium">
                    · Handcrafted · Curated · Couture ·
                  </div>
                </div>

                {/* Cutout roses — bottom-right, mirrored counterpart to the About section's left-bottom bouquet */}
                <img src={cutoutRoses} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute -right-16 -bottom-16 w-44 lg:w-56 float-gentle drop-shadow-[0_20px_30px_rgba(0,0,0,0.55)] rotate-[10deg] -scale-x-100 z-[8] opacity-95" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RENTALS preview / SHOWCASE */}
      <section id="rentals" className="relative py-16 lg:py-20 px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="reveal relative text-center max-w-3xl mx-auto mb-12">
          {/* Watermark logo behind heading */}
          <img src={logo} alt="" aria-hidden className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] lg:w-[560px] max-w-none opacity-[0.24] mix-blend-multiply z-0" />
          {/* Secondary faint DIVIN wordmark */}
          <div aria-hidden className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display italic text-transparent whitespace-nowrap z-0" style={{
          WebkitTextStroke: "1px rgba(138,100,22,0.26)",
          fontSize: "clamp(120px,14vw,220px)",
          fontVariationSettings: "'opsz' 144, 'wght' 300",
          lineHeight: 1
        }}>
            Divine
          </div>

          <div className="relative z-[1]">
            <div className="font-freight flex items-center justify-center gap-3 text-[#4a3208] text-[11px] tracking-[0.5em] uppercase mb-5 font-bold">
              <FloralOrn side="left" /> The Rental Boutique <FloralOrn side="right" />
            </div>
            <h2 className="font-display text-5xl lg:text-6xl leading-[1.05] text-[#050505] min-h-[2.4em]">
              <span className="block">{rentalLine1}{!rentalCaretOnLine2 && <span className="type-caret" aria-hidden />}</span>
              <span className="block font-display italic text-gold-grad">
                {rentalLine2}
                {rentalCaretOnLine2 && <span className="type-caret" aria-hidden />}
              </span>
            </h2>
          </div>
        </div>

        <div className="book-stage grid lg:grid-cols-2 gap-6 lg:gap-8 items-stretch lg:min-h-[640px]">
          <div className="reveal book-flip-card book-left group relative gold-frame min-h-[440px] sm:min-h-[520px] lg:min-h-[640px] overflow-hidden rounded-sm bg-[#faf7f0] shadow-[0_30px_80px_-40px_rgba(74,50,8,0.55)] ring-1 ring-[#8a6416]/25 transition-shadow duration-700 hover:shadow-[0_45px_120px_-40px_rgba(138,100,22,0.75)] hover:ring-[#b8892b]/60">
            <span className="corner-orn top-3 left-3 border-t border-l border-r-0 border-b-0" />
            <span className="corner-orn top-3 right-3 border-t border-r border-l-0 border-b-0" />
            <span className="corner-orn bottom-3 left-3 border-b border-l border-t-0 border-r-0" />
            <span className="corner-orn bottom-3 right-3 border-b border-r border-t-0 border-l-0" />
            <div className={`absolute inset-0 transition-all duration-1000 ${showcaseMode === "media" ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}>
              <div className="grid grid-cols-2 grid-rows-2 gap-1 w-full h-full p-4">
                <img src={lux3} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-110" />
                <img src={lux2} alt="" loading="lazy" className="w-full h-full object-cover row-span-2 transition-transform duration-[1400ms] group-hover:scale-110" />
                <img src={collage3} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-110" />
              </div>
              <div className="absolute bottom-6 left-6 flex items-center gap-2 rounded-full bg-black/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.4em] text-[#f0d78a] backdrop-blur-md ring-1 ring-[#b8892b]/50">
                <Crown size={12} strokeWidth={2} /> Signature Pieces
              </div>
            </div>
            <div className={`absolute inset-0 transition-all duration-1000 flex flex-col justify-center p-5 sm:p-8 lg:p-12 overflow-y-auto ${showcaseMode === "text" ? "opacity-100" : "opacity-0"}`}>
              <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-[#4a3208]/10 px-3 py-1 text-[10px] tracking-[0.5em] uppercase text-[#4a3208] font-bold ring-1 ring-[#8a6416]/30">
                <Star size={11} strokeWidth={2} /> A Living Collection
              </div>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-tight text-[#050505]">
                From <span className="italic text-gold-grad">gilded thrones</span> to hand poured tapers.
              </h3>
              <ul className="mt-5 space-y-2">
                {[{
                i: Armchair,
                t: "Chiavari and Louis seating in gold, ivory and noir"
              }, {
                i: Sparkles,
                t: "Crystal candelabras and mirrored risers"
              }, {
                i: Flower2,
                t: "Silk linens, velvet drapes, hand embroidered runners"
              }, {
                i: Lightbulb,
                t: "Cascade chandeliers and bespoke neon signage"
              }].map((r, idx) => <li key={r.t} className="group/row relative flex items-start gap-4 rounded-lg pl-5 pr-3 py-2 border-l-2 border-[#8a6416]/25 transition-all duration-500 hover:border-[#b8892b] hover:bg-gradient-to-r hover:from-[#e6c785]/15 hover:to-transparent hover:translate-x-1">
                    <span className="absolute -left-[11px] top-3 w-5 h-5 rounded-full bg-[#faf7f0] border border-[#8a6416]/50 flex items-center justify-center font-sans text-[9px] font-bold text-[#4a3208] tracking-wider shadow-sm">0{idx + 1}</span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#f7f0dd] to-[#d4b56a] ring-1 ring-[#8a6416]/40 shadow-[inset_0_0_10px_rgba(212,181,106,0.5)] transition-transform duration-500 group-hover/row:rotate-[15deg] group-hover/row:scale-110">
                      <r.i size={16} className="text-[#4a3208]" strokeWidth={2} />
                    </span>
                    <span className="flex-1 pt-1">
                      <span className="block text-[#050505] font-serif text-lg leading-snug">{r.t}</span>
                      <span className="mt-1 block h-px w-8 group-hover/row:w-full bg-gradient-to-r from-[#8a6416] via-[#b8892b] to-transparent transition-all duration-700" />
                    </span>
                  </li>)}
              </ul>
            </div>
          </div>

          <div className="reveal book-flip-card book-right group relative gold-frame min-h-[440px] sm:min-h-[520px] lg:min-h-[640px] overflow-hidden rounded-sm bg-[#faf7f0] shadow-[0_30px_80px_-40px_rgba(74,50,8,0.55)] ring-1 ring-[#8a6416]/25 transition-shadow duration-700 hover:shadow-[0_45px_120px_-40px_rgba(138,100,22,0.75)] hover:ring-[#b8892b]/60">
            <span className="corner-orn top-3 left-3 border-t border-l border-r-0 border-b-0" />
            <span className="corner-orn top-3 right-3 border-t border-r border-l-0 border-b-0" />
            <span className="corner-orn bottom-3 left-3 border-b border-l border-t-0 border-r-0" />
            <span className="corner-orn bottom-3 right-3 border-b border-r border-t-0 border-l-0" />
            <div className={`absolute inset-0 transition-all duration-1000 flex flex-col justify-center p-5 sm:p-8 lg:p-12 overflow-y-auto ${showcaseMode === "media" ? "opacity-100" : "opacity-0"}`}>
              <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-[#4a3208]/10 px-3 py-1 text-[10px] tracking-[0.5em] uppercase text-[#4a3208] font-bold ring-1 ring-[#8a6416]/30">
                <Crown size={11} strokeWidth={2} /> Why Divine
              </div>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-tight text-[#050505]">
                A house of <span className="italic text-gold-grad">quiet luxury</span>, loud only in beauty.
              </h3>
              <ul className="mt-5 space-y-2">
                {[{
                i: Heart,
                t: "Every event assigned a lead designer plus concierge"
              }, {
                i: Star,
                t: "Sourcing from Parisian divins and regional artisans"
              }, {
                i: Cake,
                t: "Birthday, wedding, corporate. One aesthetic bar."
              }, {
                i: Sparkles,
                t: "Signature scent, playlist and lighting per event"
              }].map((r, idx) => <li key={r.t} className="group/row relative flex items-start gap-4 rounded-lg pl-5 pr-3 py-2 border-l-2 border-[#8a6416]/25 transition-all duration-500 hover:border-[#b8892b] hover:bg-gradient-to-r hover:from-[#e6c785]/15 hover:to-transparent hover:translate-x-1">
                    <span className="absolute -left-[11px] top-3 w-5 h-5 rounded-full bg-[#faf7f0] border border-[#8a6416]/50 flex items-center justify-center font-sans text-[9px] font-bold text-[#4a3208] tracking-wider shadow-sm">0{idx + 1}</span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#f7f0dd] to-[#d4b56a] ring-1 ring-[#8a6416]/40 shadow-[inset_0_0_10px_rgba(212,181,106,0.5)] transition-transform duration-500 group-hover/row:rotate-[15deg] group-hover/row:scale-110">
                      <r.i size={16} className="text-[#4a3208]" strokeWidth={2} />
                    </span>
                    <span className="flex-1 pt-1">
                      <span className="block font-serif text-lg text-[#050505] leading-snug">{r.t}</span>
                      <span className="mt-1 block h-px w-8 group-hover/row:w-full bg-gradient-to-r from-[#8a6416] via-[#b8892b] to-transparent transition-all duration-700" />
                    </span>
                  </li>)}
              </ul>
            </div>
            <div className={`absolute inset-0 transition-all duration-1000 ${showcaseMode === "text" ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}>
              <div className="grid grid-cols-2 grid-rows-2 gap-1 w-full h-full p-4">
                <img src={lux4} alt="" loading="lazy" className="w-full h-full object-cover row-span-2 transition-transform duration-[1400ms] group-hover:scale-110" />
                <img src={lux1} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-110" />
                <img src={showcase} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-110" />
              </div>
              <div className="absolute bottom-6 right-6 flex items-center gap-2 rounded-full bg-black/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.4em] text-[#f0d78a] backdrop-blur-md ring-1 ring-[#b8892b]/50">
                <Sparkles size={12} strokeWidth={2} /> Curated Details
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE DIVIN METHOD section removed per client request */}

      {/* GALLERY */}
      <section id="gallery" className="relative overflow-hidden bg-[#fbf8f0] py-14 lg:py-20 text-[#0a0a0a]">
        <div className="absolute inset-x-0 top-0 h-px gold-line" />
        <div className="absolute inset-0 pointer-events-none opacity-70 gallery-linen" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-16">
          <div className="reveal flex flex-col items-center text-center">
            <div className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.55em] text-[#6b4a0e]">
              <FloralOrn side="left" /> The Golden Light Register <FloralOrn side="right" />
            </div>
            <h2 className="reveal-heading font-display leading-[1.05] text-[#0a0a0a] min-h-[5rem] lg:min-h-[7rem] flex items-center justify-center px-2">
              <span key={momentIdx} className={`transition-all duration-500 max-w-6xl ${momentIdx === 2 ? "italic text-gold-grad text-5xl lg:text-7xl tracking-tight drop-shadow-[0_4px_18px_rgba(184,137,43,0.35)]" : momentIdx === 1 ? "text-4xl lg:text-6xl" : "text-3xl lg:text-5xl"}`}>
                {["A Journey of a Lifetime", "Two Hearts, One Promise", "The Union of Two Souls"][momentIdx].slice(0, momentTyped)}
                <span className="type-caret" aria-hidden />
              </span>
            </h2>
            <p className="mt-3 max-w-2xl font-serif text-lg leading-relaxed text-[#1a1410] lg:text-xl">
              A quieter kind of grandeur: candle rows, champagne glints, softened florals and rooms composed like heirloom portraits.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="reveal relative overflow-hidden min-h-[520px] bg-[#0a0705] shadow-[0_35px_90px_-45px_rgba(74,50,8,0.85)] lg:col-span-7 lg:h-[780px] lg:min-h-0">
              {HERO_IMAGES.map((src, i) => {
              const activeIndex = (heroImageIdx + 2) % HERO_IMAGES.length;
              return <img key={src} src={src} alt="" aria-hidden loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out ${i === activeIndex ? "opacity-100 animate-hero-zoom" : "opacity-0"}`} />;
            })}
              <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/18 to-black/20" />
              <div className="absolute inset-6 border border-[#e6c785]/55" />
              <div className="absolute inset-10 border border-[#e6c785]/25" />
              <div className="absolute left-8 top-8 flex items-center gap-3 bg-black/55 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.45em] text-[#e6c785] backdrop-blur">
                <Play size={13} fill="#e6c785" /> Event Film
              </div>
              <div className="absolute bottom-8 left-8 right-8 grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.55em] text-[#e6c785]">Ceremony Stage, candle wash</div>
                  <div className="mt-3 font-display text-5xl leading-none text-white lg:text-7xl">
                    Light as an <span className="block italic text-gold-bright">Experience</span>
                  </div>
                </div>
                <div className="border border-[#e6c785]/50 bg-black/55 px-5 py-4 text-right backdrop-blur">
                  <div className="font-display text-5xl lg:text-6xl text-[#f5deb3] leading-none">01</div>
                  <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.35em] text-[#f5eede]">Playing now</div>
                </div>
              </div>
              {/* Top-right spinning badge */}
              <div className="absolute top-6 right-6 w-20 h-20 z-[5]">
                <div className="absolute inset-0 rounded-full bg-white border border-[#8a6416]/70 shadow-[0_10px_25px_-10px_rgba(74,50,8,0.55)]" />
                <div className="animate-spin-slow absolute inset-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <defs><path id="badgeCircleGallery" d="M50,50 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0" /></defs>
                    <text className="font-display" fill="#4a3208" fontSize="9.5" letterSpacing="2.6">
                      <textPath href="#badgeCircleGallery">DIVIN  •  DIVIN  •  ATL  •  2013  •</textPath>
                    </text>
                  </svg>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Crown className="text-[#4a3208]" size={20} strokeWidth={1.6} />
                </div>
              </div>

              {/* Floating polaroid removed per request */}

              {/* Sprig — top right */}
              <img src={cutoutSprig} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute -right-14 -top-10 w-24 lg:w-32 float-gentle drop-shadow-[0_15px_25px_rgba(0,0,0,0.3)] rotate-[22deg] z-[6]" style={{
              animationDelay: "0.8s"
            }} />
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5 lg:h-[780px]">
              <div className="reveal reveal-delay-1 relative overflow-visible bg-white p-8 shadow-[0_30px_80px_-55px_rgba(74,50,8,0.7)] lg:p-10">
                <div className="absolute inset-3 border border-[#8a6416]/35" />
                {/* Bouquet moved here from First Dance card — top-right corner */}
                <img src={cutoutRoses} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute -top-10 -right-10 w-32 lg:w-40 rotate-[14deg] float-gentle drop-shadow-[0_20px_30px_rgba(0,0,0,0.4)] z-[9] opacity-95" style={{
                filter: "hue-rotate(-25deg) saturate(1.35) brightness(1.05) sepia(0.15)"
              }} />
                <div className="relative">
                  <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.5em] text-[#6b4a0e]">
                    <Crown size={14} /> Signature Story
                  </div>
                  <p className="mt-5 font-serif text-2xl italic leading-snug text-[#1a1410] lg:text-3xl">
                    &ldquo;The room should feel discovered, not decorated.&rdquo;
                  </p>
                  
                  <div className="mt-5 grid grid-cols-3 gap-4 text-center">
                    {[{
                    n: "1.2k",
                    l: "Candle points"
                  }, {
                    n: "48h",
                    l: "Install window"
                  }, {
                    n: "27",
                    l: "Hands onsite"
                  }].map(s => <div key={s.l}>
                        <div className="font-display text-4xl lg:text-5xl text-gold-grad leading-none">{s.n}</div>
                        <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#050505]">{s.l}</div>
                      </div>)}
                  </div>
                </div>
              </div>

              <div className="grid flex-1 gap-3 sm:grid-cols-2 lg:min-h-0 pt-2">
                {[{
                img: lux2,
                t: "First Dance",
                k: "Silk light",
                flower: cutoutRoses,
                floralClass: "-top-10 -left-10 w-32 lg:w-40 rotate-[-14deg]",
                floralStyle: {
                  filter: "hue-rotate(-25deg) saturate(1.35) brightness(1.05) sepia(0.15)"
                }
              }, {
                img: collage1,
                t: "Private Dinner",
                k: "Gilded table",
                flower: cutoutSprig,
                floralClass: "bottom-3 right-3 w-16 lg:w-20 rotate-[-14deg]",
                floralStyle: {}
              }].map((item, i) => <div key={item.t} className={`reveal reveal-delay-${i + 2} relative h-[300px] overflow-visible group lg:h-full ${i % 2 === 0 ? "rotate-[-0.6deg]" : "rotate-[0.6deg]"} hover:rotate-0 transition-transform duration-700`}>
                    <div className="relative h-full w-full overflow-hidden bg-black rounded-sm shadow-[0_25px_60px_-25px_rgba(74,50,8,0.7)] group-hover:shadow-[0_40px_90px_-25px_rgba(184,137,43,0.9)] ring-1 ring-[#8a6416]/25 group-hover:ring-[#e6c785] transition-shadow duration-700">
                      <img src={item.img} alt={item.t} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                      {/* gold sheen gradient border */}
                      <div className="pointer-events-none absolute inset-0 p-[1.5px] bg-[conic-gradient(from_140deg,rgba(230,199,133,0.85),rgba(74,50,8,0.05),rgba(230,199,133,0.7),rgba(74,50,8,0.05),rgba(230,199,133,0.85))] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude] opacity-70 group-hover:opacity-100 transition-opacity duration-700" />
                      <div className="absolute inset-4 border border-[#e6c785]/45 group-hover:border-[#e6c785] transition-colors" />
                      {/* corner ornaments */}
                      <span className="corner-orn top-3 left-3 border-t border-l border-r-0 border-b-0" />
                      <span className="corner-orn top-3 right-3 border-t border-r border-l-0 border-b-0" />
                      <span className="corner-orn bottom-3 left-3 border-b border-l border-t-0 border-r-0" />
                      <span className="corner-orn bottom-3 right-3 border-b border-r border-t-0 border-l-0" />
                      {/* soft gold aura on hover */}
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(230,199,133,0.35),transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                      <div className="absolute bottom-6 left-6 right-6 z-[5]">
                        <div className="font-display italic text-3xl text-white leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">{item.t}</div>
                        
                      </div>
                    </div>
                    {/* small unique cutout floral overlapping the card */}
                    {/* First Dance bouquet removed per request — relocated to Signature Story box */}
                  </div>)}
              </div>

              <div className="reveal reveal-delay-4 grid grid-cols-2 gap-px overflow-hidden bg-[#8a6416]/45 p-px">
                {[{
                icon: Flower2,
                t: "Florals",
                d: "Low, lush, fragrant"
              }, {
                icon: Lightbulb,
                t: "Lighting",
                d: "Warm cinematic wash"
              }, {
                icon: Music2,
                t: "Atmosphere",
                d: "Softly scored rooms"
              }, {
                icon: Gem,
                t: "Rentals",
                d: "Crystal, linen, gilt"
              }].map(m => <div key={m.t} className="mini-flip group/mini relative h-[112px] bg-[#fbf8f0]">
                    <div className="mini-flip-inner">
                      <div className="mini-flip-face mini-flip-front p-5">
                        <m.icon className="text-[#6b4a0e]" size={18} strokeWidth={1.6} />
                        <div className="mt-3 font-display text-xl">{m.t}</div>
                        <div className="mt-1 font-serif text-base leading-tight text-[#1a1410]">{m.d}</div>
                      </div>
                      <div className="mini-flip-face mini-flip-back p-5 bg-gradient-to-br from-[#1a1006] via-[#3d2807] to-[#8a6416] text-[#f5deb3] flex flex-col items-center justify-center text-center">
                        <Sparkles size={16} className="text-[#e6c785] mb-2" />
                        <div className="font-display italic text-xl leading-tight">Divine</div>
                        <div className="font-display italic text-lg text-[#e6c785] leading-tight">Celebration</div>
                      </div>
                    </div>
                  </div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 lg:py-20 px-6 lg:px-16 max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <div className="reveal relative gold-frame bg-black text-white p-10 overflow-hidden min-h-[520px] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-[#e6c785] text-[11px] tracking-[0.5em] uppercase mb-5 font-semibold">
                  <Feather size={14} /> Concierge Notes
                </div>
                <h2 className="font-display text-5xl lg:text-6xl leading-[1.04]">
                  Answers,<br />
                  <span className="italic text-gold-bright">Softly Told.</span>
                </h2>
                <p className="mt-6 font-serif text-lg text-[#f5eede] leading-relaxed">
                  The questions we are asked most often, answered with the same care with which we set a table for two hundred.
                </p>
              </div>
              <div className="mt-10 space-y-3">
                <div className="flex items-center gap-3 text-sm"><Phone size={16} className="text-[#e6c785]" /><span className="font-serif text-[#f5eede]">678 462 1242</span></div>
                <div className="flex items-center gap-3 text-sm"><Mail size={16} className="text-[#e6c785]" /><span className="font-serif text-[#f5eede]">info@dcatl.net</span></div>
                <Link to="/" hash="contact" className="mt-4 group inline-flex items-center gap-3 bg-gradient-to-r from-[#4a3208] via-[#8a6416] to-[#e6c785] text-black px-6 py-3 tracking-[0.3em] text-[11px] uppercase font-bold shine-on-hover">
                  Ask Divine
                  <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </div>
              <Diamond className="absolute -top-4 -right-4 text-[#e6c785]/25" size={140} />
              <Crown className="absolute -bottom-4 -left-4 text-[#e6c785]/15" size={120} />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {FAQS.map((f, i) => {
            const open = openFaq === i;
            return <div key={f.q} className={`group relative overflow-hidden rounded-xl transition-all duration-500 ${open ? "bg-gradient-to-br from-[#faf7f0] via-[#f5eede] to-[#faf7f0] shadow-[0_30px_80px_-30px_rgba(107,74,14,0.55)] ring-1 ring-[#6b4a0e]/50" : "bg-white ring-1 ring-[#8a6416]/25 hover:ring-[#6b4a0e]/70 hover:shadow-[0_20px_50px_-30px_rgba(107,74,14,0.4)]"}`}>
                  {/* gold gradient accent bar on the left */}
                  <span className={`absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#e6c785] via-[#b8892b] to-[#4a3208] transition-opacity duration-500 ${open ? "opacity-100" : "opacity-40 group-hover:opacity-90"}`} />
                  {/* faint corner ornament */}
                  <span className={`pointer-events-none absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br from-[#e6c785]/25 to-transparent transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0 group-hover:opacity-70"}`} />

                  <button type="button" onClick={() => setOpenFaq(open ? -1 : i)} className="relative w-full flex items-center justify-between gap-6 text-left px-6 py-5">
                    <div className="flex items-center gap-5">
                      <span className={`font-display italic text-2xl leading-none transition-colors ${open ? "text-gold-grad" : "text-[#8a6416]/50 group-hover:text-[#8a6416]"}`}>0{i + 1}</span>
                      <span className={`h-8 w-px transition-colors ${open ? "bg-[#8a6416]" : "bg-[#8a6416]/30"}`} />
                      <div className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-500 ${open ? "border-[#4a3208] bg-black shadow-[0_10px_25px_-10px_rgba(74,50,8,0.8)]" : "border-[#8a6416]/60 bg-white group-hover:border-[#4a3208] group-hover:rotate-6"}`}>
                        <f.i size={16} className={open ? "text-[#e6c785]" : "text-[#6b4a0e]"} strokeWidth={1.7} />
                      </div>
                      <span className="font-display text-xl lg:text-2xl text-[#0a0a0a] leading-snug">{f.q}</span>
                    </div>
                    <span className={`shrink-0 w-10 h-10 rounded-full border flex items-center justify-center transition-all font-bold text-lg ${open ? "border-[#4a3208] bg-gradient-to-br from-[#4a3208] to-[#8a6416] text-[#e6c785] rotate-45 shadow-[0_10px_25px_-10px_rgba(74,50,8,0.7)]" : "border-[#6b4a0e] text-[#4a3208] group-hover:bg-[#faf7f0]"}`}>
                      +
                    </span>
                  </button>
                  <div className={`grid transition-all duration-500 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <div className="relative px-6 pb-6 pl-[7.5rem]">
                        <span className="absolute left-[5.5rem] top-0 bottom-6 w-px bg-gradient-to-b from-[#8a6416] via-[#b8892b] to-transparent" />
                        <p className="text-[#0a0a0a] leading-relaxed font-serif text-lg">{f.a}</p>
                      </div>
                    </div>
                  </div>
                </div>;
          })}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>;
}