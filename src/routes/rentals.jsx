import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Armchair, Sparkles, Flower2, Wine, Lightbulb, Wind } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { FloralOrn } from "@/components/site/FloralOrn";
import { useRevealOnScroll } from "@/components/site/useReveal";
import svcRentals from "@/assets/service-rentals.jpg";
import svcDrapery from "@/assets/service-drapery.jpg";
import svcLighting from "@/assets/service-lighting.jpg";
import svcFloral from "@/assets/service-floral.jpg";
import lux1 from "@/assets/lux-1.jpg";
import lux2 from "@/assets/lux-2.jpg";
import lux3 from "@/assets/lux-3.jpg";
import lux4 from "@/assets/lux-4.jpg";
import showcase from "@/assets/showcase.jpg";
import collage1 from "@/assets/collage-1.jpg";
import collage2 from "@/assets/collage-2.jpg";
import collage3 from "@/assets/collage-3.jpg";
import collage4 from "@/assets/collage-4.jpg";
const GSPRO_KEY = "0XQiMWg32T1zpRjxZI3LTVwiavVgmC";
const GSPRO_DEFAULT_CATEGORY_SCOPE = "catering-equipment-rentals clothing-rentals creative-services crowd-control-rentals decor-rentals entertainment-games-rentals event-space-rentals flooring-rentals florals food-service-rentals furniture-rentals general-services lighting-decor-rentals lighting-rentals linen-rentals logistics-services material-handling-equipment photography-filmmaking-rentals pipe-and-drape-rentals power-rentals pro-audio-rentals signage-rentals staging-flooring-rentals tent-canopy-rentals visual-effect-rentals";
export const Route = createFileRoute("/rentals")({
  head: () => ({
    meta: [{
      title: "Rental Boutique — Luxury Event Rentals · Divine"
    }, {
      name: "description",
      content: "Browse Divine's Rental Boutique — Chiavari seating, gilded chargers, crystal, velvet linens, drapery, chandeliers and more, delivered white glove across Atlanta."
    }, {
      property: "og:title",
      content: "Rental Boutique — Divine"
    }, {
      property: "og:description",
      content: "600+ curated luxury event rentals — seating, tabletop, drapery, lighting and statement pieces. Delivered white glove."
    }],
    scripts: [{
      type: "module",
      src: "https://unpkg.com/@goodshuffle/gspro-wc@0.5.11/dist/gspro-wc/gspro-wc.esm.js"
    }]
  }),
  component: RentalsPage
});
const CATEGORIES = [{
  id: "all",
  name: "All Pieces",
  icon: Sparkles
}, {
  id: "seating",
  name: "Seating",
  icon: Armchair
}, {
  id: "tabletop",
  name: "Tabletop",
  icon: Wine
}, {
  id: "drapery",
  name: "Drapery",
  icon: Wind
}, {
  id: "lighting",
  name: "Lighting",
  icon: Lightbulb
}, {
  id: "florals",
  name: "Florals",
  icon: Flower2
}];
const ITEMS = [{
  id: "chiavari-gold",
  name: "Gilded Chiavari Chair",
  category: "seating",
  price: "$12 / ea",
  qty: "600 in stock",
  image: lux2,
  tag: "Signature"
}, {
  id: "louis-ivory",
  name: "Louis Ghost Louis, Ivory",
  category: "seating",
  price: "$28 / ea",
  qty: "120 in stock",
  image: lux3
}, {
  id: "throne-noir",
  name: "Velvet Throne, Noir",
  category: "seating",
  price: "$185 / pair",
  qty: "12 pairs",
  image: collage3,
  tag: "Statement"
}, {
  id: "charger-gilt",
  name: "Hand Beaten Gold Charger",
  category: "tabletop",
  price: "$6 / ea",
  qty: "800 in stock",
  image: collage1
}, {
  id: "goblet-crystal",
  name: "Cut Crystal Goblet",
  category: "tabletop",
  price: "$4.50 / ea",
  qty: "1,200 in stock",
  image: collage2
}, {
  id: "linen-silk",
  name: "Silk Blush Linen, 132\"",
  category: "tabletop",
  price: "$45 / ea",
  qty: "80 in stock",
  image: lux4
}, {
  id: "runner-embroidered",
  name: "Hand Embroidered Runner",
  category: "tabletop",
  price: "$32 / ea",
  qty: "60 in stock",
  image: collage4,
  tag: "Heirloom"
}, {
  id: "drape-ceiling",
  name: "Silk Ceiling Swag, per foot",
  category: "drapery",
  price: "$18 / ft",
  qty: "Unlimited yardage",
  image: svcDrapery
}, {
  id: "backdrop-velvet",
  name: "Velvet Backdrop Wall, 12ft",
  category: "drapery",
  price: "$450",
  qty: "6 walls",
  image: lux1
}, {
  id: "chandelier-crystal",
  name: "Cascade Crystal Chandelier",
  category: "lighting",
  price: "$680",
  qty: "8 available",
  image: showcase,
  tag: "Signature"
}, {
  id: "candelabra-brass",
  name: "Antique Brass Candelabra",
  category: "lighting",
  price: "$65",
  qty: "40 available",
  image: svcLighting
}, {
  id: "gobo-monogram",
  name: "Custom Monogram Gobo",
  category: "lighting",
  price: "$220",
  qty: "Made to order",
  image: svcRentals
}, {
  id: "arch-floral",
  name: "Heirloom Floral Arch",
  category: "florals",
  price: "From $2,400",
  qty: "Bespoke build",
  image: svcFloral,
  tag: "Bespoke"
}, {
  id: "centerpiece-low",
  name: "Low Garden Centrepiece",
  category: "florals",
  price: "$185 / ea",
  qty: "Fresh, weekly",
  image: collage2
}, {
  id: "aisle-petals",
  name: "Petal Aisle, per foot",
  category: "florals",
  price: "$14 / ft",
  qty: "Seasonal blooms",
  image: lux4
}];
function RentalsPage() {
  useRevealOnScroll();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    return ITEMS.filter(it => {
      if (category !== "all" && it.category !== category) return false;
      if (query.trim() && !it.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [category, query]);

  // Load the Goodshuffle Pro web-components library directly on this page.
  // This app is a plain Vite SPA (no TanStack Start / SSR), so the
  // `scripts` entry declared in this route's `head()` config above is never
  // actually injected into the document (there is no <HeadContent /> in
  // __root.jsx to render it). Without the library, <gspro-wishlist-config>
  // and <gspro-item-gallery> stay undefined custom elements and no products
  // are fetched from the Goodshuffle Pro dashboard. Injecting the script
  // manually here guarantees the widget loads and the live inventory shows.
  useEffect(() => {
    if (document.querySelector("script[data-gspro-wc]")) return;
    const moduleScript = document.createElement("script");
    moduleScript.type = "module";
    moduleScript.src = "https://unpkg.com/@goodshuffle/gspro-wc@0.5.11/dist/gspro-wc/gspro-wc.esm.js";
    moduleScript.setAttribute("data-gspro-wc", "true");
    document.head.appendChild(moduleScript);
    const legacyScript = document.createElement("script");
    legacyScript.setAttribute("nomodule", "");
    legacyScript.src = "https://unpkg.com/@goodshuffle/gspro-wc@0.5.11/dist/gspro-wc/gspro-wc.js";
    legacyScript.setAttribute("data-gspro-wc", "true");
    document.head.appendChild(legacyScript);
  }, []);

  // Force Goodshuffle gallery to auto-load all items on mount (bypass the empty
  // default state). We poll the DOM for the embedded Search button and click it
  // with an empty query, which the widget treats as "show everything".
  useEffect(() => {
    let cancelled = false;
    let attempts = 0;
    const tryTrigger = () => {
      if (cancelled) return;
      attempts += 1;
      const gallery = document.querySelector("gspro-item-gallery");
      const root = gallery && gallery.shadowRoot || document;

      // Try clicking a Search button.
      const buttons = Array.from(root.querySelectorAll("button, a"));
      const searchBtn = buttons.find(b => /^\s*search\s*$/i.test(b.textContent || ""));
      if (searchBtn) {
        searchBtn.click();
        return;
      }

      // Fallback: click the first category link in the sidebar.
      const catLink = buttons.find(b => /catering|decor|furniture|florals/i.test(b.textContent || ""));
      if (catLink) {
        // Instead of narrowing, dispatch a synthetic empty-search event via URL.
        const url = new URL(window.location.href);
        if (!url.searchParams.has("search")) {
          url.searchParams.set("search", "");
          window.history.replaceState({}, "", url.toString());
          window.dispatchEvent(new PopStateEvent("popstate"));
        }
        return;
      }
      if (attempts < 40) setTimeout(tryTrigger, 300);
    };
    const t = setTimeout(tryTrigger, 600);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, []);
  return <div className="min-h-screen bg-white text-[#0a0a0a] overflow-x-clip">
      <SiteHeader />

      {/* HERO */}
      <section className="relative min-h-screen w-full overflow-hidden bg-black text-white">
        <img src={svcRentals} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover animate-hero-zoom opacity-100" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/15 to-black/70" />
        <div className="absolute inset-6 border border-[#e6c785]/40 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 min-h-screen flex flex-col justify-center pt-32 pb-16">
          <div className="flex items-center gap-3 text-[#f0d78a] text-[11px] tracking-[0.5em] uppercase mb-6 font-semibold">
            <FloralOrn side="left" dark /> The Rental Boutique
          </div>
          <h1 className="font-display leading-[0.98] text-[clamp(2.5rem,5.8vw,5.4rem)] max-w-4xl">
            600+ Pieces,
            <br />
            <span className="italic font-bold" style={{
            color: "#f5deb3",
            textShadow: "0 2px 0 #4a3208, 0 4px 30px rgba(0,0,0,0.9), 0 0 60px rgba(230,199,133,0.5)"
          }}>
              White Glove Delivered.
            </span>
          </h1>
          <p className="mt-8 max-w-2xl font-serif text-lg text-[#f5eede] leading-relaxed">
            An owned inventory of seating, tabletop, drapery, lighting and floral installations — pressed, polished and set by our own hands on the day of your event.
          </p>
        </div>
      </section>

      {/* MAIN — Goodshuffle Pro live inventory */}
      <section className="relative bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 text-[#9a7a2e] text-[11px] tracking-[0.5em] uppercase mb-4 font-semibold">
              <FloralOrn side="left" /> Live Boutique <FloralOrn side="right" />
            </div>
            <h3 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-tight text-[#0a0a0a]">
              Real-Time <span className="italic text-[#9a7a2e]">Availability</span>
            </h3>
            <p className="mt-4 max-w-2xl mx-auto font-serif text-base text-neutral-600">
              Every piece below is available for booking — updated in real time from our boutique.
            </p>
          </div>
          <gspro-wishlist-config data-url={`https://data.goodshuffle.com/vendor/${GSPRO_KEY}`} />
          <gspro-item-gallery scope-category={GSPRO_DEFAULT_CATEGORY_SCOPE} size={24} show-all="true" default-view="all" initial-load="all" />
        </div>
      </section>

      <SiteFooter />
    </div>;
}