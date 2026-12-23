import Link from "next/link";
import clsx from "clsx";
import type { OfferCard as OfferCardData } from "@/app/content/home";
import { Pill } from "./badge";
import { PhoneThumb } from "./phone-thumb";
import s from "./offer-card.module.css";
import { SmartImage } from "@/app/components/ui/smart-image";

/* Carte projet (calquee sur amandinebart.fr) : visuel, pastille, nom, texte
   court et lien. Accueil : lien en bas. Hero de /etudes-de-cas : variante
   compacte sans lien, toute la carte mene a l'etude de cas. */
export function OfferCard({
  card,
  compact = false,
  className,
}: {
  card: OfferCardData;
  /** Version reduite, carte entiere cliquable vers l'etude de cas, sans lien en bas. */
  compact?: boolean;
  className?: string;
}) {
  const media = card.cover ? (
    <SmartImage
      src={card.cover.src}
      alt=""
      sizes="(max-width: 600px) 100vw, 360px"
      quality={85}
      style={card.cover.position ? { objectPosition: card.cover.position } : undefined}
    />
  ) : card.chat ? (
    <PhoneThumb />
  ) : (
    <span className={s.fallback} style={card.panel ? { background: card.panel } : undefined}>
      {card.name}
    </span>
  );

  if (compact) {
    return (
      <Link href={card.caseHref} className={clsx(s.card, s.compact, s.whole, className)}>
        <span className={s.media}>{media}</span>
        <span className={s.body}>
          <span className={s.head}>
            <Pill>{card.pill}</Pill>
            <span className={s.title}>{card.name}</span>
          </span>
          <span className={s.text}>{card.teaser}</span>
        </span>
      </Link>
    );
  }

  return (
    <div className={clsx(s.card, className)}>
      <a href={card.href} className={s.media} tabIndex={-1} aria-hidden="true">
        {media}
      </a>
      <div className={s.body}>
        <div className={s.main}>
          <div className={s.head}>
            <Pill>{card.pill}</Pill>
            <h3 className={s.title}>
              <a href={card.href}>{card.name}</a>
            </h3>
          </div>
          <p className={s.text}>{card.teaser}</p>
        </div>
        <a
          href={card.link.href}
          {...(card.link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className={s.link}
        >
          {card.link.label}
        </a>
      </div>
    </div>
  );
}
