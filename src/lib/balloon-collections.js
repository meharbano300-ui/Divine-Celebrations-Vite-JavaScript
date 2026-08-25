// Balloon sub-collections shown on /services/balloons and each
// /services/balloons/$collection detail page. All imagery is loaded
// strictly by URL — nothing is stored in the project folders.

import bc1 from "@/assets/gallery/balloon-columns/balloon-columns-1.webp";
import bc2 from "@/assets/gallery/balloon-columns/balloon-columns-2.webp";
import bc3 from "@/assets/gallery/balloon-columns/balloon-columns-3.webp";
import bc4 from "@/assets/gallery/balloon-columns/balloon-columns-4.webp";
import bc5 from "@/assets/gallery/balloon-columns/balloon-columns-5.webp";
import bc6 from "@/assets/gallery/balloon-columns/balloon-columns-6.webp";
import bc7 from "@/assets/gallery/balloon-columns/balloon-columns-7.webp";
import bc8 from "@/assets/gallery/balloon-columns/balloon-columns-8.webp";
import ta1 from "@/assets/gallery/traditional-arches/traditional-arches-1.webp";
import ta2 from "@/assets/gallery/traditional-arches/traditional-arches-2.webp";
import ta3 from "@/assets/gallery/traditional-arches/traditional-arches-3.webp";
import ta4 from "@/assets/gallery/traditional-arches/traditional-arches-4.webp";
import ta5 from "@/assets/gallery/traditional-arches/traditional-arches-5.webp";
import ta6 from "@/assets/gallery/traditional-arches/traditional-arches-6.webp";
import og1 from "@/assets/gallery/organic-garlands/organic-garlands-1.webp";
import og2 from "@/assets/gallery/organic-garlands/organic-garlands-2.webp";
import og3 from "@/assets/gallery/organic-garlands/organic-garlands-3.webp";
import og4 from "@/assets/gallery/organic-garlands/organic-garlands-4.webp";
import og5 from "@/assets/gallery/organic-garlands/organic-garlands-5.webp";
import og6 from "@/assets/gallery/organic-garlands/organic-garlands-6.webp";
import og7 from "@/assets/gallery/organic-garlands/organic-garlands-7.webp";
import og8 from "@/assets/gallery/organic-garlands/organic-garlands-8.webp";
import og9 from "@/assets/gallery/organic-garlands/organic-garlands-9.webp";
import og10 from "@/assets/gallery/organic-garlands/organic-garlands-10.webp";
import og11 from "@/assets/gallery/organic-garlands/organic-garlands-11.webp";
import og12 from "@/assets/gallery/organic-garlands/organic-garlands-12.webp";
import og13 from "@/assets/gallery/organic-garlands/organic-garlands-13.webp";
import og14 from "@/assets/gallery/organic-garlands/organic-garlands-14.webp";
import og15 from "@/assets/gallery/organic-garlands/organic-garlands-15.webp";
import og16 from "@/assets/gallery/organic-garlands/organic-garlands-16.webp";
import og17 from "@/assets/gallery/organic-garlands/organic-garlands-17.webp";
import og18 from "@/assets/gallery/organic-garlands/organic-garlands-18.webp";
import og19 from "@/assets/gallery/organic-garlands/organic-garlands-19.webp";
import og20 from "@/assets/gallery/organic-garlands/organic-garlands-20.webp";
import og21 from "@/assets/gallery/organic-garlands/organic-garlands-21.webp";
import og22 from "@/assets/gallery/organic-garlands/organic-garlands-22.webp";
import og23 from "@/assets/gallery/organic-garlands/organic-garlands-23.webp";
import og24 from "@/assets/gallery/organic-garlands/organic-garlands-24.webp";
import og25 from "@/assets/gallery/organic-garlands/organic-garlands-25.webp";
import og26 from "@/assets/gallery/organic-garlands/organic-garlands-26.webp";
import og27 from "@/assets/gallery/organic-garlands/organic-garlands-27.webp";
import og28 from "@/assets/gallery/organic-garlands/organic-garlands-28.webp";
const u = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;
export const BALLOON_COLLECTIONS = [{
  slug: "traditional-arches",
  name: "Traditional Arches",
  kicker: "Volume I · Arches",
  eyebrow: "The Ceremony Arch",
  tagline: "Framed doorways to your celebration.",
  desc: "Classic full-round arches framing ceremonies, entryways and grand stages.",
  cover: u("1530103862676-de8c9debad1d"),
  accent: "#f3b6d0",
  plates: [{
    src: ta1,
    caption: "Pastel ceremony arch, full round"
  }, {
    src: ta2,
    caption: "Rose & ivory entryway arch"
  }, {
    src: ta3,
    caption: "Golden hour ballroom arch"
  }, {
    src: ta4,
    caption: "Blush stage arch, close study"
  }, {
    src: ta5,
    caption: "Grand entryway arch in bloom"
  }, {
    src: ta6,
    caption: "Aisle arch, ceremony moment"
  }]
}, {
  slug: "organic-garlands",
  name: "Organic Garlands",
  kicker: "Volume II · Garlands",
  eyebrow: "The Free-Form Ribbon",
  tagline: "Draped like couture ribbon.",
  desc: "Free-form asymmetric garlands that trail across walls, backdrops and dessert tables.",
  cover: og1,
  accent: "#e6c785",
  plates: [{
    src: og1,
    caption: "Golden garland trailing a backdrop"
  }, {
    src: og2,
    caption: "Chrome & pearl dessert-table garland"
  }, {
    src: og3,
    caption: "Confetti garland over the head table"
  }, {
    src: og4,
    caption: "Neutral organic garland, close study"
  }, {
    src: og5,
    caption: "Ivory garland across a soft wall"
  }, {
    src: og6,
    caption: "Layered garland over a lounge nook"
  }, {
    src: og7,
    caption: "Sculpted garland ribbon, portrait"
  }, {
    src: og8,
    caption: "Bar garland with pearl accents"
  }, {
    src: og9,
    caption: "Organic garland framing the stage"
  }, {
    src: og10,
    caption: "Slim garland trailing down a pillar"
  }, {
    src: og11,
    caption: "Garland detail, close study"
  }, {
    src: og12,
    caption: "Full-round garland over the entryway"
  }, {
    src: og13,
    caption: "Pastel garland along the aisle"
  }, {
    src: og14,
    caption: "Garland cascading beside the cake table"
  }, {
    src: og15,
    caption: "Textured garland, close detail"
  }, {
    src: og16,
    caption: "Wide garland spread across the wall"
  }, {
    src: og17,
    caption: "Garland framing the photo backdrop"
  }, {
    src: og18,
    caption: "Slender garland drape, portrait"
  }, {
    src: og19,
    caption: "Panoramic garland over the reception"
  }, {
    src: og20,
    caption: "Garland with soft greenery accents"
  }, {
    src: og21,
    caption: "Compact garland cluster, close study"
  }, {
    src: og22,
    caption: "Garland trailing beside the arch"
  }, {
    src: og23,
    caption: "Garland detail with pearl finish"
  }, {
    src: og24,
    caption: "Garland drape over the lounge seating"
  }, {
    src: og25,
    caption: "Full garland spread, stage moment"
  }, {
    src: og26,
    caption: "Wide garland over the head table"
  }, {
    src: og27,
    caption: "Garland cluster, close study"
  }, {
    src: og28,
    caption: "Garland finishing detail, portrait"
  }]
}, {
  slug: "balloon-columns",
  name: "Balloon Columns",
  kicker: "Volume III · Columns",
  eyebrow: "The Sculpted Column",
  tagline: "Vertical statements, twin by twin.",
  desc: "Sculpted vertical columns flanking entrances, aisles and photo moments.",
  cover: u("1464347744102-11db6282f854"),
  accent: "#c9a84c",
  plates: [{
    src: bc1,
    caption: "Twin gold columns, entry moment"
  }, {
    src: bc2,
    caption: "Chrome column with pearl finish"
  }, {
    src: bc3,
    caption: "Ceremony aisle flanked in colour"
  }, {
    src: bc4,
    caption: "Milestone column, portrait detail"
  }, {
    src: bc5,
    caption: "Twin pearl columns at dusk"
  }, {
    src: bc6,
    caption: "Garden entry columns, gold trim"
  }, {
    src: bc7,
    caption: "Column detail, matte finish"
  }, {
    src: bc8,
    caption: "Ballroom columns, candlelight"
  }]
}];
export const bySlug = slug => BALLOON_COLLECTIONS.find(c => c.slug === slug);