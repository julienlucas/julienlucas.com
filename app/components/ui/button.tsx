import clsx from "clsx";
import Link from "next/link";
import type { ReactNode } from "react";
import s from "./button.module.css";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface ButtonProps {
  /** Lien. Sans href, le composant rend un <button> (formulaire). */
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  /** Action au clic, sans href uniquement. */
  onClick?: () => void;
  /**
   * primary : action principale (fond accent, halo) — une par ecran.
   * secondary : action alternative (contour).
   * link : lien texte en petites capitales, avec fleche.
   */
  variant?: "primary" | "secondary" | "link";
  /** Ouvre dans un nouvel onglet (lien externe). */
  external?: boolean;
  /** Fleche : « → » apres le texte, « ← » avant (lien retour), ou aucune. */
  arrow?: "forward" | "back" | "none";
  className?: string;
  children: ReactNode;
}

export function Button({
  href,
  type = "button",
  disabled = false,
  onClick,
  variant = "primary",
  external = false,
  arrow = "forward",
  className,
  children,
}: ButtonProps) {
  const content = (
    <>
      {arrow === "back" && (
        <span className={s.arrow} aria-hidden="true">
          <ArrowLeft size="1em" strokeWidth={2} className="icon-arrow" aria-hidden="true" />
        </span>
      )}
      <span>{children}</span>
      {arrow === "forward" && (
        <span className={s.arrow} aria-hidden="true">
          <ArrowRight size="1em" strokeWidth={2} className="icon-arrow" aria-hidden="true" />
        </span>
      )}
    </>
  );
  const cls = clsx(s.root, s[variant], arrow === "back" && s.back, className);

  if (!href) {
    return (
      <button type={type} disabled={disabled} onClick={onClick} className={cls}>
        {content}
      </button>
    );
  }
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

/** Rangee de boutons (primaire + secondaire / lien). */
export function ButtonGroup({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={clsx(s.group, className)}>{children}</div>;
}

/**
 * Meme rendu qu'un Button, sans lien : pour un libelle d'action place dans
 * un element deja cliquable (une Card avec href), ou un lien imbrique
 * serait invalide.
 */
export function ButtonText({
  variant = "link",
  className,
  children,
}: {
  variant?: "primary" | "secondary" | "link";
  className?: string;
  children: ReactNode;
}) {
  return (
    <span className={clsx(s.root, s[variant], className)}>
      <span>{children}</span>
      <span className={s.arrow} aria-hidden="true">
        <ArrowRight size="1em" strokeWidth={2} className="icon-arrow" aria-hidden="true" />
      </span>
    </span>
  );
}
