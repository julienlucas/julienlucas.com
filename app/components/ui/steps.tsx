import clsx from "clsx";
import type { ReactNode } from "react";
import s from "./steps.module.css";

/* Frise d'etapes numerotees : « Temps 01 / 03 », titre, texte.
   Horizontale sur grand ecran, en colonne sur mobile. Un filet relie
   les etapes, le numero est pose dessus. */
export interface Step {
  title: ReactNode;
  body: ReactNode;
  /** Contenu complementaire sous le texte (tags, liste…). */
  extra?: ReactNode;
}

export function Steps({ items, label = "Temps", className }: { items: Step[]; label?: string; className?: string }) {
  const total = String(items.length).padStart(2, "0");
  return (
    <ol className={clsx(s.steps, className)} style={{ ["--n" as string]: items.length }}>
      {items.map((it, i) => (
        <li key={i} className={s.step}>
          <span className={s.marker}>
            <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
          </span>
          <span className={s.label}>
            {label} {String(i + 1).padStart(2, "0")} / {total}
          </span>
          <h3 className={s.title}>{it.title}</h3>
          <p className={s.body}>{it.body}</p>
          {it.extra && <div className={s.extra}>{it.extra}</div>}
        </li>
      ))}
    </ol>
  );
}
