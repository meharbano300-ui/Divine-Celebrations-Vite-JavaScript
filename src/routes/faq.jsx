import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Crown, Sparkles, Feather, Diamond, Heart, Gem, Scissors, Wine, Music2, Camera, MapPin, CalendarHeart, ArrowUpRight, Plus, Minus, Truck, Clock, Phone, UserCheck } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { FloralOrn } from "@/components/site/FloralOrn";
import { useRevealOnScroll } from "@/components/site/useReveal";
import heroChandelier from "@/assets/12.jpg";
import lux1 from "@/assets/lux-1.jpg";
import collage2 from "@/assets/collage-2.jpg";
import collage4 from "@/assets/collage-4.jpg";
export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [{
      title: "FAQ — Divine · Answers, Softly Said"
    }, {
      name: "description",
      content: "Everything you might quietly wonder about working with Divine — booking, pricing, florals, timelines, travel and the way we care for a room."
    }, {
      property: "og:title",
      content: "FAQ — Divine"
    }, {
      property: "og:description",
      content: "Answers, softly said. Booking, timelines, florals, travel and the atelier's care for a room."
    }]
  }),
  component: FAQPage
});

/* -------------------------------------------------------------------------- */
/*  FAQ DATA — each item has a distinct visual "style" so no two look alike   */
/* -------------------------------------------------------------------------- */

const FAQS = [{
  n: "01",
  q: "Do you have a delivery minimum?",
  a: "Yes, your minimum order must be $200 before delivery charges are applied. For deliveries over 50 miles please call for delivery minimum.",
  icon: Truck,
  style: "envelope"
}, {
  n: "02",
  q: "How far do you deliver?",
  a: "Our maximum deliver is 300 miles from zip code 30281. Delivery charges are not included in rental or design prices.",
  icon: MapPin,
  style: "postcard",
  img: collage4
}, {
  n: "03",
  q: "How far in advance should I place my order?",
  a: "Generally, rental reservations should be placed as soon as you know the details of your celebration. There are limited quantities of some of our most popular items so locking in your date as soon as possible is recommended.",
  icon: CalendarHeart,
  style: "invitation",
  img: heroChandelier
}, {
  n: "04",
  q: "Do you require a deposit?",
  a: "Yes, there are two types of deposits. The first is a nonrefundable deposit to reserve your date for rentals and design services. The second is a refundable security deposit for all rentals that are picked up at our studio.",
  icon: Gem,
  style: "ledger"
}, {
  n: "05",
  q: "What if I cancel my event?",
  a: "Refunds due to cancellation are not given but we will be happy to reschedule your celebration. Cancellation of any events requiring fresh florals must be cancelled 7 days prior your date. Any cancellation after the 7 day window the client is responsible for the cost of reordering florals for the new scheduled date.",
  icon: Scissors,
  style: "circular"
}, {
  n: "06",
  q: "How long is the rental period?",
  a: "Rental duration is usually 8 hours for rentals that require delivery and 2 days for rentals picked up at our studio. Please give us a call for more information.",
  icon: Clock,
  style: "vertical-tab"
}, {
  n: "07",
  q: "How do I contact your company on the day of delivery?",
  a: "Please call or text (404)488-0898. Please be sure to include your name in the body of your text.",
  icon: Phone,
  style: "stamp"
}, {
  n: "08",
  q: "Do I need to be present for delivery?",
  a: "If you are unavailable please have a knowledgeable adult to direct our delivery team of where rentals will be placed and also sign that all items were received in good condition.",
  icon: UserCheck,
  style: "ribbon"
}];

