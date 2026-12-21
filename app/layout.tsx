import type { Metadata, Viewport } from "next";
// En premier : globals.css fixe l'ordre des calques CSS (site-base < kit)
// avant que le CSS d'un composant ne soit lu.
import "./globals.css";
import { DM_Sans, Instrument_Serif, Newsreader, Poppins } from "next/font/google";
import Navigation from "./components/ui/navigation";
import SideNav from "./components/ui/side-nav";
import SiteFooter from "./components/ui/site-footer";
import SmoothScroll from "./components/smooth-scroll";
import Reveal from "./components/ui/reveal";
import Script from "next/script";

// Typo : deux familles pour le site. Newsreader (serif) pour les titres et les italiques,
// DM Sans (comme youaredoingokay.com) pour tout le reste.
// Essai : Satoshi (Fontshare) reste dans app/fonts pour revenir en arriere.
// Exception : Instrument Serif italique, reservee au logo Prospable (sa police exacte).
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

// Corps de texte : Poppins, repris de seo-sans-migraine.fr.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  // 400 pour le texte, 700 pour le gras (<strong>) : la graisse 600 n'est jamais utilisee.
  weight: ["400", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  display: "swap",
  // Seulement pour le nom Prospable : pas prechargee, elle ne retarde pas la page.
  preload: false,
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Julien Lucas - Applied AI Engineer, des agents et RAG en prod de bout en bout",
  description:
    "Julien Lucas. Cinq ans à coder pour des scale-ups. Une bascule fin 2024 vers l'IA. Aujourd'hui ingénieur en IA appliquée.",
  authors: [{ name: "Julien Lucas", url: "https://www.julienlucas.com" }],
  publisher: "DeepAgentic",
  manifest: "/favicons/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicons/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicons/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicons/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      {
        url: "/favicons/android-icon-192x192.png",
        type: "image/png",
        sizes: "192x192",
      },
    ],
    apple: [
      { url: "/favicons/apple-icon-57x57.png", sizes: "57x57" },
      { url: "/favicons/apple-icon-60x60.png", sizes: "60x60" },
      { url: "/favicons/apple-icon-72x72.png", sizes: "72x72" },
      { url: "/favicons/apple-icon-76x76.png", sizes: "76x76" },
      { url: "/favicons/apple-icon-114x114.png", sizes: "114x114" },
      { url: "/favicons/apple-icon-120x120.png", sizes: "120x120" },
      { url: "/favicons/apple-icon-144x144.png", sizes: "144x144" },
      { url: "/favicons/apple-icon-152x152.png", sizes: "152x152" },
      { url: "/favicons/apple-icon-180x180.png", sizes: "180x180" },
    ],
  },
  other: {
    "msapplication-TileColor": "#ffffff",
    "msapplication-TileImage": "/favicons/ms-icon-144x144.png",
    "msapplication-config": "/favicons/browserconfig.xml",
  },
};

// Donnees structurees : relie la personne (Julien Lucas) a sa societe
// (DeepAgentic) pour que les moteurs de recherche fusionnent les deux identites.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Julien Lucas",
  url: "https://www.julienlucas.com",
  jobTitle: "Applied AI Engineer",
  sameAs: [
    "https://www.linkedin.com/in/julien-lucas-jl/",
    "https://www.youtube.com/@JulienLucas",
    "https://github.com/julienlucas",
  ],
  worksFor: {
    "@type": "Organization",
    name: "DeepAgentic",
    url: "https://www.julienlucas.com",
    logo: "https://www.julienlucas.com/logos/deepagentic.jpg",
    sameAs: ["https://www.deepagenticai.co"],
    founder: { "@type": "Person", name: "Julien Lucas" },
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      // Next coupe le defilement doux le temps d'un changement de page (pas de remontee animee).
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} ${poppins.variable} ${newsreader.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Theme pose avant l'affichage : pas de flash clair en mode sombre. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}",
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=G-LZL71FQRRE`}
          strategy="lazyOnload"
        />
        <Script
          id="gtag-init"
          dangerouslySetInnerHTML={{
            __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-LZL71FQRRE', {
            page_path: window.location.pathname,
          });
        `,
          }}
          strategy="lazyOnload"
        />
        <SmoothScroll>
          <Navigation />
          <SideNav />
          <main>{children}</main>
          <SiteFooter />
          <Reveal />
        </SmoothScroll>
      </body>
    </html>
  );
}
