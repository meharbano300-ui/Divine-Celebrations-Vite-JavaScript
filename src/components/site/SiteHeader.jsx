import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Home, Gem, Sparkles, ShoppingBag, Image as ImageIcon, HelpCircle, Mail, Menu, X, Crown } from "lucide-react";
import logo from "@/assets/logo-divine.jpg";
export const NAV = [{
  label: "Home",
  icon: Home,
  to: "/",
  hash: undefined
}, {
  label: "About",
  icon: Gem,
  to: "/about",
  hash: undefined
}, {
  label: "Services",
  icon: Sparkles,
  to: "/services",
  hash: undefined
}, {
  label: "Rental Shop",
  icon: ShoppingBag,
  to: "/rentals",
  hash: undefined
}, {
  label: "Gallery",
  icon: ImageIcon,
  to: "/gallery",
  hash: undefined
}, {
  label: "FAQ",
  icon: HelpCircle,
  to: "/faq",
  hash: undefined
}, {
  label: "Contact",
  icon: Mail,
  to: "/contact",
  hash: undefined
}];
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 bg-black/95 backdrop-blur-md border-b border-[#b8892b]/40 ${scrolled ? "py-2.5" : "py-3.5"}`}>
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0 pl-3 lg:pl-5">
            <img src={logo} alt="Divine Celebration" className={`transition-all duration-500 ${scrolled ? "h-14" : "h-16"} w-auto`} />
          </Link>

          <nav className="hidden lg:flex items-center gap-3">
            {NAV.map(n => <Link key={n.label} to={n.to} hash={n.hash} className="nav-link font-freight text-[11px] tracking-[0.22em] uppercase text-[#f5eede] hover:text-[#e6c785] font-semibold px-2 py-1" activeOptions={{
            exact: true
          }}>
                <n.icon size={13} className="text-[#e6c785]" strokeWidth={1.8} />
                {n.label}
              </Link>)}
          </nav>

          <Link to="/contact" className="book-snake hidden lg:inline-flex items-center gap-2 text-[#e6c785] hover:text-white px-4 py-2 text-[10px] tracking-[0.3em] uppercase font-semibold transition-colors">
            <Crown size={12} /> Book
          </Link>

          <button onClick={() => setMenuOpen(true)} className="lg:hidden p-2 text-[#e6c785]" aria-label="Open menu">
            <Menu size={26} />
          </button>
        </div>
        <div className="mt-2 h-px gold-line opacity-70" />
      </header>

      {menuOpen && <div className="fixed inset-0 z-[60] bg-black/97 backdrop-blur-xl flex flex-col animate-reveal">
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#b8892b]/30">
            <img src={logo} alt="Divine Celebration" className="h-14 w-auto" />
            <button onClick={() => setMenuOpen(false)} className="text-[#e6c785]" aria-label="Close menu">
              <X size={28} />
            </button>
          </div>
          <nav className="flex-1 flex flex-col items-center justify-center gap-6">
            {NAV.map(n => <Link key={n.label} to={n.to} hash={n.hash} onClick={() => setMenuOpen(false)} className="nav-link text-[#f5eede] text-lg tracking-[0.25em] uppercase font-semibold">
                <n.icon size={18} className="text-[#e6c785]" strokeWidth={1.8} />
                {n.label}
              </Link>)}
          </nav>
        </div>}
    </>;
}