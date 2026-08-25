import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import logo from "@/assets/logo-divine.jpg";
import { NAV } from "./SiteHeader";
export function SiteFooter() {
  return <footer id="contact" className="relative bg-black text-[#f5eede] pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px gold-line" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-16 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <img src={logo} alt="Divine Celebration" className="h-24 w-auto" />
          <p className="mt-5 font-serif text-lg text-[#f5eede] leading-relaxed max-w-md">
            A luxury event house dedicated to designing celebrations that feel
            inevitable, personal and impossibly beautiful.
          </p>
          <div className="mt-6 flex items-center gap-3">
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

        <div className="lg:col-span-2">
          <div className="font-freight text-[10px] tracking-[0.5em] uppercase text-[#e6c785] mb-5 font-bold">Visit</div>
          <div className="flex items-start gap-3">
            <MapPin size={16} className="text-[#e6c785] mt-1" strokeWidth={1.7} />
            <p className="font-serif text-lg leading-relaxed">
              16 Bellamy Court<br />
              Stockbridge, GA 30281
            </p>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <Phone size={16} className="text-[#e6c785]" strokeWidth={1.7} />
            <a href="tel:6784621242" className="font-serif text-lg hover:text-[#e6c785] transition-colors">678 462 1242</a>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <Mail size={16} className="text-[#e6c785]" strokeWidth={1.7} />
            <a href="mailto:info@dcatl.net" className="font-serif text-lg hover:text-[#e6c785] transition-colors">info@dcatl.net</a>
          </div>
        </div>

        <div className="lg:col-span-3 lg:pl-12 xl:pl-20">
          <div className="text-[10px] tracking-[0.5em] uppercase text-[#e6c785] mb-5 font-bold">Explore</div>
          <ul className="space-y-3">
            {NAV.map(n => <li key={n.label}>
                <Link to={n.to} hash={n.hash} className="group inline-flex items-center gap-3 font-serif text-lg text-[#f5eede] hover:text-[#e6c785] transition-colors">
                  <n.icon size={15} className="text-[#e6c785] group-hover:scale-125 transition-transform" strokeWidth={1.7} />
                  {n.label}
                </Link>
              </li>)}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <div className="text-[11px] tracking-[0.35em] uppercase text-[#e6c785]/90 font-semibold mb-2">Showroom Timing</div>
          <ul className="space-y-2 font-serif text-[15px] text-[#f5eede] mb-5">
            <li className="flex justify-between gap-3 border-b border-[#e6c785]/20 pb-2"><span>Mon</span><span className="whitespace-nowrap">Closed</span></li>
            <li className="flex justify-between gap-3 border-b border-[#e6c785]/20 pb-2"><span>Tues – Fri</span><span className="whitespace-nowrap">10am – 6pm</span></li>
            <li className="flex justify-between gap-3"><span>Sat – Sun</span><span className="whitespace-nowrap">Celebrating</span></li>
          </ul>
          <div className="text-[11px] tracking-[0.35em] uppercase text-[#e6c785]/90 font-semibold mb-2">Rental Store Timing</div>
          <ul className="space-y-2 font-serif text-[15px] text-[#f5eede]">
            <li className="flex justify-between gap-3 border-b border-[#e6c785]/20 pb-2"><span>Mon</span><span className="whitespace-nowrap">10am – 2pm</span></li>
            <li className="flex justify-between gap-3 border-b border-[#e6c785]/20 pb-2"><span>Tues – Fri</span><span className="whitespace-nowrap">10am – 6pm</span></li>
            <li className="flex justify-between gap-3 border-b border-[#e6c785]/20 pb-2"><span>Sat</span><span className="whitespace-nowrap">9am – 1pm</span></li>
            <li className="flex justify-between gap-3"><span>Sun</span><span className="whitespace-nowrap">Closed</span></li>
          </ul>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto mt-12 px-6 lg:px-16">
        <div className="h-px gold-line opacity-50" />
        <div className="pt-6 text-center text-[11px] tracking-[0.3em] uppercase text-[#f5eede] font-semibold">
          Designed and Developed by Sparta Tech Solutions.
        </div>
      </div>
    </footer>;
}