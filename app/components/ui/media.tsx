import clsx from "clsx";
import Link from "next/link";
import type { ReactNode } from "react";
import s from "./media.module.css";

/* ─── Figure : photo du site (noir et blanc) avec legende mono ─── */
interface FigureProps {
  src: string;
  alt: string;
  caption?: ReactNode;
  /** Rapport largeur / hauteur ; "fill" : remplit son conteneur. */
  ratio?: "4/5" | "3/4" | "16/11" | "16/9" | "fill";
  /** Repasse en couleur au survol. */
  colorOnHover?: boolean;
  /** Legende posee sur l'image (bas) plutot que dessous. */
  captionInside?: boolean;
  /** Coin de la legende posee sur l'image. */
  captionAt?: "bottom-left" | "bottom-right";
  className?: string;
}

export function Figure({
  src,
  alt,
  caption,
  ratio = "4/5",
  colorOnHover = false,
  captionInside = false,
  captionAt = "bottom-left",
  className,
}: FigureProps) {
  return (
    <figure className={clsx(s.figure, ratio === "fill" && s.fill, colorOnHover && s.hoverColor, className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img draggable={false} src={src} alt={alt} style={ratio === "fill" ? undefined : { aspectRatio: ratio }} loading="lazy" />
      {caption && (
        <figcaption className={captionInside ? clsx(s.captionInside, captionAt === "bottom-right" && s.captionRight) : s.caption}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ─── Shot : capture d'ecran produit dans un cadre ─── */
export function Shot({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <div className={s.shot}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img draggable={false} src={src} alt={alt} width={width} height={height} loading="lazy" />
    </div>
  );
}

/* ─── LinkRow / LinkRows : liste de liens en lignes a filets ───
   label (mono accent) · titre · meta · action secondaire · fleche. */
export interface LinkRowItem {
  href: string;
  external?: boolean;
  label?: ReactNode;
  title: ReactNode;
  meta?: ReactNode;
  /** Second lien, a droite (ex. « Voir sur GitHub »). */
  aside?: { label: string; href: string; ariaLabel?: string };
}

export function LinkRows({ items, className }: { items: LinkRowItem[]; className?: string }) {
  return (
    <ul className={clsx(s.rows, className)}>
      {items.map((it, i) => {
        const inner = (
          <>
            {it.label && <span className={s.rowLabel}>{it.label}</span>}
            <span className={s.rowBody}>
              <span className={s.rowTitle}>{it.title}</span>
              {it.meta && <span className={s.rowMeta}>{it.meta}</span>}
            </span>
          </>
        );
        return (
          <li key={i} className={s.row}>
            {it.external ? (
              <a href={it.href} target="_blank" rel="noopener noreferrer" className={s.rowLink}>
                {inner}
              </a>
            ) : (
              <Link href={it.href} className={s.rowLink}>
                {inner}
              </Link>
            )}
            {it.aside && (
              <a
                href={it.aside.href}
                target="_blank"
                rel="noopener noreferrer"
                className={s.rowAside}
                aria-label={it.aside.ariaLabel}
              >
                {it.aside.label}
                <span className={s.asideArrow} aria-hidden="true">
                  →
                </span>
              </a>
            )}
            {/* Avec un bouton a droite, la fleche vit dans le bouton. */}
            {!it.aside && (
              <span className={s.rowArrow} aria-hidden="true">
                →
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
