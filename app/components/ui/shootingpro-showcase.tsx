import { ArrowDown } from "lucide-react";
import s from "./shootingpro-showcase.module.css";
import { SmartImage } from "@/app/components/ui/smart-image";

/**
 * Avant / après Shootingpro : les selfies amateur fournis en entrée, puis les
 * portraits générés par le modèle. Images issues de la colonne « Creator
 * Edition » de la landing du produit. Bloc purement visuel.
 */

const sources = ["/shootingpro/src-01.jpg", "/shootingpro/src-02.jpg", "/shootingpro/src-03.jpg"];
const rendus = ["/shootingpro/gen-01.jpg", "/shootingpro/gen-02.jpg", "/shootingpro/gen-03.jpg", "/shootingpro/gen-04.jpg"];

export default function ShootingproShowcase() {
  return (
    <div className={s.sp}>
      <div className={s.avant}>
        <span className={s.lab}>
          Avant<i>quelques selfies</i>
        </span>
        <span className={s.thumbs}>
          {sources.map((src) => (
            <SmartImage key={src} src={src} alt="" aria-hidden sizes="64px" />
          ))}
        </span>
        <span className={s.arrow} aria-hidden="true">
          <ArrowDown size={13} strokeWidth={2.2} />
        </span>
      </div>

      <span className={`${s.lab} ${s.labApres}`}>
        Après<i>portraits générés</i>
      </span>

      <div className={s.gen}>
        {rendus.map((src, i) => (
          <SmartImage
            key={src}
            sizes="(max-width: 960px) 50vw, 240px"
            src={src}
            alt={
              i === 0
                ? "Portrait généré par Shootingpro à partir de selfies amateur"
                : ""
            }
            aria-hidden={i !== 0}
          />
        ))}
      </div>
    </div>
  );
}
