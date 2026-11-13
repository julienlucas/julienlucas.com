import clsx from "clsx";
import type { ReactNode } from "react";
import s from "./data.module.css";

/* ─── Metric : un chiffre cle et sa legende ───
   Tuiles sur fond transparent, separees par des filets. */
export function Metric({ value, label }: { value: ReactNode; label: ReactNode }) {
  return (
    <div className={s.metric}>
      <span className={s.metricValue}>{value}</span>
      <span className={s.metricLabel}>{label}</span>
    </div>
  );
}

export function MetricGrid({
  items,
  columns = 4,
  className,
}: {
  items: { value: ReactNode; label: ReactNode }[];
  columns?: 1 | 2 | 3 | 4;
  className?: string;
}) {
  return (
    <div className={clsx(s.metrics, s[`mcols-${columns}`], className)}>
      {items.map((m, i) => (
        <Metric key={i} value={m.value} label={m.label} />
      ))}
    </div>
  );
}

/* ─── StatRow : chiffres en ligne, sans boite ───
   Valeur en grand (accent), legende mono en petites capitales dessous.
   A utiliser dans un bloc de texte ; MetricGrid pour une grille de tuiles. */
export function StatRow({
  items,
  variant = "row",
  className,
}: {
  items: { value: ReactNode; label: ReactNode }[];
  /** row : en ligne, legendes en petites capitales (blocs produit) ·
      grid : grille de 2 colonnes, legendes en texte courant (cartes). */
  variant?: "row" | "grid";
  className?: string;
}) {
  return (
    <div className={clsx(s.statRow, variant === "grid" && s.statGrid, className)}>
      {items.map((m, i) => (
        <div key={i}>
          <div className={s.statValue}>{m.value}</div>
          <div className={s.statLabel}>{m.label}</div>
        </div>
      ))}
    </div>
  );
}

/* ─── Highlight : un libelle et sa valeur, avec un filet accent a gauche ─── */
export function Highlight({ label, children, className }: { label: ReactNode; children: ReactNode; className?: string }) {
  return (
    <dl className={clsx(s.highlight, className)}>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </dl>
  );
}

/* ─── List : liste a filets, marqueur tiret ou coche ─── */
export function List({
  items,
  marker = "dash",
  columns = 1,
  className,
}: {
  items: ReactNode[];
  marker?: "dash" | "check";
  columns?: 1 | 2;
  className?: string;
}) {
  return (
    <ul className={clsx(s.list, s[`cols-${columns}`], className)} data-marker={marker}>
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ul>
  );
}

/* ─── FactList : paires libelle / valeur (fiche projet) ─── */
export function FactList({
  items,
  className,
}: {
  items: { label: ReactNode; value: ReactNode }[];
  className?: string;
}) {
  return (
    <dl className={clsx(s.facts, className)}>
      {items.map((f, i) => (
        <div key={i}>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ─── Panel : bloc a fond plein (accent ou sombre), couleurs inversees ─── */
export function Panel({
  tone = "accent",
  className,
  children,
}: {
  tone?: "accent" | "deep";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={clsx(s.panel, s[`panel-${tone}`], className)} data-tone={tone}>
      {children}
    </div>
  );
}

/* ─── Callout : une phrase a retenir, dans un Panel accent ─── */
export function Callout({ label, children }: { label?: ReactNode; children: ReactNode }) {
  return (
    <Panel tone="accent">
      {label && <span className={s.calloutLabel}>{label}</span>}
      <p className={s.calloutText}>{children}</p>
    </Panel>
  );
}
