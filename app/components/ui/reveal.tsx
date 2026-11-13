"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/* Apparition au defilement (comme jasondoesstuff.com) : chaque element
   [data-reveal] glisse de 20px en fondu quand il entre a l'ecran.
   - Sans JS, rien n'est cache (la classe reveal-ready n'est jamais posee).
   - Ce qui est deja visible au chargement est affiche tout de suite. */
export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)"));
    const vh = window.innerHeight;
    for (const el of els) {
      if (el.getBoundingClientRect().top < vh) el.classList.add("in");
    }
    document.documentElement.classList.add("reveal-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.filter((el) => !el.classList.contains("in")).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
