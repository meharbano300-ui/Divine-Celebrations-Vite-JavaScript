/**
 * ArtisanFrame — replaces the boxy gold-frame for image+text sections.
 *
 * Wraps arbitrary children (usually one or more absolutely-positioned
 * <img/> elements plus overlay chrome) inside an organic clip shape
 * (oval / arch / blob / leaf), with a soft radial glow, a hand-drawn
 * traced outline, and scattered SVG ornaments floating around it.
 *
 * No hard rectangle. No corner-orn borders. The image itself becomes
 * the visual subject — the decorations "spill" around it.
 */
export function ArtisanFrame({
  variant = "blob",
  tone = "light",
  className = "",
  style,
  side = "left",
  children,
  noTrace = false
}) {
  const shapeClass = `artisan-${variant}`;
  const goldStroke = tone === "dark" ? "#e6c785" : "#8a6416";
  const goldSoft = tone === "dark" ? "rgba(230,199,133,0.55)" : "rgba(138,100,22,0.55)";
  return <div className={`relative ${className}`} style={style}>
      {/* soft radial glow — replaces the rectangular background */}
      <div className="artisan-glow" />

      {/* flowing curve lines on the outside */}
      <svg aria-hidden viewBox="0 0 200 200" className={`absolute pointer-events-none z-[1] ${side === "left" ? "-left-12 -top-10" : "-right-12 -top-10"}`} style={{
      width: 160,
      height: 160,
      color: goldSoft,
      opacity: 0.85
    }}>
        <path d="M10 130 C 40 40, 120 30, 190 90" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 4" />
        <path d="M20 160 C 60 90, 140 80, 195 140" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      </svg>

      {/* dotted cluster opposite side */}
      <div className="orn-dots" style={{
      width: 140,
      height: 100,
      ...(side === "left" ? {
        right: "-28px",
        bottom: "-18px"
      } : {
        left: "-28px",
        bottom: "-18px"
      }),
      maskImage: "radial-gradient(closest-side, black 40%, transparent 78%)",
      WebkitMaskImage: "radial-gradient(closest-side, black 40%, transparent 78%)"
    }} />

      {/* the clipped image area — children render here */}
      {/* the clipped image area — children render here. The
          .artisan-shape rule pins this absolute inset-0 so it
          fills the frame regardless of the wrapper height model. */}
      <div className={`artisan-shape ${shapeClass}`}>
        {children}
      </div>

      {/* dashed traced outline echoing the shape */}
      {!noTrace && <div className={`artisan-trace ${shapeClass}`} style={{
      borderColor: goldSoft
    }} />}

      {/* floating leaf sprig */}
      <svg aria-hidden viewBox="0 0 60 60" className={`orn-scatter sway ${side === "left" ? "-right-6 top-6" : "-left-6 top-6"}`} style={{
      width: 58,
      height: 58,
      color: goldStroke
    }}>
        <path d="M30 6 C 42 16, 46 30, 30 54 C 14 30, 18 16, 30 6 Z" fill="none" stroke="currentColor" strokeWidth="1.1" />
        <line x1="30" y1="10" x2="30" y2="52" stroke="currentColor" strokeWidth="0.7" />
        <path d="M22 22 L30 26 M38 22 L30 26 M22 34 L30 38 M38 34 L30 38" stroke="currentColor" strokeWidth="0.6" fill="none" />
      </svg>

      {/* sparkle diamond */}
      <svg aria-hidden viewBox="0 0 24 24" className={`orn-scatter float ${side === "left" ? "left-6 -bottom-4" : "right-6 -bottom-4"}`} style={{
      width: 24,
      height: 24,
      color: goldStroke
    }}>
        <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="currentColor" opacity="0.85" />
      </svg>

      {/* rotating dashed ring */}
      <svg aria-hidden viewBox="0 0 80 80" className={`orn-scatter spin ${side === "left" ? "-left-6 bottom-14" : "-right-6 bottom-14"}`} style={{
      width: 76,
      height: 76,
      color: goldSoft
    }}>
        <circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 5" />
        <circle cx="40" cy="40" r="26" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.7" />
      </svg>
    </div>;
}