import type { Metadata, Viewport } from "next";
// En premier : globals.css fixe l'ordre des calques CSS (site-base < kit)
// avant que le CSS d'un composant ne soit lu.
import "./globals.css";
import { Instrument_Serif, Inter, Newsreader, Sora, Space_Mono } from "next/font/google";
import Navigation from "./components/ui/navigation";
import SideNav from "./components/ui/side-nav";
import SiteFooter from "./components/ui/site-footer";
import SmoothScroll from "./components/smooth-scroll";
import Reveal from "./components/ui/reveal";
import Script from "next/script";

// Typo : Newsreader (light, comme qapten.com) pour les titres, Sora pour les accroches,
// Space Mono pour les labels, Inter pour le texte courant.
// Instrument Serif ne sert qu'aux logos texte des produits.
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Julien Lucas — Applied AI Engineer, des agents et RAG en prod de bout en bout",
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
    logo: "https://www.julienlucas.com/logos/deepagentic.png",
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
      className={`${sora.variable} ${inter.variable} ${newsreader.variable} ${spaceMono.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=G-LZL71FQRRE`}
          strategy="afterInteractive"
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
          strategy="afterInteractive"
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
