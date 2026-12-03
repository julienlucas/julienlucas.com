"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "./site-footer.module.css";

export default function SiteFooter() {
  const pathname = usePathname();
  // /links is a standalone Linktree page — no site chrome.
  if (pathname?.startsWith("/links")) return null;

  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.giant}>
          Julien
          <br />
          Lucas
          <span className={s.cursor} aria-hidden="true">
            .
          </span>
        </div>

        <div className={s.grid}>
          <div className={`${s.col} ${s.about}`}>
            <h5>À propos</h5>
            <span className={s.company}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/deepagentic.png" alt="" width={32} height={32} />
              DeepAgentic
            </span>
            <p>
              Basé à Avignon. Cinq ans à coder pour des startups et des
              scale-ups, bascule vers l&apos;AI Engineering début 2025. Quatre
              produits IA en production, construits seul, de bout en bout.
              J&apos;exerce sous DeepAgentic, ma société d&apos;ingénierie IA.
            </p>
            <span className={s.place}>Avignon, France</span>
          </div>

          <div className={s.col}>
            <h5>Produits</h5>
            <Link href="/#produit-prospable">Prospable.com</Link>
            <Link href="/#produit-agentic-search">Agentic-search.cc</Link>
            <Link href="/#produit-shootingpro">Shootingpro.co</Link>
            <Link href="/#produit-closechat">Closechat.co</Link>
          </div>

          <div className={s.col}>
            <h5>Explorer</h5>
            <Link href="/mon-approche">Mon approche</Link>
            <Link href="/methode">Ma méthode</Link>
            <Link href="/mon-offre">Mon offre</Link>
            <Link href="/etudes-de-cas">Études de cas</Link>
            <Link href="/#mes-produits">Projets</Link>
            <Link href="/#parcours">Parcours</Link>
            <Link href="/#certifications">Certifications</Link>
            <Link href="/#pocs">Proof of concept</Link>
            <Link href="/#contact">Contact</Link>
          </div>

          <div className={s.col}>
            <h5>Social</h5>
            <a
              href="https://www.linkedin.com/in/julien-lucas-jl/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://www.youtube.com/@JulienLucas"
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube
            </a>
            <a
              href="https://github.com/julienlucas"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className={s.bottom}>
          <div>© {new Date().getFullYear()} Julien Lucas · DeepAgentic · Écrit à Avignon</div>
          <div>Tous droits réservés</div>
        </div>
      </div>
    </footer>
  );
}
