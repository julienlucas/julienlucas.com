import clsx from "clsx";
import Link from "next/link";
import type { ReactNode } from "react";
import s from "./card.module.css";

interface CardProps {
  /** Rend toute la carte cliquable. */
  href?: string;
  /** Lien externe : nouvel onglet. */
  external?: boolean;
  padding?: "md" | "lg";
  /** raised : fond + ombre portee · flat : fond + contour · outline : fond
      transparent, contour seul (pas d'ombre). */
  elevation?: "flat" | "raised" | "outline";
  as?: "div" | "article" | "li";
  className?: string;
  children: ReactNode;
}

export function Card({
  href,
  external = false,
  padding = "md",
  elevation = "flat",
  as: Tag = "div",
  className,
  children,
}: CardProps) {
  const cls = clsx(s.card, s[padding], s[elevation], href && s.interactive, className);
  if (href && external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return <Tag className={cls}>{children}</Tag>;
}

/** Grille de cartes collees, separees par un filet (1px). */
export function CardGrid({
  columns = 3,
  className,
  children,
}: {
  columns?: 1 | 2 | 3 | 4;
  className?: string;
  children: ReactNode;
}) {
  return <div className={clsx(s.grid, s[`cols-${columns}`], className)}>{children}</div>;
}
