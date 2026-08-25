import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Crown, Sparkles, Diamond, MapPin, Phone, Mail, Clock, CalendarHeart, Send, Instagram, Facebook, Flame, Leaf, Cake, Baby, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { FloralOrn } from "@/components/site/FloralOrn";
import { useRevealOnScroll } from "@/components/site/useReveal";
import heroChandelier from "@/assets/12.jpg";
import lux2 from "@/assets/lux-2.jpg";
import lux4 from "@/assets/lux-4.jpg";
import collage1 from "@/assets/collage-1.jpg";
import cutoutRoses from "@/assets/cutout-roses.png";
export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact — Divine · Write to Divine"
    }, {
      name: "description",
      content: "Reserve a whispered consult with Divine Celebration. Weddings, baby showers and milestone birthdays composed by hand in Stockbridge, Georgia."
    }, {
      property: "og:title",
      content: "Contact — Divine Celebration"
    }, {
      property: "og:description",
      content: "A quiet note to Divine. Tell us your date, your dream, your table — and we'll write back on linen."
    }, {
      property: "og:type",
      content: "website"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }]
  }),
  component: ContactPage
});

/* -------------------------------------------------------------------------- */
/*  HERO — image slider                                                        */
/* -------------------------------------------------------------------------- */
const HERO_SLIDES = [{
  image: heroChandelier,
  kicker: "Chandelier Room",
  title: "A quiet note,",
  italic: "softly answered."
}, {
  image: lux2,
  kicker: "The Ballroom",
  title: "Every date,",
  italic: "written by hand."
}, {
  image: lux4,
  kicker: "Candlelit Suite",
  title: "Two tables kept",
  italic: "open each week."
}];
function ContactHero() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex(i => (i + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);
  const go = dir => setIndex(i => (i + dir + HERO_SLIDES.length) % HERO_SLIDES.length);
  const slide = HERO_SLIDES[index];
  return <section className="relative min-h-[78vh] w-full overflow-hidden bg-black text-white flex items-center">
      {/* Horizontally sliding image track */}
      <div className="absolute inset-0">
        <div className="flex h-full w-[300%] animate-slide-horizontal" aria-hidden>
          {[...HERO_SLIDES, ...HERO_SLIDES].map((s, i) => <div key={i} className="relative h-full w-[16.6667%] shrink-0">
              <img src={s.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
            </div>)}
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/25 to-black/75" />

      <div className="absolute inset-6 border border-[#e6c785]/40 pointer-events-none" />
      <div className="absolute inset-10 border border-[#e6c785]/15 pointer-events-none" />

      <div className="pointer-events-none absolute top-24 right-20 text-[#e6c785]/40 float-gentle">
        <Sparkles size={26} />
      </div>
      <div className="pointer-events-none absolute bottom-32 left-24 text-[#e6c785]/30 float-gentle" style={{
      animationDelay: "1.4s"
    }}>
        <Diamond size={22} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-16 pt-28 pb-20 text-center w-full">
        <div className="flex items-center justify-center gap-3 text-[#f0d78a] text-[11px] tracking-[0.5em] uppercase mb-6 font-semibold">
          <FloralOrn side="left" dark /> Write to Divine <FloralOrn side="right" dark />
        </div>

        <h1 className="font-display leading-[0.98] text-[clamp(2.5rem,6vw,6rem)] text-center mx-auto">
          <span className="block animate-hero-left">Ready to Start</span>
          <span className="block italic animate-hero-right" style={{
          color: "#f5deb3",
          textShadow: "0 2px 0 #4a3208, 0 4px 30px rgba(0,0,0,0.9), 0 0 60px rgba(230,199,133,0.5)"
        }}>
            Your Next Project?
          </span>
        </h1>

        <p className="mt-8 max-w-2xl mx-auto font-serif text-lg lg:text-xl text-[#f5eede] leading-relaxed">
          Tell us your date, your dream, your table, and we'll write back on
          linen, by hand, within two working days.
        </p>

        <div className="mt-10 inline-flex items-center gap-6 text-[10px] tracking-[0.4em] uppercase text-[#e6c785] font-semibold">
          <span className="flex items-center gap-2">
            <Clock size={12} /> Reply · 48h
          </span>
          <span className="w-8 h-px bg-[#e6c785]/50" />
          <span className="flex items-center gap-2">
            <Crown size={12} /> By Invitation
          </span>
        </div>
      </div>

      {/* Slider controls */}
      <button onClick={() => go(-1)} aria-label="Previous" className="hidden sm:flex absolute left-4 lg:left-10 top-1/2 -translate-y-1/2 z-20 w-12 h-12 border border-[#e6c785]/60 text-[#e6c785] items-center justify-center hover:bg-[#e6c785] hover:text-black transition-colors">
        <ChevronLeft size={20} />
      </button>
      <button onClick={() => go(1)} aria-label="Next" className="hidden sm:flex absolute right-4 lg:right-10 top-1/2 -translate-y-1/2 z-20 w-12 h-12 border border-[#e6c785]/60 text-[#e6c785] items-center justify-center hover:bg-[#e6c785] hover:text-black transition-colors">
        <ChevronRight size={20} />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {HERO_SLIDES.map((_, i) => <button key={i} onClick={() => setIndex(i)} aria-label={`Slide ${i + 1}`} className={`h-[3px] transition-all ${i === index ? "w-10 bg-[#e6c785]" : "w-5 bg-[#e6c785]/40"}`} />)}
      </div>
    </section>;
}

/* -------------------------------------------------------------------------- */
/*  FORM + LETTER                                                              */
/* -------------------------------------------------------------------------- */
function LetterForm() {
  const [sent, setSent] = useState(false);
  const [type, setType] = useState("Wedding");
  const onSubmit = e => {
    e.preventDefault();
    setSent(true);
  };
  const eventTypes = [{
    label: "Wedding",
    icon: Crown
  }, {
    label: "Baby Shower",
    icon: Baby
  }, {
    label: "Birthday",
    icon: Cake
  }];
  return <section className="relative bg-[#faf7f0] pt-20 lg:pt-24 pb-12 lg:pb-14 overflow-hidden">
      {/* soft ornaments — top-left and bottom-right */}
      <img src={cutoutRoses} alt="" aria-hidden className="pointer-events-none absolute -top-16 -left-24 w-[380px] opacity-40 float-gentle" />
      <img src={cutoutRoses} alt="" aria-hidden className="pointer-events-none absolute -bottom-20 -right-24 w-[380px] opacity-40 float-gentle rotate-180" style={{
      animationDelay: "1.2s"
    }} />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-16 grid lg:grid-cols-[1.7fr_1fr] gap-6 items-stretch">
        {/* LEFT — the letter card */}
        <div className="reveal from-left flex">
          <div className="relative bg-white border border-[#8a6416]/50 shadow-[0_40px_80px_-40px_rgba(74,50,8,0.55)] w-full flex flex-col">
            {/* wax seal */}
            <span className="absolute -top-7 -right-7 w-16 h-16 rounded-full bg-gradient-to-br from-[#8a6416] via-[#4a3208] to-[#2a1c04] flex items-center justify-center text-[#f5deb3] shadow-[0_15px_30px_-10px_rgba(74,50,8,0.8)] rotate-[-8deg]">
              <Crown size={22} />
            </span>

            <div className="p-8 lg:p-12 flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <FloralOrn side="left" />
                <span className="text-[10px] tracking-[0.5em] uppercase text-[#4a3208] font-bold">
                  Divine Celebration
                </span>

                <FloralOrn side="right" />
              </div>

              <h2 className="font-display text-4xl lg:text-5xl leading-[1.05] text-[#050505]">
                Get in <span className="italic text-[#8a6416]">Touch</span>.
              </h2>

              {sent ? <div className="mt-10 text-center py-16 border border-dashed border-[#8a6416]/50 flex-1 flex flex-col justify-center">
                  <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-[#4a3208] via-[#8a6416] to-[#e6c785] flex items-center justify-center text-white shadow-lg">
                    <Send size={22} />
                  </div>
                  <div className="mt-6 text-[10px] tracking-[0.5em] uppercase text-[#4a3208] font-bold">
                    Your Letter Is Sealed
                  </div>
                  <h3 className="mt-3 font-display text-3xl text-[#050505]">
                    Thank you, truly.
                  </h3>
                  <p className="mt-3 font-serif text-lg text-[#1a1410]/80 max-w-md mx-auto">
                    Divine will reply within two working days — on linen, by hand.
                  </p>
                </div> : <form onSubmit={onSubmit} className="mt-10 space-y-6 flex-1 flex flex-col">
                  <div>
                    <div className="text-[10px] tracking-[0.5em] uppercase text-[#4a3208] font-bold mb-3">
                      Name
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <LetterField label="First Name" name="firstName" placeholder="Amelia" required />
                      <LetterField label="Last Name" name="lastName" placeholder="Rose" required />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <LetterField label="Phone" name="phone" placeholder="678 462 1242" />
                    <LetterField label="Email" name="email" type="email" placeholder="amelia@rose.co" required />
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input type="checkbox" name="newsletter" defaultChecked className="mt-1 w-4 h-4 accent-[#8a6416] shrink-0" />
                    <span className="font-serif text-[15px] text-[#1a1410] leading-snug">
                      Sign up for news and updates
                    </span>
                  </label>

                  <LetterField label="Celebration Date" name="celebrationDate" type="date" required />

                  <div>
                    <div className="text-[10px] tracking-[0.5em] uppercase text-[#4a3208] font-bold mb-3">
                      Celebration Type
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {eventTypes.map(t => {
                    const active = t.label === type;
                    return <button type="button" key={t.label} onClick={() => setType(t.label)} className={`inline-flex items-center justify-center gap-2 px-2 py-2 text-[10px] tracking-[0.2em] uppercase font-bold border transition-colors whitespace-nowrap ${active ? "bg-black text-[#e6c785] border-black" : "bg-white text-[#4a3208] border-[#8a6416]/50 hover:border-[#4a3208]"}`}>
                            <t.icon size={12} /> {t.label}
                          </button>;
                  })}
                    </div>
                    <input type="hidden" name="celebrationType" value={type} />
                  </div>

                  <div className="flex-1 flex flex-col">
                    <label className="block text-[10px] tracking-[0.5em] uppercase text-[#4a3208] font-bold mb-2">
                      Message
                    </label>
                    <textarea name="message" rows={5} placeholder="Write to us…" className="w-full flex-1 min-h-[140px] bg-[#fdfbf3] border border-[#8a6416]/40 px-4 py-3 font-serif text-[15px] text-[#1a1410] placeholder:text-[#8a6416]/50 focus:outline-none focus:border-[#4a3208] transition-colors resize-none" style={{
                  backgroundImage: "repeating-linear-gradient(to bottom, transparent 0, transparent 27px, rgba(138,100,22,0.14) 28px)"
                }} />
                  </div>

                  <button type="submit" className="group w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#4a3208] via-[#8a6416] to-[#e6c785] text-black px-8 py-4 tracking-[0.35em] text-[11px] uppercase font-bold shine-on-hover">
                    Submit
                    <Send size={14} className="transition-transform group-hover:translate-x-1" />
                  </button>

                  <p className="text-center text-[10px] tracking-[0.4em] uppercase text-[#4a3208]/70 font-semibold">
                    Or write to us at{" "}
                    <a href="mailto:info@dcatl.net" className="underline underline-offset-4 hover:text-[#4a3208]">
                      info@dcatl.net
                    </a>
                  </p>
                </form>}
            </div>
          </div>
        </div>

        {/* RIGHT — vertical detail cards, matching height */}
        <div className="flex flex-col gap-3 h-full">
          <DetailCard icon={MapPin} label="Visit Divine" title="16 Bellamy Court" body="Stockbridge, Georgia 30281, by appointment only." image={collage1} revealDir="right" />
          <DetailCard icon={Phone} label="Call The Salon" title="678 · 462 · 1242" body="Monday through Friday, ten in the morning until six." revealDir="right" />
          <DetailCard icon={Mail} label="Write Directly" title="info@dcatl.net" body="We answer every letter within two working days." revealDir="right" />
          <div className="reveal from-right relative bg-black text-[#f5eede] p-8 border border-[#e6c785]/40 flex-1">
            <span className="absolute inset-0 pointer-events-none opacity-30" style={{
            backgroundImage: "radial-gradient(circle at 20% 10%, rgba(230,199,133,0.35), transparent 55%)"
          }} />
            <div className="relative h-full flex flex-col">
              <div className="text-[10px] tracking-[0.5em] uppercase text-[#e6c785] font-bold mb-4">
                Follow, Softly
              </div>
              <p className="font-serif text-[15px] text-[#f5eede]/85 leading-relaxed mb-5">
                Join us on Instagram, Facebook and YouTube for daily inspiration.
              </p>
              <div className="flex items-center gap-3">
                {[{
                Ic: Mail,
                href: "mailto:info@dcatl.net",
                label: "Email"
              }, {
                Ic: Instagram,
                href: "https://www.instagram.com/dceventrentals/",
                label: "Instagram"
              }, {
                Ic: Instagram,
                href: "https://www.instagram.com/divinecelebrationsatl/",
                label: "Instagram"
              }, {
                Ic: Facebook,
                href: "https://www.facebook.com/divinecelebrationsatl/",
                label: "Facebook"
              }].map(({
                Ic,
                href,
                label
              }, i) => <a key={i} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"} className="w-11 h-11 border border-[#e6c785]/70 flex items-center justify-center text-[#e6c785] hover:bg-[#e6c785] hover:text-black transition-colors" aria-label={label}>
                    <Ic size={18} strokeWidth={1.6} />
                  </a>)}
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>;
}
function LetterField({
  label,
  name,
  type = "text",
  placeholder,
  required
}) {
  return <label className="block">
      <span className="block text-[10px] tracking-[0.5em] uppercase text-[#4a3208] font-bold mb-2">
        {label}
      </span>
      <input name={name} type={type} required={required} placeholder={placeholder} className="w-full bg-transparent border-0 border-b border-[#8a6416]/50 px-1 py-2 font-serif text-lg text-[#1a1410] placeholder:text-[#8a6416]/40 focus:outline-none focus:border-[#4a3208] transition-colors" />
    </label>;
}
function DetailCard({
  icon: Icon,
  label,
  title,
  body,
  image,
  revealDir = "left"
}) {
  return <article className={`reveal from-${revealDir} flex-1`}>
      <div className="relative grid grid-cols-[80px_1fr] bg-white border border-[#8a6416]/50 shadow-[0_20px_50px_-30px_rgba(74,50,8,0.5)] overflow-hidden h-full">
        <div className="relative bg-gradient-to-b from-[#4a3208] via-[#8a6416] to-[#4a3208] flex items-center justify-center">
          <Icon size={22} className="text-[#f5deb3]" strokeWidth={1.6} />
          <span className="absolute inset-y-2 right-1 w-px bg-[#f5deb3]/40" />
        </div>
        <div className="p-6 flex gap-5 items-center">
          <div className="flex-1 min-w-0">
            <div className="text-[10px] tracking-[0.5em] uppercase text-[#4a3208]/80 font-bold">
              {label}
            </div>
            <h3 className="mt-1 font-display text-2xl text-[#050505] truncate">{title}</h3>
            <p className="mt-2 font-serif text-[15px] text-[#1a1410]/80 leading-relaxed">
              {body}
            </p>
          </div>
          {image && <div className="hidden md:block relative w-24 h-24 overflow-hidden shrink-0 border border-[#8a6416]/40">
              <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover animate-ken" />
            </div>}
        </div>
      </div>
    </article>;
}

/* -------------------------------------------------------------------------- */
/*  HOURS RIBBON                                                               */
/* -------------------------------------------------------------------------- */
function HoursRibbon() {
  const rows = [{
    day: "Monday — Thursday",
    time: "10 to 6",
    icon: Sparkles,
    note: "Studio open, tea poured"
  }, {
    day: "Friday",
    time: "10 to 8",
    icon: Flame,
    note: "Late candlelight consults"
  }, {
    day: "Saturday",
    time: "By Appointment",
    icon: CalendarHeart,
    note: "Reserved for brides"
  }, {
    day: "Sunday",
    time: "Closed",
    icon: Leaf,
    note: "Away, celebrating"
  }];
  return <section className="relative text-[#050505] pt-4 pb-20 overflow-hidden bg-[#faf7f0]">
      {/* Cream / gold theme background */}
      <div className="absolute inset-0 pointer-events-none" style={{
      background: "radial-gradient(ellipse at 15% 10%, rgba(230,199,133,0.28), transparent 55%), radial-gradient(ellipse at 85% 90%, rgba(138,100,22,0.20), transparent 55%)"
    }} />
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]" style={{
      backgroundImage: "repeating-linear-gradient(45deg, #4a3208 0 1px, transparent 1px 22px), repeating-linear-gradient(-45deg, #4a3208 0 1px, transparent 1px 22px)"
    }} />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8a6416]/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#8a6416]/60 to-transparent" />

      <div className="pointer-events-none absolute top-6 left-10 text-[#8a6416]/30 float-gentle">
        <Sparkles size={26} />
      </div>
      <div className="pointer-events-none absolute bottom-10 right-16 text-[#8a6416]/25 float-gentle" style={{
      animationDelay: "1.1s"
    }}>
        <Diamond size={22} />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 lg:px-16">
        <div className="text-center reveal">
          <div className="flex items-center justify-center gap-3 text-[#8a6416] text-[11px] tracking-[0.5em] uppercase mb-3 font-semibold">
            <FloralOrn side="left" /> The Salon Hours <FloralOrn side="right" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl leading-tight text-[#050505]">
            When the doors are <span className="italic text-[#8a6416]">open.</span>
          </h2>
        </div>

        {/* Elegant horizontal ribbon of hours */}
        <div className="mt-10 relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8a6416]/50 to-transparent -translate-y-1/2" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 relative">
            {rows.map((r, i) => <div key={r.day} className="reveal group relative bg-white/70 backdrop-blur-sm border border-[#8a6416]/30 hover:border-[#8a6416] hover:-translate-y-1 transition-all duration-500 shadow-[0_20px_40px_-30px_rgba(74,50,8,0.4)]" style={{
            animationDelay: `${i * 0.08}s`
          }}>
                {/* corner ticks */}
                <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#8a6416]/70" />
                <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#8a6416]/70" />
                <span className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#8a6416]/70" />
                <span className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#8a6416]/70" />

                <div className="p-6 pt-8 text-center">
                  {/* number + icon inline */}
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <span className="font-display italic text-[#8a6416]/70 text-base">
                      0{i + 1}
                    </span>
                    <span className="w-8 h-px bg-[#8a6416]/40" />
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4a3208] via-[#8a6416] to-[#e6c785] flex items-center justify-center shadow-[0_6px_18px_-6px_rgba(138,100,22,0.7)]">
                      <r.icon size={15} className="text-white" strokeWidth={1.8} />
                    </div>
                  </div>

                  <div className="text-[10px] tracking-[0.4em] uppercase text-[#4a3208] font-bold">
                    {r.day}
                  </div>
                  <div className="mt-2 font-display text-2xl lg:text-3xl text-[#050505]">
                    {r.time}
                  </div>
                  <div className="mt-3 flex items-center justify-center gap-2 text-[#8a6416]/80">
                    <Star size={9} fill="currentColor" />
                    <span className="font-serif italic text-[13px]">{r.note}</span>
                    <Star size={9} fill="currentColor" />
                  </div>
                </div>

                <span className="pointer-events-none absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-transparent via-[#8a6416]/60 to-transparent" />
              </div>)}
          </div>
        </div>
      </div>
    </section>;
}

