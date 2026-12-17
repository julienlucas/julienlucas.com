"use client";

import { useEffect, useRef } from "react";

/**
 * Giant background number that drifts as the section crosses the viewport.
 * Mirrors the parallax watermark used on the editorial sections.
 *
 * Performance : la position est ecrite directement sur l'element (pas de rendu
 * React a chaque image du defilement), et le calcul ne tourne que tant que la
 * section est a l'ecran.
 */
export default function SectionWatermark({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const section = el?.parentElement;
    if (!el || !section) return;

    let frame = 0;
    let visible = false;

    const compute = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      // -1 when the section sits below the fold, +1 once it has passed above.
      const progress =
        (window.innerHeight / 2 - (rect.top + rect.height / 2)) /
        (window.innerHeight / 2 + rect.height / 2);
      el.style.transform = `translateY(${(Math.max(-1, Math.min(1, progress)) * 70).toFixed(2)}px)`;
    };

    const onScroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(compute);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) compute();
    });
    io.observe(section);

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", compute);
    return () => {
      io.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", compute);
    };
  }, []);

  return (
    <div ref={ref} className="section-watermark" aria-hidden="true">
      {children}
    </div>
  );
}
