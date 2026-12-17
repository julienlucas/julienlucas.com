import s from "./brand-logo.module.css";

/* Logos texte des produits, tels que sur leurs propres sites.
   Ce sont des identites de marque : leurs couleurs et polices sont
   volontairement hors des tokens du UI kit. */
export type Brand = "prospable" | "agentic-search" | "shootingpro" | "closechat";

export default function BrandLogo({ brand }: { brand: Brand }) {
  if (brand === "prospable") {
    return (
      <span className={`${s.logo} ${s.prospable}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img draggable={false} src="/logos/prospable-mark.png" alt="" aria-hidden="true" />
        Prospable
      </span>
    );
  }
  if (brand === "closechat") {
    return <span className={`${s.logo} ${s.closechat}`}>Closechat</span>;
  }
  if (brand === "agentic-search") {
    return (
      <span className={`${s.logo} ${s.agentic}`}>
        <span className={s.mark} aria-hidden="true">
          <span>As</span>
        </span>
        <span>
          Agentic <span className={s.serif}>Search</span>
        </span>
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img draggable={false}
      src="/logos/shootingpro.png"
      alt="Shootingpro"
      className={s.shootingpro}
      width={1282}
      height={184}
    />
  );
}