/* -------------------------------------------------------------------------- */
/*  LOCATIONS — Showroom + Rental Store                                        */
/* -------------------------------------------------------------------------- */
function Locations() {
  const cards = [{
    badge: "Showroom",
    title: "Showroom Location",
    address: "16 Bellamy CT Stockbridge, GA 30281",
    phoneLabel: "Phone",
    phone: "(678) 462-1242",
    phoneHref: "tel:6784621242",
    hours: [{
      d: "Mon",
      t: "Closed"
    }, {
      d: "Tues – Fri",
      t: "10am – 6pm"
    }, {
      d: "Sat – Sun",
      t: "Celebrating"
    }]
  }, {
    badge: "Rental Store",
    title: "Rental Store Location",
    address: "5830 North Henry Blvd. Stockbridge, GA 30281",
    phoneLabel: "Phone",
    phone: "(470) 507-0727",
    phoneHref: "tel:4705070727",
    hours: [{
      d: "Mon",
      t: "10am – 2pm"
    }, {
      d: "Tues – Fri",
      t: "10am – 6pm"
    }, {
      d: "Sat",
      t: "9am – 1pm"
    }, {
      d: "Sun",
      t: "Closed"
    }]
  }];
  return <section className="relative bg-[#faf7f0] pt-6 lg:pt-10 pb-20 lg:pb-28 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.05]" style={{
      backgroundImage: "repeating-linear-gradient(45deg, #4a3208 0 1px, transparent 1px 22px)"
    }} />
      <div className="relative max-w-6xl mx-auto px-6 lg:px-16">
        <div className="text-center reveal mb-10 lg:mb-14">
          <div className="flex items-center justify-center gap-3 text-[#8a6416] text-[11px] tracking-[0.5em] uppercase mb-3 font-semibold">
            <FloralOrn side="left" /> Find Us <FloralOrn side="right" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl leading-tight text-[#050505]">
            Two doors, one <span className="italic text-gold-grad">welcome.</span>
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#8a6416]/50" />
            <Diamond size={10} className="text-[#8a6416]" />
            <span className="h-px w-24 bg-[#8a6416]/50" />
            <Diamond size={10} className="text-[#8a6416]" />
            <span className="h-px w-10 bg-[#8a6416]/50" />
          </div>
          <p className="mt-5 max-w-xl mx-auto font-serif italic text-[15px] text-[#4a3208]/90">
            Two Stockbridge addresses, the atelier and the rental floor, kept ready for your visit.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {cards.map((c, i) => <article key={c.title} className="reveal group relative bg-white border border-[#8a6416]/40 shadow-[0_30px_60px_-40px_rgba(74,50,8,0.55)] p-8 lg:p-10 flex flex-col" style={{
          animationDelay: `${i * 0.1}s`
        }}>
              <span className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#8a6416]" />
              <span className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[#8a6416]" />
              <span className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[#8a6416]" />
              <span className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#8a6416]" />

              <div className="inline-flex items-center gap-2 self-start bg-gradient-to-r from-[#4a3208] via-[#8a6416] to-[#e6c785] text-black px-4 py-1.5 text-[10px] tracking-[0.35em] uppercase font-bold">
                <Crown size={12} /> {c.badge}
              </div>

              <div className="mt-6 flex items-start gap-3">
                <MapPin size={18} className="text-[#8a6416] mt-1 shrink-0" strokeWidth={1.7} />
                <div>
                  <div className="text-[10px] tracking-[0.5em] uppercase text-[#4a3208] font-bold">
                    {c.title}
                  </div>
                  <p className="mt-2 font-serif text-lg text-[#050505] leading-relaxed">
                    {c.address}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-3">
                <Phone size={18} className="text-[#8a6416] mt-1 shrink-0" strokeWidth={1.7} />
                <div>
                  <div className="text-[10px] tracking-[0.5em] uppercase text-[#4a3208] font-bold">
                    {c.phoneLabel}
                  </div>
                  <a href={c.phoneHref} className="mt-2 block font-display text-2xl text-[#050505] hover:text-[#8a6416] transition-colors">
                    {c.phone}
                  </a>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-3">
                <Clock size={18} className="text-[#8a6416] mt-1 shrink-0" strokeWidth={1.7} />
                <div className="flex-1">
                  <div className="text-[10px] tracking-[0.5em] uppercase text-[#4a3208] font-bold mb-3">
                    Hours
                  </div>
                  <ul className="space-y-2">
                    {c.hours.map(h => <li key={h.d} className="flex items-center justify-between gap-4 border-b border-[#8a6416]/20 pb-2 last:border-b-0">
                        <span className="font-serif text-[15px] text-[#1a1410]">{h.d}</span>
                        <span className="font-serif italic text-[15px] text-[#4a3208]">
                          {h.t}
                        </span>
                      </li>)}
                  </ul>
                </div>
              </div>
            </article>)}
        </div>

        {/* Google Map — both addresses, red pins */}
        <div className="reveal mt-14 lg:mt-20">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-3 text-[#8a6416] text-[11px] tracking-[0.5em] uppercase font-semibold">
              <FloralOrn side="left" /> On The Map <FloralOrn side="right" />
            </div>
            <h3 className="mt-3 font-display text-2xl lg:text-3xl text-[#050505]">
              Both doorsteps, <span className="italic text-gold-grad">side by side.</span>
            </h3>
          </div>

          <div className="relative bg-white border border-[#8a6416]/40 shadow-[0_30px_60px_-40px_rgba(74,50,8,0.55)] p-2 lg:p-3">
            <span className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#8a6416]" />
            <span className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[#8a6416]" />
            <span className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[#8a6416]" />
            <span className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#8a6416]" />
            <div className="grid md:grid-cols-2 gap-2 lg:gap-3">
              <div className="relative">
                <div className="absolute z-10 top-3 left-3 inline-flex items-center gap-2 bg-white/95 border border-[#8a6416]/40 px-3 py-1.5 text-[10px] tracking-[0.3em] uppercase text-[#4a3208] font-bold shadow-sm">
                  <MapPin size={12} className="text-red-600" /> Showroom
                </div>
                <iframe title="Showroom — 16 Bellamy CT Stockbridge, GA 30281" src="https://maps.google.com/maps?q=16%20Bellamy%20CT%20Stockbridge%2C%20GA%2030281&t=&z=15&ie=UTF8&iwloc=&output=embed" className="w-full h-[320px] lg:h-[380px] border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
              <div className="relative">
                <div className="absolute z-10 top-3 left-3 inline-flex items-center gap-2 bg-white/95 border border-[#8a6416]/40 px-3 py-1.5 text-[10px] tracking-[0.3em] uppercase text-[#4a3208] font-bold shadow-sm">
                  <MapPin size={12} className="text-red-600" /> Rental Store
                </div>
                <iframe title="Rental Store — 5830 North Henry Blvd. Stockbridge, GA 30281" src="https://maps.google.com/maps?q=5830%20North%20Henry%20Blvd%20Stockbridge%2C%20GA%2030281&t=&z=15&ie=UTF8&iwloc=&output=embed" className="w-full h-[320px] lg:h-[380px] border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] font-serif text-[#4a3208]">
            <span className="inline-flex items-center gap-2">
              <MapPin size={14} className="text-red-600" /> 16 Bellamy CT Stockbridge, GA 30281
            </span>
            <span className="hidden md:inline text-[#8a6416]/50">•</span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={14} className="text-red-600" /> 5830 North Henry Blvd. Stockbridge, GA 30281
            </span>
          </div>
        </div>
      </div>
    </section>;
}

/* -------------------------------------------------------------------------- */
/*  PAGE                                                                       */
/* -------------------------------------------------------------------------- */
function ContactPage() {
  useRevealOnScroll();
  return <div className="min-h-screen bg-[#faf7f0] text-[#050505]">
      <SiteHeader />
      <ContactHero />
      <LetterForm />
      <Locations />
      
      <SiteFooter />
    </div>;
}