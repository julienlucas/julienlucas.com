import clsx from "clsx";
import s from "./logo.module.css";

/* ─── LogoTile : un logo d'app dans une tuile carree ─── */
interface LogoTileProps {
  /** Image du logo. Sans image, `text` s'affiche en monogramme. */
  src?: string;
  text?: string;
  /** Couleur de fond de la tuile (souvent celle du logo). */
  bg?: string;
  /** Cote de la tuile en px. */
  size?: 36 | 48;
  /** Part de la tuile occupee par l'image (1 = pleine tuile). */
  fill?: number;
  /** Passe en blanc un logo noir sur fond transparent. */
  invert?: boolean;
  className?: string;
}

export function LogoTile({ src, text, bg = "var(--c-ink)", size = 48, fill = 1, invert = false, className }: LogoTileProps) {
  const img = Math.round(size * fill);
  return (
    <span
      className={clsx(s.tile, className)}
      style={{ width: size, height: size, background: bg }}
      aria-hidden="true"
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img draggable={false} src={src} alt="" width={img} height={img} className={invert ? s.invert : undefined} />
      ) : (
        <span className={s.mono} style={{ fontSize: Math.round(size * 0.42) }}>
          {text}
        </span>
      )}
    </span>
  );
}

/* ─── LogoMarquee : rangees de logos qui defilent en boucle ───
   Chaque rangee est repetee pour couvrir les ecrans larges, puis doublee
   pour boucler a -50 % sans saut. Une rangee sur deux part en sens inverse.
   Seule la premiere serie est lue par les lecteurs d'ecran. */
export interface MarqueeItem {
  src: string;
  name: string;
  /** Pose le logo sur une tuile blanche (logos bitmap sur fond blanc). */
  tile?: boolean;
}

interface LogoMarqueeProps {
  title: string;
  rows: MarqueeItem[][];
  /** sm : logos 28px (technos) · lg : logos 56px (references clients). */
  size?: "sm" | "lg";
  /** Temps de defilement de 10 logos, en secondes. */
  duration?: number;
  id?: string;
}

const MIN_ITEMS = 32;

export function LogoMarquee({ title, rows, size = "sm", duration = 40, id }: LogoMarqueeProps) {
  return (
    <section className={clsx(s.marquee, s[size])} aria-label={title} id={id} data-reveal>
      <p className={s.title}>{title}</p>
      {rows.map((row, r) => {
        // La boucle recule d'une moitie de piste : cette moitie doit etre plus
        // large que l'ecran, sinon un trou apparait avant le raccord. Au moins
        // MIN_ITEMS logos par moitie (~3 300 px au plus serre), de quoi couvrir
        // un ecran 4K.
        const repeat = Math.max(1, Math.ceil(MIN_ITEMS / row.length));
        const half = Array.from({ length: repeat }, () => row).flat();
        // Vitesse constante quel que soit le nombre de logos : `duration` vaut
        // pour 10 logos.
        const seconds = (duration * half.length) / 10;
        return (
          <div className={s.strip} key={r}>
            <ul
              className={clsx(s.track, r % 2 === 1 && s.reverse)}
              style={{ animationDuration: `${seconds}s` }}
            >
              {[...half, ...half].map((it, i) => (
                <li key={`${it.src}-${i}`} className={s.item} aria-hidden={i >= row.length ? true : undefined}>
                  <span className={clsx(s.logo, it.tile && s.logoTile)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img draggable={false} src={it.src} alt="" loading="lazy" />
                  </span>
                  {it.name}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
