import clsx from "clsx";
import type { ReactNode } from "react";
import s from "./timeline.module.css";

/* Timeline du CV : libelle (avec logo) a gauche, periode en grand a droite.
   Plusieurs groupes sont separes par un filet. */
export interface TimelineItem {
  label: ReactNode;
  logo?: { src: string; tile?: boolean };
  desc?: ReactNode;
  period: ReactNode;
  /** Ligne de total : periode en couleur de lien. */
  total?: boolean;
}

export function Timeline({ groups, className }: { groups: TimelineItem[][]; className?: string }) {
  return (
    <div className={clsx(s.root, className)}>
      {groups.map((items, g) => (
        <dl className={s.group} key={g}>
          {items.map((it, i) => (
            <div className={s.row} key={i}>
              <dt className={clsx(s.label, it.total && s.totalLabel)}>
                {it.logo && (
                  <span className={clsx(s.logo, it.logo.tile && s.logoTile)} aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img draggable={false} src={it.logo.src} alt="" loading="lazy" />
                  </span>
                )}
                <span className={s.labelText}>{it.label}</span>
                {it.desc && <span className={s.desc}>{it.desc}</span>}
              </dt>
              <dd className={clsx(s.period, it.total && s.total)}>{it.period}</dd>
            </div>
          ))}
        </dl>
      ))}
    </div>
  );
}
