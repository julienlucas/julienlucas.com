"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Linkedin, Mail, Phone } from "lucide-react";
import { Heading, Muted } from "./typography";
import s from "./site-footer.module.css";

const contacts = [
  { href: "tel:+33676095805", Icon: Phone, label: "06 76 09 58 05" },
  { href: "mailto:contact@julienlucas.com", Icon: Mail, label: "contact@julienlucas.com" },
  { href: "https://www.linkedin.com/in/julien-lucas-jl/", Icon: Linkedin, label: "in/julien-lucas-jl", external: true },
];

export default function SiteFooter() {
  const pathname = usePathname();
  // /links is a standalone Linktree page — no site chrome.
  if (pathname?.startsWith("/links")) return null;

  return (
    <footer className={s.footer} id="contact">
      <div className={s.inner}>
        <div className={s.head}>
          <div className={s.identity}>
            <span className={s.company}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img draggable={false} src="/logos/deepagentic.jpg" alt="" width={32} height={32} />
              Julien Lucas · DeepAgenticAI
            </span>
            <Heading level={2} size="h3">
              Un problème à résoudre&nbsp;? <Muted>Parlons-en.</Muted>
            </Heading>
            {/* Carte projet, calquee sur « Envie de travailler avec moi ? » d'amandinebart.fr. */}
            <div className={s.projectCard}>
              <div className={s.projectTop}>
                <span className={s.projectLogo}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img draggable={false} src="/logos/deepagentic.jpg" alt="" width={22} height={22} />
                  DeepAgenticAI
                </span>
                <p className={s.projectTitle}>Développer un système agentique</p>
              </div>
              <a href="mailto:contact@julienlucas.com?subject=Projet%20agentique" className={s.projectLink}>
                Parler de mon projet
              </a>
            </div>
          </div>
          <ul className={s.contacts}>
            {contacts.map(({ href, Icon, label, external }) => (
              <li key={href}>
                <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={s.grid}>
          <div className={s.col}>
            <h5>Explorer</h5>
            <Link href="/methode">Ma méthode et mon offre</Link>
            <Link href="/etudes-de-cas">Études de cas</Link>
            <Link href="/#parcours">Parcours</Link>
          </div>

          <div className={s.col}>
            <h5>Ailleurs</h5>
            <a href="https://www.youtube.com/@JulienLucas" target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
            <a href="https://github.com/julienlucas" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <div className={s.bottom}>
          <div>© {new Date().getFullYear()} Julien Lucas · DeepAgenticAI · Avignon</div>
          <div className={s.legal}>
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/politique-donnees">Politique de données</Link>
            <span>Tous droits réservés</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
