"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { Fragment, useEffect, useState } from "react";
import clsx from "clsx";
import ThemeToggle from "./theme-toggle";
import s from "./navigation.module.css";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  external?: boolean;
}

const items: NavItem[] = [
  { href: "/methode", label: "Méthode & mon offre" },
  { href: "/etudes-de-cas", label: "Études de cas" },
  { href: "/#parcours", label: "Parcours" },
  { href: "https://github.com/julienlucas", label: "GitHub", external: true },
  { href: "/#contact", label: "Contact" },
];

const sections = items.filter((it) => !it.external);
const socials = items.filter((it) => it.external);

// Must match the breakpoint in globals.css where .nav-links gives way to the burger.
const MOBILE_QUERY = "(max-width: 880px)";

export default function Navigation() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);

  // Lock the page scroll while the menu is open.
  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    // Close if the viewport grows back to the desktop layout.
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = () => {
      if (!mq.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  // /links is a standalone Linktree page — no site chrome.
  if (pathname?.startsWith("/links")) return null;

  // Une rubrique reste active sur ses sous-pages (/etudes-de-cas/prospable).
  const isActive = (href: string) =>
    !href.includes("#") &&
    (href === "/" ? pathname === "/" : pathname?.startsWith(href) ?? false);

  const close = () => {
    // Restart Lenis synchronously: its anchor handler runs right after this
    // click and ignores scrollTo while stopped.
    lenis?.start();
    setOpen(false);
  };

  return (
    <nav className={s.nav}>
      <div className={s.inner}>
        <Link href="/" className={s.logo} onClick={close}>
          <span className={s.avatar}>
            <Image
              draggable={false}
              src="/julienlucas.jpeg"
              alt="Julien Lucas"
              width={28}
              height={28}
              sizes="28px"
              quality={80}
              loading="eager"
            />
            {/* Photo au survol : deja a la bonne taille (84px, soit 28px en 3x), servie telle quelle. */}
            <Image
              draggable={false}
              src="/julienlucas-hover.jpg"
              alt=""
              className={s.avatarHover}
              width={28}
              height={28}
              unoptimized
              loading="eager"
            />
          </span>
          <span>
            julienlucas<span className={s.dot}>.</span>com
          </span>
        </Link>
        <div className={s.links}>
          {items.map((it) => (
            <Fragment key={it.href}>
              <span className={s.slash} aria-hidden="true">
                /
              </span>
              {it.external ? (
                <a href={it.href} target="_blank" rel="noopener noreferrer" className={s.link}>
                  {it.label}
                </a>
              ) : (
                <Link
                  href={it.href}
                  className={clsx(s.link, isActive(it.href) && s.active)}
                  aria-current={isActive(it.href) ? "page" : undefined}
                >
                  {it.label}
                </Link>
              )}
            </Fragment>
          ))}
        </div>
        <ThemeToggle className={s.theme} />
        <button
          type="button"
          className={clsx(s.burger, open && s.burgerOpen)}
          aria-expanded={open}
          aria-controls="nav-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      <div
        id="nav-mobile"
        className={clsx(s.mobile, open && s.mobileOpen)}
        inert={!open}
      >
        <ul className={s.sections}>
          {sections.map((it, i) => (
            <li key={it.href}>
              <Link href={it.href} onClick={close}>
                <span className={s.num}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {it.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className={s.socials}>
          {socials.map((it) => (
            <a
              key={it.href}
              href={it.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
            >
              {it.label} <ArrowUpRight size="1em" strokeWidth={2} className="icon-arrow" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
