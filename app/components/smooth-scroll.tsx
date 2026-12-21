"use client";

import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useLayoutEffect, type ReactNode } from "react";

/* Changement de page : la nouvelle page s'affiche directement en haut, sans
   l'animation de remontee (defilement doux de Lenis et de scroll-behavior). */
function ScrollTopOnNavigate() {
  const pathname = usePathname();
  const lenis = useLenis();

  useLayoutEffect(() => {
    // Un lien vers une ancre (#section) garde son propre defilement.
    if (window.location.hash) return;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, behavior: "instant" });
    // Seul le changement de page declenche le saut, pas l'arrivee de l'instance Lenis.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        anchors: true,
      }}
    >
      <ScrollTopOnNavigate />
      {children}
    </ReactLenis>
  );
}
