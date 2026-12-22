"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

/* Apparition au defilement, sur le modele de jasondoesstuff.com : ce n'est pas
   la section qui apparait mais chacun de ses blocs (surtitre, titre, texte,
   contenu), qui monte de 20px en fondu, en cascade (0, 60, 140 puis 220 ms).

   - Un conteneur [data-reveal] (pose par <Section>, le pied de page…) est
     decoupe en blocs ici ; chacun recoit data-reveal-item="0…3" (son retard).
   - [data-reveal-group] : ses enfants directs deviennent des blocs a leur tour.
     Valeur « curtain » : version ample (24px, .8s), pour une citation.
   - Le hero de chaque page n'est jamais anime : <Section reveal={false}>.
   - [data-reveal-skip] : jamais anime (photo a fond perdu, en-tete de /links).
   - Tout est cache avant le premier affichage par la classe reveal-ready, posee
     dans layout.tsx. Sans JS ou avec « reduire les animations », rien n'est cache.
   Styles : app/globals.css. */

const LEAF = "h1, h2, h3, h4, p, li, a, aside, nav, form, figure";
/* Ces elements relancent la cascade a zero. */
const RESTART = "section, article, ul, ol, [data-reveal-group]";

function splitsFurther(el: Element) {
  if (el.matches("[data-reveal-group]")) return true;
  if (el.matches(LEAF)) return false;
  return el.querySelector("h1, h2, [data-reveal-group]") !== null;
}

function collect(parent: Element, counter = { n: 0 }) {
  const curtain = parent.matches('[data-reveal-group="curtain"]');
  for (const el of Array.from(parent.children) as HTMLElement[]) {
    if (el.matches("[data-reveal-skip]")) continue;
    if (splitsFurther(el)) {
      collect(el, el.matches(RESTART) ? { n: 0 } : counter);
      continue;
    }
    el.dataset.revealItem = String(Math.min(counter.n++, 3));
    if (curtain) el.dataset.revealCurtain = "";
  }
}

export default function Reveal() {
  const pathname = usePathname();

  // Avant l'affichage : la nouvelle page ne clignote pas.
  useLayoutEffect(() => {
    if (!document.documentElement.classList.contains("reveal-ready")) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.revealIn = "";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -40px 0px" },
    );

    for (const root of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
      if (root.dataset.revealSplit === undefined) {
        // Imbrique dans un autre conteneur : il apparait deja avec lui.
        if (!root.parentElement?.closest("[data-reveal]")) collect(root);
        root.dataset.revealSplit = "";
      }
      root
        .querySelectorAll("[data-reveal-item]:not([data-reveal-in])")
        .forEach((el) => io.observe(el));
    }
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
