"use client";

import Link from "next/link";
import Script from "next/script";
import { useState, useSyncExternalStore } from "react";
import { Button } from "./button";
import s from "./cookie-banner.module.css";

const GA_ID = "G-LZL71FQRRE";
const STORAGE_KEY = "cookie-consent";

type Choice = "accepted" | "refused";
/* pending : rendu serveur, le choix n'est pas encore connu (rien ne s'affiche). */
type Consent = Choice | "unset" | "pending";

/* Le choix vit dans localStorage ; la copie en memoire prend le relais
   si le navigateur bloque le stockage. */
let memory: Choice | null = null;
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}
function getConsent(): Consent {
  if (memory) return memory;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "accepted" || stored === "refused") return stored;
  } catch {}
  return "unset";
}
const getServerConsent = (): Consent => "pending";

function save(choice: Choice) {
  memory = choice;
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {}
  listeners.forEach((notify) => notify());
}

function Toggle({
  enabled,
  onChange,
  disabled,
  label,
}: {
  enabled: boolean;
  onChange?: (value: boolean) => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!enabled)}
      className={s.toggle}
    >
      <span className={s.thumb} />
    </button>
  );
}

/** Bandeau cookies (repris de deepagenticai). Google Analytics n'est charge qu'apres accord. */
export default function CookieBanner() {
  const consent = useSyncExternalStore(subscribe, getConsent, getServerConsent);
  const [customize, setCustomize] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  if (consent === "accepted") {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
        <Script
          id="gtag-init"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}', {
            page_path: window.location.pathname,
          });
        `,
          }}
        />
      </>
    );
  }
  if (consent !== "unset") return null;

  return (
    <section className={s.root} aria-labelledby="cookie-title">
      <p className={s.eyebrow}>Cookies</p>
      <h2 id="cookie-title" className={s.title}>Les cookies</h2>
      <p className={s.text}>
        J&apos;utilise quelques cookies d&apos;analyse pour comprendre ce qui résonne. Pas de publicité,
        juste une mesure d&apos;audience. Vous gardez la main sur le reste.
      </p>

      {customize ? (
        <ul className={s.options}>
          <li>
            <div>
              <p className={s.optionTitle}>Essentiels</p>
              <p className={s.optionText}>Thème, choix des cookies. Toujours actifs.</p>
            </div>
            <Toggle enabled disabled label="Essentiels (toujours actifs)" />
          </li>
          <li>
            <div>
              <p className={s.optionTitle}>Analyse (Google Analytics)</p>
              <p className={s.optionText}>Pages vues, provenance, type d&apos;appareil.</p>
            </div>
            <Toggle enabled={analytics} onChange={setAnalytics} label="Analyse (Google Analytics)" />
          </li>
        </ul>
      ) : (
        <button type="button" className={s.customize} onClick={() => setCustomize(true)}>
          Personnaliser
        </button>
      )}

      <div className={s.actions}>
        <Button variant="secondary" arrow="none" className={s.action} onClick={() => save("refused")}>
          Refuser
        </Button>
        <Button
          arrow="none"
          className={s.action}
          onClick={() => save(!customize || analytics ? "accepted" : "refused")}
        >
          {customize ? "Enregistrer" : "Accepter"}
        </Button>
      </div>

      <Link href="/politique-donnees" className={s.policy}>
        Politique de données
      </Link>
    </section>
  );
}
