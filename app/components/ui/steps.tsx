import clsx from "clsx";
import type { ReactNode } from "react";
import { RotateCcw } from "lucide-react";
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

/** Boucle de retour d'une etape vers une etape anterieure : arc en pointilles au-dessus
    de la frise (grand ecran), ligne de renvoi sous l'etape (mobile). */
interface StepsLoop {
  /** Numero de l'etape d'ou part le retour (1 = la premiere). */
  from: number;
  /** Numero de l'etape ou la fleche revient. */
  to: number;
  label: string;
}

export function Steps({ items, loop, className }: { items: Step[]; loop?: StepsLoop; className?: string }) {
  const total = String(items.length).padStart(2, "0");
  return (
    <ol className={clsx(s.steps, loop && s.hasLoop, className)} style={{ ["--n" as string]: items.length }}>
      {items.map((it, i) => (
        <li key={i} className={s.step}>
          <span className={s.marker}>
            {loop && i === loop.to - 1 && (
              <span className={s.loop} style={{ ["--span" as string]: loop.from - loop.to }}>
                <span className={s.loopLabel}>{loop.label}</span>
                <span className={s.loopArrow} aria-hidden="true" />
              </span>
            )}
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
          {loop && i === loop.from - 1 && (
            <p className={s.loopBack}>
              <RotateCcw size={16} strokeWidth={2} aria-hidden="true" />
              <span>
                {loop.label} : retour à l&apos;étape {String(loop.to).padStart(2, "0")}
              </span>
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
