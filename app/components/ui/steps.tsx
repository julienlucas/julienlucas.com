import clsx from "clsx";
import type { ReactNode } from "react";
import s from "./steps.module.css";

/* Frise d'etapes numerotees : « 01/03 », titre, texte.
   Horizontale sur grand ecran, en colonne sur mobile. Un filet relie
   les etapes, le numero est pose dessus. */
export interface Step {
  /** Icone a la place du numero dans le rond. */
  icon?: ReactNode;
  title: ReactNode;
  /** Accroche sous le titre. */
  subtitle?: ReactNode;
  body: ReactNode;
  /** Resultat de l'etape, cale en bas de la colonne. */
  result?: ReactNode;
  /** Contenu complementaire sous le texte (tags, liste…). */
  extra?: ReactNode;
}

export function Steps({ items, className }: { items: Step[]; className?: string }) {
  const total = String(items.length).padStart(2, "0");
  return (
    <ol className={clsx(s.steps, className)} style={{ ["--n" as string]: items.length }}>
      {items.map((it, i) => (
        <li key={i} className={s.step}>
          <span className={s.marker}>
            {it.icon ? (
              <span className={s.icon} aria-hidden="true">
                {it.icon}
              </span>
            ) : (
              <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
            )}
          </span>
          <span className={s.label}>
            {String(i + 1).padStart(2, "0")}/{total}
          </span>
          <h3 className={s.title}>{it.title}</h3>
          {it.subtitle && <p className={s.subtitle}>{it.subtitle}</p>}
          <p className={s.body}>{it.body}</p>
          {it.extra && <div className={s.extra}>{it.extra}</div>}
          {it.result && (
            <p className={s.result}>
              <strong>Résultat :</strong> {it.result}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
