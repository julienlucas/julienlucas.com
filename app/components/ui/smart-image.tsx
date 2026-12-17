import Image from "next/image";
import type { CSSProperties } from "react";
import { imageSizes } from "@/app/content/image-sizes";

/* ─── SmartImage : image de contenu servie par next/image ───
   Tailles adaptees a l'ecran (srcset + sizes), AVIF/WebP, chargement differe.
   Les dimensions intrinseques viennent de app/content/image-sizes.ts ; une
   image absente de la table retombe sur une <img> simple.
   priority : image visible au chargement (LCP) -> chargee tout de suite. */
interface SmartImageProps {
  src: string;
  alt: string;
  /** Largeur affichee, pour choisir la bonne taille (ex. « (max-width: 960px) 100vw, 50vw »). */
  sizes?: string;
  priority?: boolean;
  /** 85 pour les captures avec du texte, 80 par defaut. */
  quality?: 80 | 85;
  className?: string;
  style?: CSSProperties;
  "aria-hidden"?: boolean;
}

export function SmartImage({ src, alt, sizes = "100vw", priority = false, quality = 80, className, style, ...rest }: SmartImageProps) {
  const dims = imageSizes[src];
  if (!dims) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img draggable={false} src={src} alt={alt} className={className} style={style} loading={priority ? "eager" : "lazy"} decoding="async" {...rest} />
    );
  }
  return (
    <Image
      draggable={false}
      src={src}
      alt={alt}
      width={dims.width}
      height={dims.height}
      sizes={sizes}
      quality={quality}
      preload={priority}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className={className}
      style={style}
      {...rest}
    />
  );
}
