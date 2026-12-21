import Link from "next/link";
import clsx from "clsx";
import { List } from "./data";
import { TodoText } from "./todo-text";
import s from "./offer-stack.module.css";
import { ArrowRight } from "lucide-react";

/* ─── OfferStack : offres numerotees en cartes qui s'empilent ───
   Chaque carte reste collee sous la nav pendant le defilement, la suivante
   vient se poser dessus, legerement decalee. Gauche : numero, titre,
   accroche, prix. Droite : detail, engagement et lien. */
export interface Offer {
  stage: string;
  title: string;
  tagline: string;
  price: string;
  /** Precisions sous le prix, en petites puces. */
  priceNotes?: string[];
  body: string[];
  includes: string[];
  commitment: string;
  cta: string;
  href?: string;
}

export function OfferStack({
  offers,
  numbered = true,
  className,
}: {
  offers: Offer[];
  /** false : pas de « 01 · » devant l'etape (utile pour une offre seule). */
  numbered?: boolean;
  className?: string;
}) {
  return (
    <ol className={clsx(s.stack, className)}>
      {offers.map((o, i) => (
        <li key={o.title} className={s.item} style={{ top: `calc(var(--offer-top) + ${i} * 18px)` }}>
          <article className={s.card}>
            <div className={s.left}>
              <p className={s.num}>
                {numbered && `${String(i + 1).padStart(2, "0")} · `}
                {o.stage}
              </p>
              <h3 className={s.title}>{o.title}</h3>
              <p className={s.tagline}>{o.tagline}</p>
              <p className={s.price}>
                <TodoText>{o.price}</TodoText>
              </p>
              {o.priceNotes && (
                <ul className={s.priceNotes}>
                  {o.priceNotes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className={s.right}>
              {o.body.map((p) => (
                <p key={p} className={s.body}>
                  {p}
                </p>
              ))}
              <List items={o.includes} marker="check" />
              <p className={s.commitment}>
                <strong>Mon engagement :</strong> {o.commitment}
              </p>
              <Link href={o.href ?? "/#contact"} className={s.cta}>
                {o.cta} <ArrowRight size="1em" strokeWidth={2} className="icon-arrow" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
