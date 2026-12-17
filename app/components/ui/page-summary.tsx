import Link from "next/link";
import clsx from "clsx";
import s from "./page-summary.module.css";

/* ─── PageSummary : sommaire de la page, signe DeepAgentic ───
   Bloc sombre pose a droite des heros : les grandes parties de la page,
   chacune en lien vers sa section. */

export interface SummaryItem {
  /** Sur-titre court de la partie (ex. « Le constat »). */
  label: string;
  /** Titre de la partie. */
  title: string;
  /** Ancre de la section (ex. "#constat"). */
  href: string;
}

interface PageSummaryProps {
  items: SummaryItem[];
  /** Phrase de bas de bloc. */
  note?: string;
  className?: string;
}

export function PageSummary({ items, note, className }: PageSummaryProps) {
  return (
    <aside className={clsx(s.block, className)} aria-label="Sur cette page">
      <div className={s.head}>
        <span className={s.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img draggable={false} src="/logos/deepagentic.jpg" alt="" width={36} height={36} />
          DeepAgentic
        </span>
        <span className={s.sub}>Sur cette page</span>
      </div>
      <ol className={s.list}>
        {items.map((it, i) => (
          <li key={it.href}>
            <Link href={it.href} className={s.item}>
              <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
              <span className={s.text}>
                <span className={s.label}>{it.label}</span>
                <span className={s.title}>{it.title}</span>
              </span>
              <svg className={s.arrow} aria-hidden="true" viewBox="0 0 16 16" width="14" height="14">
                <path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </Link>
          </li>
        ))}
      </ol>
      {note && <p className={s.note}>{note}</p>}
    </aside>
  );
}
