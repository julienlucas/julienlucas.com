"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import s from "./side-nav.module.css";

interface Item {
  id: string;
  label: string;
}

/* Une entree par page qui affiche la frise.
   showFrom : la frise apparait quand cette section (la premiere sous le hero) arrive. */
const pages: Record<string, { showFrom: string; items: Item[] }> = {
  "/": {
    showFrom: "aujourdhui",
    items: [
      { id: "cover", label: "Couverture" },
      { id: "mes-produits", label: "I. Mes produits" },
      { id: "parcours", label: "II. Parcours & CV" },
      { id: "certifications", label: "III. Certifications" },
      { id: "pocs", label: "IV. POC" },
      { id: "youtube", label: "V. YouTube" },
      { id: "contact", label: "VI. Contact" },
    ],
  },
  "/methode": {
    showFrom: "methode",
    items: [
      { id: "methode", label: "I. Ma méthode" },
      { id: "socle", label: "II. Le socle" },
      { id: "engagements", label: "III. Mes engagements" },
      { id: "ce-que-ca-change", label: "IV. Ce que ça change" },
      { id: "offre", label: "V. Mon offre" },
      { id: "faq", label: "VI. Questions fréquentes" },
      { id: "contact", label: "VII. Contact" },
    ],
  },
};

/* Fonds sombres du kit (attribut data-tone pose par <Section> et <Panel>). */
const DARK_TONES = new Set(["deep", "black", "accent"]);
export default function SideNav() {
  const page = pages[usePathname() ?? ""];
  const [activeId, setActiveId] = useState<string>("cover");
  const [tone, setTone] = useState<"light" | "dark">("light");
  const [hidden, setHidden] = useState<boolean>(false);
  const ticking = useRef(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!page) return;
    const { items, showFrom } = page;
    const compute = () => {
      ticking.current = false;
      const probe = window.innerHeight * 0.4;

      // Update the active item (drives the bar that's highlighted).
      let current: string = items[0].id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probe) current = it.id;
      }
      setActiveId(current);

      // Determine the visual tone of what sits behind the sidenav specifically.
      // The sidenav lives at the right edge (right: 28px, bars 24px wide) — so we
      // probe under the bars themselves (right edge - 40px) and walk up the DOM
      // to find a tone hint. This catches:
      //   - black curtains / dark bleeds (whole section is dark)
      //   - half-dark bleeds where the image sits on the right under the nav
      //   - dark deep tones (Stack & Lieux)
      const probeX = Math.max(0, window.innerWidth - 40);
      const probeY = window.innerHeight / 2;
      // elementsFromPoint : on ignore la sidenav elle-meme (ses libelles
      // couvrent le point de sonde) pour lire la section qui est dessous.
      const hit = document
        .elementsFromPoint(probeX, probeY)
        .find((el) => !navRef.current?.contains(el));
      const toned = hit?.closest("[data-tone]");
      const bgTone: "light" | "dark" =
        toned && DARK_TONES.has(toned.getAttribute("data-tone") ?? "") ? "dark" : "light";
      setTone(bgTone);

      // Hide while still in the cover/first section, and near the very
      // bottom (HTML footer). The sidenav stays visible across all editorial
      // sections — including the LinkedIn billboard, where the dark tone
      // detection above flips it to white.
      const trigger = document.getElementById(showFrom);
      const stillInCover = trigger
        ? // Sans repere « Couverture », la frise attend que la premiere section soit active.
          trigger.getBoundingClientRect().top > (items[0].id === showFrom ? probe : window.innerHeight * 0.85)
        : window.scrollY < 80;
      const docHeight = document.documentElement.scrollHeight;
      const viewBottom = window.scrollY + window.innerHeight;
      const nearBottom = docHeight - viewBottom < 120;
      setHidden(stillInCover || nearBottom);
    };

    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(compute);
      }
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", compute);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", compute);
    };
  }, [page]);

  if (!page) return null;

  return (
    <nav
      ref={navRef}
      className={clsx(s.root, hidden && s.hidden, tone === "dark" && s.dark)}
      aria-label="Sections"
    >
      {page.items.map((it) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          className={it.id === activeId ? s.active : undefined}
        >
          <span className={s.label}>{it.label}</span>
          <span className={s.bar} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