/* -------------------------------------------------------------------------- */
/*  HERO                                                                       */
/* -------------------------------------------------------------------------- */
function FAQHero() {
  return <section className="relative min-h-[78vh] w-full overflow-hidden bg-black text-white flex items-center">
      <img src={lux1} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-100 animate-ken" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-black/55" />

      {/* frame */}
      <div className="absolute inset-6 border border-[#e6c785]/40 pointer-events-none" />
      <div className="absolute inset-10 border border-[#e6c785]/15 pointer-events-none" />

      {/* floating glyphs */}
      <div className="pointer-events-none absolute top-24 right-20 text-[#e6c785]/40 float-gentle">
        <Sparkles size={26} />
      </div>
      <div className="pointer-events-none absolute bottom-32 left-24 text-[#e6c785]/30 float-gentle" style={{
      animationDelay: "1.4s"
    }}>
        <Diamond size={22} />
      </div>
      <div className="pointer-events-none absolute top-1/2 left-16 text-[#e6c785]/25 float-gentle" style={{
      animationDelay: "0.7s"
    }}>
        <Feather size={20} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-16 pt-32 pb-16 text-center w-full">
        <div className="flex items-center justify-center gap-3 text-[#f0d78a] text-[11px] tracking-[0.5em] uppercase mb-6 font-semibold">
          <FloralOrn side="left" dark /> Frequently, Quietly Asked <FloralOrn side="right" dark />
        </div>

        {/* Editorial split heading */}
        <h1 className="font-display leading-[0.95] text-[clamp(2rem,5vw,5rem)] whitespace-nowrap">
          <span>Questions,&nbsp;</span>
          <span className="italic" style={{
          color: "#f5deb3",
          textShadow: "0 2px 0 #4a3208, 0 4px 30px rgba(0,0,0,0.9), 0 0 60px rgba(230,199,133,0.5)"
        }}>
            gently answered.
          </span>
        </h1>

        <p className="mt-8 max-w-2xl mx-auto font-serif text-lg lg:text-xl text-[#f5eede] leading-relaxed">
          Eight of the questions we are asked most often.
        </p>

        {/* small nav chips to jump to a question */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {FAQS.map(f => <a key={f.n} href={`#q-${f.n}`} className="px-3 py-1.5 border border-[#e6c785]/40 text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition-colors text-[10px] tracking-[0.35em] uppercase font-semibold">
              {f.n}
            </a>)}
        </div>
      </div>
    </section>;
}

/* -------------------------------------------------------------------------- */
/*  A SINGLE FAQ CARD — its layout depends on `style`                          */
/* -------------------------------------------------------------------------- */
function FAQCard({
  item,
  index
}) {
  const [open, setOpen] = useState(index === 0);
  const Icon = item.icon;
  const align = index % 2 === 0 ? "left" : "right";

  /* shared header row used inside several styles */
  const HeaderRow = <button onClick={() => setOpen(v => !v)} className="group w-full flex items-start gap-3 sm:gap-5 text-left">
      <span className="shrink-0 w-9 h-9 sm:w-14 sm:h-14 rounded-full border border-[#8a6416]/60 flex items-center justify-center bg-white text-[#4a3208] shadow-[0_10px_30px_-15px_rgba(74,50,8,0.6)] transition-transform group-hover:rotate-[8deg]">
        <Icon size={16} strokeWidth={1.5} className="sm:hidden" />
        <Icon size={22} strokeWidth={1.5} className="hidden sm:block" />
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-[10px] tracking-[0.5em] uppercase text-[#4a3208]/80 font-bold">
          Question · {item.n}
        </div>
        <h3 className="mt-1 font-display text-lg sm:text-2xl lg:text-[26px] leading-snug text-[#050505]">
          {item.q}
        </h3>
      </div>
      <span className={`shrink-0 w-7 h-7 sm:w-10 sm:h-10 rounded-full border border-[#8a6416] flex items-center justify-center text-[#4a3208] bg-[#faf7f0] transition-transform duration-500 ${open ? "rotate-180" : ""}`}>
        {open ? <Minus size={12} className="sm:hidden" /> : <Plus size={12} className="sm:hidden" />}
        {open ? <Minus size={16} className="hidden sm:block" /> : <Plus size={16} className="hidden sm:block" />}
      </span>
    </button>;
  const AnswerBlock = <div className={`overflow-hidden transition-all duration-700 ease-out ${open ? "grid-rows-[1fr] opacity-100 mt-6" : "grid-rows-[0fr] opacity-0 mt-0"} grid`}>
      <div className="min-h-0">
        <p className="font-serif text-lg text-[#1a1410] leading-relaxed italic">
          &ldquo;{item.a}&rdquo;
        </p>
        {item.detail && <>
            <div className="mt-5 h-px w-16 bg-gradient-to-r from-[#4a3208] via-[#8a6416] to-transparent" />
            <p className="mt-4 font-serif text-[15px] text-[#1a1410]/85 leading-relaxed">
              {item.detail}
            </p>
          </>}
      </div>
    </div>;

  /* -------- STYLE VARIANTS -------- */

  if (item.style === "envelope") {
    // ivory envelope with wax-seal medallion
    return <article id={`q-${item.n}`} className="reveal from-left relative">
        <div className="relative bg-[#faf7f0] border border-[#8a6416]/50 p-8 shadow-[0_25px_60px_-40px_rgba(74,50,8,0.6)]">
          {/* envelope fold */}
          <span className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[80px] border-r-[80px] border-t-[40px] border-l-transparent border-r-transparent border-t-[#f0ead6]" />
          {/* wax seal */}
          <span className="absolute -top-6 -right-6 w-16 h-16 rounded-full bg-gradient-to-br from-[#8a6416] via-[#4a3208] to-[#2a1c04] flex items-center justify-center text-[#f5deb3] shadow-[0_15px_30px_-10px_rgba(74,50,8,0.8)] rotate-[-8deg]">
            <Crown size={22} />
          </span>
          {HeaderRow}
          {AnswerBlock}
        </div>
      </article>;
  }
  if (item.style === "invitation") {
    // formal invitation with ornamental frame + optional image strip on the side
    return <article id={`q-${item.n}`} className="reveal">
        <div className="relative grid md:grid-cols-[1fr_240px] gap-0 border-2 border-double border-[#8a6416] bg-white shadow-[0_30px_70px_-40px_rgba(74,50,8,0.55)]">
          <div className="p-8">
            <div className="flex items-center justify-between mb-4">
              <FloralOrn side="left" />
              <span className="text-[10px] tracking-[0.5em] uppercase text-[#4a3208] font-bold">
                Invitation No. {item.n}
              </span>
              <FloralOrn side="right" />
            </div>
            {HeaderRow}
            {AnswerBlock}
          </div>
          {item.img && <div className="relative min-h-[240px] hidden md:block border-l border-[#8a6416]/50 overflow-hidden">
              <img src={item.img} alt="" className="absolute inset-0 w-full h-full object-cover animate-ken" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white text-[10px] tracking-[0.4em] uppercase font-bold">
                Divine · Est. 2026
              </div>
            </div>}
        </div>
      </article>;
  }
  if (item.style === "postcard") {
    // horizontal postcard with stamp and postmark
    return <article id={`q-${item.n}`} className={`reveal ${align === "right" ? "from-right" : "from-left"}`}>
        <div className="relative bg-[#faf7f0] border border-[#8a6416]/60 shadow-[0_20px_50px_-30px_rgba(74,50,8,0.5)] grid md:grid-cols-[220px_1fr]">
          {item.img && <div className="relative min-h-[200px] overflow-hidden">
              <img src={item.img} alt="" className="absolute inset-0 w-full h-full object-cover animate-ken" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-black/50" />
            </div>}
          <div className="p-7 relative">
            {/* stamp */}
            <div className="absolute top-4 right-4 w-16 h-20 border-2 border-dashed border-[#8a6416] bg-white flex items-center justify-center text-[#4a3208] rotate-3">
              <div className="text-center">
                <Diamond size={16} className="mx-auto" />
                <div className="mt-1 text-[8px] tracking-[0.3em] font-bold">GA · US</div>
              </div>
            </div>
            {/* postmark */}
            <div className="absolute top-6 right-24 w-16 h-16 rounded-full border-2 border-[#8a6416]/40 rotate-[-12deg] flex items-center justify-center text-[#8a6416]/60 text-[7px] tracking-[0.2em] font-bold">
              STOCKBRIDGE
            </div>
            {HeaderRow}
            {AnswerBlock}
          </div>
        </div>
      </article>;
  }
  if (item.style === "polaroid") {
    // polaroid frame with image on top, caption below
    return <article id={`q-${item.n}`} className="reveal from-right">
        <div className="relative bg-white p-4 pb-8 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)] rotate-[-1.5deg] hover:rotate-0 transition-transform duration-500">
          {item.img && <div className="relative aspect-[4/3] overflow-hidden bg-black">
              <img src={item.img} alt="" className="absolute inset-0 w-full h-full object-cover animate-ken" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute top-3 left-3 text-white text-[10px] tracking-[0.4em] uppercase font-bold drop-shadow-lg">
                No. {item.n}
              </div>
            </div>}
          <div className="mt-6 px-2">
            {HeaderRow}
            {AnswerBlock}
          </div>
        </div>
      </article>;
  }
  if (item.style === "vertical-tab") {
    // side gold tab with big vertical number
    return <article id={`q-${item.n}`} className="reveal from-left">
        <div className="relative grid grid-cols-[44px_1fr] sm:grid-cols-[80px_1fr] bg-white border border-[#8a6416]/50 shadow-[0_20px_50px_-30px_rgba(74,50,8,0.5)]">
          <div className="relative bg-gradient-to-b from-[#4a3208] via-[#8a6416] to-[#4a3208] flex items-center justify-center">
            <div className="text-[#f5deb3] font-display text-2xl sm:text-5xl -rotate-90 tracking-tight">
              {item.n}
            </div>
            <span className="absolute inset-y-2 right-1 w-px bg-[#f5deb3]/40" />
          </div>
          <div className="p-4 sm:p-8">
            {HeaderRow}
            {AnswerBlock}
          </div>
        </div>
      </article>;
  }
  if (item.style === "ledger") {
    // handwritten ledger / notebook with ruled lines
    return <article id={`q-${item.n}`} className="reveal from-right">
        <div className="relative bg-[#fdfbf3] border border-[#8a6416]/40 shadow-[0_25px_60px_-40px_rgba(74,50,8,0.5)] p-8" style={{
        backgroundImage: "repeating-linear-gradient(to bottom, transparent 0, transparent 31px, rgba(138,100,22,0.14) 32px)"
      }}>
          {/* red margin */}
          <span className="absolute inset-y-0 left-14 w-px bg-red-400/40" />
          <div className="pl-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] tracking-[0.5em] uppercase text-[#4a3208] font-bold">
                Ledger — Entry {item.n}
              </span>
              <Scissors size={16} className="text-[#8a6416]" />
            </div>
            {HeaderRow}
            {AnswerBlock}
          </div>
        </div>
      </article>;
  }
  if (item.style === "circular") {
    // dark medallion header with gold ring
    return <article id={`q-${item.n}`} className="reveal">
        <div className="relative bg-black text-white border border-[#e6c785]/40 p-5 sm:p-8 overflow-hidden">
          <span className="absolute -top-24 -right-24 w-64 h-64 rounded-full border border-[#e6c785]/20 animate-spin-slow" />
          <span className="absolute -bottom-32 -left-24 w-72 h-72 rounded-full border border-[#e6c785]/10 animate-spin-slow" />
          <div className="relative flex items-start gap-3 sm:gap-6">
            <div className="shrink-0 w-14 h-14 sm:w-24 sm:h-24 rounded-full border-2 border-[#e6c785] flex items-center justify-center bg-black">
              <div className="text-center">
                <div className="font-display text-xl sm:text-3xl text-[#e6c785] leading-none">{item.n}</div>
                <div className="mt-1 text-[8px] tracking-[0.4em] uppercase text-[#e6c785]/80 hidden sm:block">Ask</div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <button onClick={() => setOpen(v => !v)} className="w-full text-left">
                <div className="text-[10px] tracking-[0.5em] uppercase text-[#e6c785]/80 font-bold flex items-center gap-2">
                  <Icon size={14} /> Question · {item.n}
                </div>
                <h3 className="mt-2 font-display text-lg sm:text-2xl lg:text-3xl leading-snug">
                  {item.q}
                </h3>
              </button>
              <div className={`overflow-hidden transition-all duration-700 grid ${open ? "grid-rows-[1fr] opacity-100 mt-5" : "grid-rows-[0fr] opacity-0 mt-0"}`}>
                <div className="min-h-0">
                  <p className="font-serif italic text-lg text-[#f5eede] leading-relaxed">
                    &ldquo;{item.a}&rdquo;
                  </p>
                  {item.detail && <>
                      <div className="mt-5 h-px w-16 bg-gradient-to-r from-[#e6c785] to-transparent" />
                      <p className="mt-4 font-serif text-[15px] text-[#f5eede]/85 leading-relaxed">
                        {item.detail}
                      </p>
                    </>}
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(v => !v)} className="shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[#e6c785] flex items-center justify-center text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition-colors" aria-label="Toggle answer">
              {open ? <Minus size={16} /> : <Plus size={16} />}
            </button>
          </div>
        </div>
      </article>;
  }
  if (item.style === "stamp") {
    // wax stamp / seal card
    return <article id={`q-${item.n}`} className="reveal from-left">
        <div className="relative bg-white border border-[#8a6416]/50 p-8 shadow-[0_25px_60px_-40px_rgba(74,50,8,0.5)]">
          {/* diagonal stamp */}
          <div className="absolute -top-4 -left-4 rotate-[-8deg] px-5 py-2 border-2 border-[#4a3208] text-[#4a3208] bg-[#faf7f0] text-[10px] tracking-[0.4em] uppercase font-bold">
            Signed · Divine
          </div>
          <div className="flex justify-end mb-3">
            <Wine size={20} className="text-[#8a6416]" />
          </div>
          {HeaderRow}
          {AnswerBlock}
          <div className="mt-6 flex items-center justify-end gap-3">
            <span className="font-display italic text-lg text-gold-grad">— Studio</span>
            <div className="w-16 h-px bg-[#8a6416]" />
          </div>
        </div>
      </article>;
  }
  if (item.style === "ribbon") {
    // gold ribbon banner across top
    return <article id={`q-${item.n}`} className="reveal from-right">
        <div className="relative bg-[#faf7f0] border border-[#8a6416]/40 shadow-[0_25px_60px_-40px_rgba(74,50,8,0.5)]">
          <div className="relative bg-gradient-to-r from-[#4a3208] via-[#8a6416] to-[#4a3208] text-[#f5deb3] px-8 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3 text-[10px] tracking-[0.5em] uppercase font-bold">
              <Music2 size={14} /> Timeline · {item.n}
            </div>
            <div className="font-display italic text-lg">the evening, unhurried</div>
          </div>
          <div className="p-8">
            {HeaderRow}
            {AnswerBlock}
          </div>
        </div>
      </article>;
  }
  if (item.style === "gallery") {
    // large gallery-style with full-bleed image and floating card
    return <article id={`q-${item.n}`} className="reveal">
        <div className="relative overflow-hidden border border-[#8a6416]/60 min-h-[440px] shadow-[0_30px_70px_-40px_rgba(74,50,8,0.55)]">
          {item.img && <>
              <img src={item.img} alt="" className="absolute inset-0 w-full h-full object-cover animate-ken" />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/85 via-black/40 to-transparent" />
            </>}
          {/* corner ornaments */}
          <span className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#e6c785]" />
          <span className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#e6c785]" />
          <span className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[#e6c785]" />
          <span className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#e6c785]" />

          <div className="relative p-8 lg:p-12 max-w-2xl">
            <div className="text-[10px] tracking-[0.5em] uppercase text-[#e6c785] font-bold flex items-center gap-2">
              <Camera size={14} /> Gallery · {item.n}
            </div>
            <button onClick={() => setOpen(v => !v)} className="mt-3 text-left w-full">
              <h3 className="font-display text-3xl lg:text-4xl text-white leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                {item.q}
              </h3>
            </button>
            <div className={`overflow-hidden transition-all duration-700 grid ${open ? "grid-rows-[1fr] opacity-100 mt-5" : "grid-rows-[0fr] opacity-0 mt-0"}`}>
              <div className="min-h-0">
                <p className="font-serif italic text-lg text-[#f5eede] leading-relaxed">
                  &ldquo;{item.a}&rdquo;
                </p>
                {item.detail && <>
                    <div className="mt-5 h-px w-16 bg-gradient-to-r from-[#e6c785] to-transparent" />
                    <p className="mt-4 font-serif text-[15px] text-[#f5eede]/85 leading-relaxed">
                      {item.detail}
                    </p>
                  </>}
              </div>
            </div>
            <button onClick={() => setOpen(v => !v)} className="mt-6 inline-flex items-center gap-2 text-[#e6c785] hover:text-white transition-colors text-[10px] tracking-[0.4em] uppercase font-bold">
              {open ? "Close" : "Read the answer"}
              <ArrowUpRight size={14} className={`transition-transform ${open ? "rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </article>;
  }

  // fallback (unused)
  return null;
}

/* -------------------------------------------------------------------------- */
/*  MAIN PAGE                                                                  */
/* -------------------------------------------------------------------------- */
function FAQPage() {
  useRevealOnScroll();
  return <div className="min-h-screen bg-white text-[#0a0a0a] overflow-x-clip">
      <SiteHeader />

      <FAQHero />

      {/* FAQ list — each question a different visual style */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-white via-[#faf7f0]/40 to-white">
        {/* vertical center rail — the "story thread" */}
        <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-[#8a6416]/30 to-transparent hidden lg:block" />

        <div className="relative max-w-5xl mx-auto px-6 lg:px-8 space-y-14">
          {FAQS.map((f, i) => <FAQCard key={f.n} item={f} index={i} />)}
        </div>
      </section>

      {/* Still curious CTA */}
      <section className="relative text-white py-20 overflow-hidden">
        <img src={collage2} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-40 animate-ken" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/70 to-black/90" />
        <div className="absolute inset-6 border border-[#e6c785]/25 pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 lg:px-16 text-center">
          <div className="flex items-center justify-center gap-3 text-[#e6c785] text-[11px] tracking-[0.5em] uppercase mb-5 font-semibold">
            <FloralOrn side="left" dark /> Still Wondering <FloralOrn side="right" dark />
          </div>
          <h2 className="font-display text-3xl lg:text-5xl leading-tight">
            A quieter answer, <span className="italic text-gold-bright">over tea.</span>
          </h2>
          <p className="mt-5 font-serif text-lg text-[#f5eede] leading-relaxed max-w-2xl mx-auto">
            If your question is not here, write to Divine. We answer every note by hand.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
            <Link to="/about" className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#4a3208] via-[#8a6416] to-[#d4b56a] text-black px-8 py-4 tracking-[0.3em] text-xs uppercase font-bold shine-on-hover">
              <Heart size={14} /> Write to Divine
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <Link to="/services" className="inline-flex items-center gap-3 border border-[#e6c785] text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition-colors px-8 py-4 tracking-[0.3em] text-xs uppercase font-semibold">
              <Crown size={14} /> Explore Services
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>;
}