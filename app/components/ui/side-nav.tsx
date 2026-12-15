"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import s from "./side-nav.module.css";

interface Item {
  id: string;
  label: string;
  tone: "light" | "dark";
}

const items: Item[] = [
  { id: "cover",          label: "Couverture",         tone: "light" },
  { id: "mes-produits",   label: "I. Mes produits",    tone: "light" },
  { id: "parcours",       label: "II. Parcours & CV",  tone: "dark" },
  { id: "certifications", label: "III. Certifications", tone: "light" },
  { id: "pocs",           label: "IV. POC",            tone: "light" },
  { id: "youtube",        label: "V. YouTube",         tone: "light" },
  { id: "contact",        label: "VI. Contact",        tone: "light" },
];

/* Fonds sombres du kit (attribut data-tone pose par <Section> et <Panel>). */
const DARK_TONES = new Set(["deep", "black", "accent"]);
export default function SideNav() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string>(items[0].id);
  const [tone, setTone] = useState<"light" | "dark">("light");
  const [hidden, setHidden] = useState<boolean>(false);
  const ticking = useRef(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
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
      // The sidenav lives at the right edge (right: 28px) — so we probe a few
      // pixels to the LEFT of it (~ right edge - 100px) and walk up the DOM to
      // find a tone hint. This catches:
      //   - black curtains / dark bleeds (whole section is dark)
      //   - half-dark bleeds where the image sits on the right under the nav
      //   - dark deep tones (Stack & Lieux)
      const probeX = Math.max(0, window.innerWidth - 100);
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
      const trigger = document.getElementById("aujourdhui");
      const stillInCover = trigger
        ? trigger.getBoundingClientRect().top > window.innerHeight * 0.85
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
  }, []);

  // The sidenav tracks the homepage's narrative sections only.
  if (pathname !== "/") return null;

  return (
    <nav
      ref={navRef}
      className={clsx(s.root, hidden && s.hidden, tone === "dark" && s.dark)}
      aria-label="Sections"
    >
      {items.map((it) => (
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
