"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Linkedin, Mail, Phone, ArrowRight } from "lucide-react";
import { Heading, Muted } from "./typography";
import s from "./site-footer.module.css";
import { caseStudies } from "@/app/etudes-de-cas/cases";

/* Sous l'accroche des etudes de cas : une autre etude, tiree au hasard (sans vignette).
   Tiree apres le premier rendu : le serveur et le navigateur affichent la meme chose. */
function OtherCase({ pathname }: { pathname: string }) {
  const [pick, setPick] = useState<(typeof caseStudies)[number] | null>(null);

  useEffect(() => {
    const others = caseStudies.filter((c) => pathname !== `/etudes-de-cas/${c.slug}`);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPick(others[Math.floor(Math.random() * others.length)] ?? null);
  }, [pathname]);

  if (!pick) return null;
  return (
    <Link href={`/etudes-de-cas/${pick.slug}`} className={s.otherCase}>
      <span className={s.otherHead}>
        <span className={s.otherLabel}>Autre étude de cas · {pick.status}</span>
        <span className={s.otherTitle}>{pick.client}</span>
      </span>
      <span className={s.otherSummary}>{pick.summary}</span>
      <span className={s.otherArrow} aria-hidden="true"><ArrowRight size="1em" strokeWidth={2} className="icon-arrow" aria-hidden="true" /></span>
    </Link>
  );
}

/* Les quatre applications en ligne (la mission CVC n'a pas de site public). */
const apps = [
  { label: "Prospable", href: "https://prospable.com" },
  { label: "Agentic Search", href: "https://agentic-search.cc" },
  { label: "Shootingpro", href: "https://shootingpro.co" },
  { label: "Closechat", href: "https://closechat.co" },
];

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
      <div className={s.inner} data-reveal>
        <div className={s.head}>
          <div className={s.identity}>
            <span className={s.company}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img draggable={false} src="/logos/deepagentic.jpg" alt="" width={32} height={32} />
              Julien Lucas · DeepAgenticAI
            </span>
            <Heading level={2} size="h3">
              {/* Pages d'une etude de cas : accroche liee au projet qu'on vient de lire. */}
              {pathname?.startsWith("/etudes-de-cas/") ? "Un besoin similaire" : "Un problème IA à résoudre"}&nbsp;?{" "}
              <Muted>Parlons-en.</Muted>
            </Heading>
            <div className={s.projectCards}>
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
              {/* Deuxieme carte : vers la page methode et offre, en bleu accent. */}
              <div className={`${s.projectCard} ${s.methodCard}`}>
                <div className={s.projectTop}>
                  <span className={s.projectLogo}>Ma méthode et mon offre</span>
                  <p className={s.projectTitle}>Cadrer, architecturer, mesurer, déployer</p>
                </div>
                <Link href="/methode" className={s.projectLink}>
                  Découvrir la méthode
                </Link>
              </div>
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

        {/* Etudes de cas : une autre etude, sur toute la largeur, sous le bloc contact. */}
        {pathname?.startsWith("/etudes-de-cas/") && <OtherCase pathname={pathname} />}

        <div className={s.grid}>
          <div className={s.col}>
            <h5>Explorer</h5>
            <Link href="/methode">Ma méthode et mon offre</Link>
            <Link href="/etudes-de-cas">Études de cas</Link>
            <Link href="/#parcours">Parcours</Link>
          </div>

          <div className={s.col}>
            <h5>Mes produits</h5>
            {apps.map((a) => (
              <a key={a.href} href={a.href} target="_blank" rel="noopener noreferrer">
                {a.label}
              </a>
            ))}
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
