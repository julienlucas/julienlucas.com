import clsx from "clsx";
import type { ReactNode } from "react";
import s from "./badge.module.css";

/* ─── Badge : un statut (pastille de couleur + libelle) ─── */
interface BadgeProps {
  /** live : en production · beta : en beta · paused : en pause · neutral : sans pastille. */
  status?: "live" | "beta" | "paused" | "neutral";
  className?: string;
  children: ReactNode;
}

export function Badge({ status = "neutral", className, children }: BadgeProps) {
  return (
    <span className={clsx(s.badge, className)} data-status={status}>
      {status !== "neutral" && <span className={s.dot} aria-hidden="true" />}
      {children}
    </span>
  );
}

/* ─── Tag : une etiquette descriptive (techno, competence) ───
   Fond transparent, contour. sm : mono, pour les listes de technos ;
   md : texte courant, pour les etiquettes mises en avant (hero). */
interface TagProps {
  size?: "sm" | "md";
  className?: string;
  children: ReactNode;
}

export function Tag({ size = "sm", className, children }: TagProps) {
  return <span className={clsx(s.tag, s[size], className)}>{children}</span>;
}

/** Liste d'etiquettes, en ligne avec retour a la ligne. */
export function TagList({
  items,
  size = "sm",
  className,
}: {
  items: ReactNode[];
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <ul className={clsx(s.list, className)}>
      {items.map((it, i) => (
        <li key={i}>
          <Tag size={size}>{it}</Tag>
        </li>
      ))}
    </ul>
  );
}

/* ─── Pill : pastille pleine bleue, majuscules (cartes produit, hero) ─── */
/** variant outline : fond transparent, contour gris, texte gris fonce. */
export function Pill({
  variant = "solid",
  className,
  children,
}: {
  variant?: "solid" | "outline";
  className?: string;
  children: ReactNode;
}) {
  return <span className={clsx(s.pill, variant === "outline" && s.pillOutline, className)}>{children}</span>;
}

/** Liste de pastilles bleues, en ligne avec retour a la ligne. */
export function PillList({
  items,
  variant,
  className,
}: {
  items: ReactNode[];
  variant?: "solid" | "outline";
  className?: string;
}) {
  return (
    <ul className={clsx(s.list, className)}>
      {items.map((it, i) => (
        <li key={i}>
          <Pill variant={variant}>{it}</Pill>
        </li>
      ))}
    </ul>
  );
}
