import { useEffect } from "react";
export function useRevealOnScroll() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal"));
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.setAttribute("data-revealed", "true");
          io.unobserve(e.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: "0px 0px -2% 0px"
    });
    const vh = window.innerHeight;
    els.forEach(el => {
      const r = el.getBoundingClientRect();
      // If already in / above viewport (e.g. after a jump-scroll on nav), reveal immediately.
      if (r.top < vh * 0.98) {
        el.setAttribute("data-revealed", "true");
      } else {
        io.observe(el);
      }
    });
    // Safety net: after any scroll, promote anything now on-screen.
    const onScroll = () => {
      document.querySelectorAll(".reveal:not([data-revealed='true'])").forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.98 && r.bottom > 0) {
          el.setAttribute("data-revealed", "true");
        }
      });
    };
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
}