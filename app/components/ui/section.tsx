import clsx from "clsx";
import type { ReactNode } from "react";
import SectionWatermark from "./section-watermark";
import s from "./section.module.css";

export type Tone = "paper" | "soft" | "mid" | "deep" | "black" | "accent";

interface SectionProps {
  /** Fond de la section. Les fonds sombres inversent les couleurs par role. */
  tone?: Tone;
  /** narrow : colonne de lecture (880px) · wide : grille de page (1320px) ·
      full : bord a bord, sans marges laterales (blocs image + texte). */
  width?: "narrow" | "wide" | "full";
  /** default : rythme vertical des sections · compact : bandeaux, listes courtes. */
  spacing?: "default" | "compact" | "none";
  /** Chiffre geant en filigrane ("01", "02"…). */
  watermark?: string;
  /** Hauteur du filigrane dans la section (a placer dans une zone libre). */
  watermarkAt?: "center" | "top" | "bottom";
  /** false : affichee d'emblee, sans apparition au defilement (hero des pages). */
  reveal?: boolean;
  id?: string;
  "aria-label"?: string;
  /** Mise en page uniquement (marges, grille) : jamais de style visuel. */
  className?: string;
  children: ReactNode;
}

export function Section({
  tone = "paper",
  width = "wide",
  spacing = "default",
  watermark,
  watermarkAt = "center",
  reveal = true,
  id,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      data-tone={tone}
      className={clsx(s.root, s[tone], s[`sp-${spacing}`], s[`wm-${watermarkAt}`], width === "full" && s.bleed, className)}
      {...rest}
    >
      {watermark && <SectionWatermark>{watermark}</SectionWatermark>}
      <div className={clsx(s.inner, s[width])} data-reveal={reveal ? "" : undefined}>
        {children}
      </div>
    </section>
  );
}
