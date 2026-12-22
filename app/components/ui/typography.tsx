import Link from "next/link";
import clsx from "clsx";
import type { ElementType, ReactNode } from "react";
import s from "./typography.module.css";

/* ─── Eyebrow : « Mon approche / Ingénierie IA appliquée » ─── */
type EyebrowItem = string | { label: string; href: string };

/** Sur-titre en petites capitales. Un element { label, href } devient un
    lien (fil d'Ariane : [{ label: "Accueil", href: "/" }, "Ma méthode"]). */
export function Eyebrow({ items, className }: { items: EyebrowItem[]; className?: string }) {
  return (
    <p className={clsx(s.eyebrow, className)}>
      {items.map((it, i) => {
        const label = typeof it === "string" ? it : it.label;
        return (
          <span key={label}>
            {i > 0 && (
              <span className={s.eyebrowSep} aria-hidden="true">
                /
              </span>
            )}
            {typeof it === "string" ? (
              it
            ) : (
              <Link href={it.href} className={s.eyebrowLink}>
                {label}
              </Link>
            )}
          </span>
        );
      })}
    </p>
  );
}

/* ─── Heading ─── */
type HeadingSize = "hero" | "display" | "h2" | "h3" | "h4";
const defaultSize: Record<1 | 2 | 3 | 4, HeadingSize> = { 1: "display", 2: "h2", 3: "h3", 4: "h4" };

interface HeadingProps {
  /** Niveau semantique (h1…h4). */
  level: 1 | 2 | 3 | 4;
  /** Taille visuelle, si elle differe du niveau. */
  size?: HeadingSize;
  /** Point final en couleur accent, signature des titres du site. */
  dot?: boolean;
  /** Mise en page uniquement (largeur max, marges). */
  className?: string;
  children: ReactNode;
}

export function Heading({ level, size, dot = false, className, children }: HeadingProps) {
  const Tag = `h${level}` as ElementType;
  return (
    <Tag
      className={clsx(s.heading, s[size ?? defaultSize[level]], className)}
      // Titre geant : chaque ligne apparait a son tour (cf. reveal.tsx).
      data-reveal-group={size === "hero" ? "" : undefined}
    >
      {children}
      {dot && <span className={s.dot}>.</span>}
    </Tag>
  );
}

/** Mot mis en avant dans un titre serif : italique, bleu. « Quatre produits IA <Accent>développés</Accent> » */
export function Accent({ children }: { children: ReactNode }) {
  return <em className={s.accent}>{children}</em>;
}

/** Met en <Accent> la premiere occurrence de `word` dans `text` (titres venant des donnees). */
export function accentize(text: string, word?: string): ReactNode {
  if (!word) return text;
  const i = text.indexOf(word);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <Accent>{word}</Accent>
      {text.slice(i + word.length)}
    </>
  );
}

/** Partie secondaire d'un titre, en gris : « Un besoin similaire ? <Muted>Parlons-en.</Muted> » */
export function Muted({ children }: { children: ReactNode }) {
  return <span className={s.muted}>{children}</span>;
}

/* ─── Text ─── */
interface TextProps {
  size?: "lead" | "body" | "small";
  /** Lettrine sur la premiere lettre (premier paragraphe d'une section narrative). */
  dropcap?: boolean;
  tone?: "default" | "secondary" | "muted";
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export function Text({ size = "body", tone = "default", dropcap = false, as: Tag = "p", className, children }: TextProps) {
  return (
    <Tag className={clsx(s.text, s[`text-${size}`], s[`tone-${tone}`], dropcap && s.dropcap, className)}>
      {children}
    </Tag>
  );
}

/* ─── Label : petites capitales mono, autonome (titre de liste, legende) ─── */
export function Label({ as: Tag = "span", className, children }: { as?: ElementType; className?: string; children: ReactNode }) {
  return <Tag className={clsx(s.label, className)}>{children}</Tag>;
}

/* ─── Num : numero d'ordre (« 01 ») en mono accent ─── */
export function Num({ value, size = "sm", className }: { value: number; size?: "sm" | "lg"; className?: string }) {
  return <span className={clsx(s.num, s[`num-${size}`], className)}>{String(value).padStart(2, "0")}</span>;
}

/* ─── MetaBar : rangee de libelles mono separee par un filet ─── */
export function MetaBar({
  items,
  rule = "bottom",
  className,
}: {
  items: ReactNode[];
  /** Position du filet : sous la barre (en-tete) ou au-dessus (pied). */
  rule?: "top" | "bottom";
  className?: string;
}) {
  return (
    <div className={clsx(s.metaBar, rule === "top" ? s.metaBarTop : s.metaBarBottom, className)}>
      {items.map((it, i) => (
        <span key={i}>{it}</span>
      ))}
    </div>
  );
}
