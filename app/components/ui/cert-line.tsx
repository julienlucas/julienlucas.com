import clsx from "clsx";
import s from "./cert-line.module.css";

/* ─── CertLine : « Certifié » suivi des logos IBM et DeepLearning.AI ───
   Petite ligne de preuve sous les boutons d'un hero. */
export function CertLine({ className }: { className?: string }) {
  return (
    <p className={clsx(s.line, className)}>
      <span>Certifié</span>
      <span className={s.logos}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img draggable={false} src="/ibm.svg" alt="IBM" className={s.ibm} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img draggable={false} src="/deeplearning.png" alt="DeepLearning.AI" className={s.dlai} />
      </span>
    </p>
  );
}
