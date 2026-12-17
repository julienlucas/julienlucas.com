/* Contenu de l'accueil. La page compose ces donnees avec le UI kit. */
import type { TimelineItem } from "@/app/components/ui/kit";

import type { Brand } from "@/app/components/brand-logo";

export interface Product {
  id: string;
  /** Logo de marque affiche dans le bloc produit (absent pour Closechat). */
  brand?: Brand;
  tag: string;
  name: string;
  tile: { src?: string; text?: string; bg: string; fill?: number; invert?: boolean };
  title: string;
  /** Mot du titre mis en italique bleu. */
  titleAccent?: string;
  /** Peut contenir du gras : voir `taglineStrong`. */
  tagline: string;
  taglineStrong?: [string, string, string];
  audience: string;
  stats: { value: string; label: string }[];
  /** Application publique ; absente pour une mission client. */
  site?: { label: string; href: string };
  caseStudy: string;
  visual:
    | { kind: "shot"; src: string; alt: string; width: number; height: number; ratio?: string }
    | { kind: "showcase" }
    | { kind: "panel"; year: string }
    /** Panneau de couleur au nom du produit en Instrument Serif italique (comme sa carte). */
    | { kind: "brand"; bg: string };
  card: {
    sub: string;
    desc: string;
    status: "live" | "beta" | "paused";
    /** Texte court de la carte sous le hero. */
    teaser: string;
    /** Visuel de la carte ; absent : panneau sombre au nom du produit. */
    cover?: { src: string; alt: string; position?: string };
    /** Couleur de ce panneau (noir par defaut). */
    panel?: string;
    /** Nom du panneau en Instrument Serif italique (comme le logo Prospable). */
    panelBrand?: boolean;
  };
}

export const products: Product[] = [
  {
    id: "produit-prospable",
    brand: "prospable",
    tag: "Prospection IA et automatisée",
    name: "Prospable",
    tile: { src: "/prospable.png", bg: "#1F21D5" },
    title: "Votre prospection sur signaux d'intentions",
    titleAccent: "signaux",
    tagline:
      "La prospection automatisée sur signaux d'intention et ICP détectés sur LinkedIn, prospects enrichis, cold emails et MP LinkedIn écrits selon le signal. Chauffe des boîtes en continu. Achat de boîtes Google à 4,5€, domaines. Tout est là.",
    audience: "Les fondateurs, équipes B2B et indépendants",
    stats: [
      { value: "Email + LinkedIn", label: "Offres d'emploi, nouveaux recrutements et autres signaux" },
      { value: "20 à 300 envois/jour", label: "Emails ciblés envoyés en autopilote" },
    ],
    site: { label: "Voir l'application", href: "https://prospable.com" },
    caseStudy: "/etudes-de-cas/prospable",
    visual: { kind: "shot", src: "/prospable-c.jpg", alt: "Tableau de bord Prospable", width: 2013, height: 1158, ratio: "5/4" },
    card: { sub: "SaaS · Fondateurs et équipes B2B", desc: "Cold email IA", status: "live",
      teaser: "Prospection email et LinkedIn déclenchée par les signaux d'intention, messages écrits par l'IA selon le signal.",
      cover: { src: "/prospable-c.jpg", alt: "Tableau de bord Prospable" },
    },
  },
  {
    id: "produit-cvc-assistant",
    tag: "Mission client · Agent RAG",
    name: "CVC Assistant",
    tile: { src: "/logos/cvc-assistant.svg", bg: "#3795af" },
    title: "Agent dépannage RAG pour pompes à chaleur et autres",
    titleAccent: "dépannage",
    tagline:
      "Un assistant pour les techniciens de terrain : ils décrivent la panne, l'agent cherche dans les notices constructeur et la fiche de la machine, suit le logigramme de diagnostic du fabricant et cite chaque source à la page près.",
    audience: "Les techniciens de terrain qui dépannent des pompes à chaleur",
    stats: [
      { value: "94,5 % de réponses justes", label: "Avec la méthode de diagnostic en 5 phases" },
      { value: "5 000 documents", label: "Indexation de notices, livres de référence, DTU et abaques" },
    ],
    caseStudy: "/etudes-de-cas/cvc-assistant",
    visual: { kind: "shot", src: "/cvc.jpg", alt: "Couverture d'un guide constructeur de pompe à chaleur", width: 822, height: 1173 },
    card: { sub: "Mission client", desc: "Mission client", status: "live",
      teaser: "Un agent de dépannage pour techniciens CVC qui suit les logigrammes constructeur et cite la page exacte de la notice.",
      cover: { src: "/cvc.jpg", alt: "Couverture d'un guide constructeur de pompe à chaleur", position: "center 18%" },
    },
  },
  {
    id: "produit-agentic-search",
    brand: "agentic-search",
    tag: "RAG agentique",
    name: "Agentic Search",
    tile: { src: "/logos/agentic-search.png", bg: "#ED3108" },
    title: "La recherche agentique sur vos données",
    titleAccent: "agentique",
    tagline:
      "Un agent qui répond sur vos documents (PDF, rapports, contrats, Drive, Notion, Slack) en citant la page exacte. Plutôt que de lui servir des extraits découpés à l'avance, j'ai développé des outils de navigation que l'agent utilise lui-même : relancer la recherche, ouvrir un document, lire la page entière, regarder le contexte autour. Serveur MCP et API REST.",
    audience: "Les équipes qui cherchent des réponses fiables dans leurs documents",
    stats: [
      { value: "88,1 % sur FinanceBench", label: "12 000 pages, 84 rapports indexés ensemble, 135 questions" },
      { value: "3 agents IA", label: "Outils de navigation : relancer la recherche, ouvrir un doc, lire la page entière" },
    ],
    site: { label: "Voir l'application", href: "https://agentic-search.cc" },
    caseStudy: "/etudes-de-cas/agentic-search",
    visual: { kind: "shot", src: "/agentic-search.jpg", alt: "Chat Agentic Search avec réponse sourcée", width: 2039, height: 1238, ratio: "5/4" },
    card: { sub: "SaaS · MCP et API REST", desc: "RAG agentique", status: "beta",
      teaser: "Un agent qui navigue dans vos documents et répond en citant la page exacte. 88,1 % sur FinanceBench.",
      cover: { src: "/agentic-search.png", alt: "Agentic Search : une réponse sourcée à la page du rapport annuel AMD" },
    },
  },
  {
    id: "produit-shootingpro",
    brand: "shootingpro",
    tag: "Portraits IA",
    name: "Shootingpro",
    tile: { src: "/shootingpro.png", bg: "var(--c-ink)", fill: 0.875, invert: true },
    title: "Générez vos portraits pro avec les modèles Flux",
    titleAccent: "portraits",
    tagline:
      "Quelques selfies en entrée, une série de portraits professionnels en sortie — LinkedIn, CV, presse. Modèles Flux fine-tunés en LoRA, sur un pipeline d'inférence GPU.",
    audience: "Les personnes à la recherche d'un shooting professionnel",
    stats: [
      { value: "Finetuning Flux1", label: "Fine-tuné en LoRA, un modèle par client" },
      { value: "2025", label: "Mon premier produit IA" },
    ],
    site: { label: "Voir l'application", href: "https://shootingpro.co" },
    caseStudy: "/etudes-de-cas/shootingpro",
    visual: { kind: "showcase" },
    card: { sub: "SaaS · Fine-tuning LoRA Flux 1", desc: "Portraits IA", status: "live",
      teaser: "Quelques selfies en entrée, des portraits pro en sortie. Modèles Flux fine-tunés en LoRA.",
      cover: { src: "/shootingpro/gen-01.jpg", alt: "Portrait professionnel généré par Shootingpro" },
    },
  },
  {
    id: "produit-closechat",
    tag: "Agent LangGraph",
    name: "Closechat",
    tile: { text: "Cc", bg: "var(--c-ink)" },
    title: "Votre agent de qualification commerciale sur WhatsApp",
    titleAccent: "qualification",
    tagline:
      "Un agent LangGraph/LangChain branché sur l'API Meta WhatsApp qui qualifie des leads dormants, encaisse les objections et pose le RDV directement dans le calendrier du commercial. Uniquement quand l'intérêt est réellement établi.",
    audience: "Les entrepreneurs ayant une audience",
    stats: [{ value: "Scoring BANT", label: "Scoring et gates avant toute prise de RDV" }],
    site: { label: "Voir l'application", href: "https://closechat.co" },
    caseStudy: "/etudes-de-cas/closechat",
    visual: { kind: "brand", bg: "#0d7a3e" },
    card: { sub: "SaaS · En pause", desc: "Agent commercial", status: "paused",
      teaser: "Un agent WhatsApp qui qualifie les leads dormants et pose le RDV quand l'intérêt est établi.",
      panel: "#0d7a3e",
      panelBrand: true,
    },
  },
];

/* Cartes sous le hero : une par produit (lien vers l'application, ou vers
   l'etude de cas pour une mission client). */
export interface OfferCard {
  key: string;
  name: string;
  pill: string;
  teaser: string;
  /** Lien de l'image et du nom. */
  href: string;
  /** position : cadrage CSS de l'image (object-position), « 50% 0% » par defaut. */
  cover?: { src: string; alt: string; position?: string };
  /** Couleur du panneau du haut quand il n'y a pas d'image (noir par defaut). */
  panel?: string;
  /** Nom du panneau en Instrument Serif italique, comme le logo Prospable. */
  panelBrand?: boolean;
  link: { label: string; href: string; external?: boolean };
  /** Etude de cas du projet (cartes du hero de /etudes-de-cas). */
  caseHref: string;
}

export const offerCards: OfferCard[] = [
  ...products.map((p) => ({
    key: p.id,
    name: p.name,
    pill: p.card.desc,
    teaser: p.card.teaser,
    href: `#${p.id}`,
    cover: p.card.cover,
    panel: p.card.panel,
    panelBrand: p.card.panelBrand,
    // Sans application publique (mission client), la carte renvoie a l'etude de cas.
    link: p.site
      ? { label: p.site.label, href: p.site.href, external: true }
      : { label: "Voir l'étude de cas", href: p.caseStudy },
    caseHref: p.caseStudy,
  })),
];

export const careerTimeline: TimelineItem[][] = [
  [
    { label: "iziwork", logo: { src: "/iziwork.jpg" }, period: "2020 — 2021" },
    { label: "Reezocar", logo: { src: "/reezocar.png", tile: true }, period: "2021" },
    { label: "Sewan Groupe", logo: { src: "/sewan.png", tile: true }, period: "2021" },
    { label: "Corum l'Épargne", logo: { src: "/corum.svg", tile: true }, period: "2022" },
    { label: "Smartch (Lead front-end)", logo: { src: "/smartch.jpeg" }, period: "2022 — 2023" },
    { label: "Total", period: "5 ans", total: true },
  ],
  [
    { label: "DeepAgenticAI", logo: { src: "/logos/deepagentic.jpg" }, period: "2025" },
  ],
];

export const certifications = [
  {
    logo: { src: "/deeplearning.png", alt: "DeepLearning.AI", width: 180 },
    org: "Coursera × DeepLearning.AI",
    date: "nov. 2025 — janv. 2026",
    title: "Spécialisation PyTorch pour le Deep Learning",
    href: "https://www.coursera.org/account/accomplishments/professional-cert/KMOYDJ75NIVJ",
    body: "Vision par ordinateur et architectures CNN, NLP, fine-tuning, optimisation de modèles, PyTorch Lightning et Optuna, déploiements ONNX et MLflow.",
  },
  {
    logo: { src: "/ibm.svg", alt: "IBM", height: 29 },
    org: "Coursera × IBM",
    date: "juin 2025 — sept. 2025",
    title: "AI Engineering Professional Certificate",
    href: "https://www.coursera.org/account/accomplishments/specialization/YHXXPPZ0KKZM",
    body: "Agents IA, RAG, MM-RAG, RAG agentique, et fine-tuning de modèles en DPO, PPO, LoRA, QLoRA, instruction-tuning et PEFT avec Hugging Face.",
  },
];

export const pocs = [
  {
    href: "https://mm-rag-styleanalyzer.up.railway.app",
    label: "N° 01 · RAG Multimodal",
    title: "Recommandation de tenues par image",
    meta: "MM-RAG + ConvNext",
    github: "https://github.com/julienlucas/mm-rag-fashionstyle-analyzer",
  },
  {
    href: "https://pneumodiag.up.railway.app",
    label: "N° 02 · DeepLearning",
    title: "Diagnostic de pneumonies depuis une radio",
    meta: "Fine-tuning PyTorch",
    github: "https://github.com/julienlucas/pneumonia-diagnostic-assistant",
  },
  {
    href: "https://fakefinder-nanobananapro.up.railway.app",
    label: "N° 03 · DeepLearning",
    title: "Différenciateur images réelles vs IA (NanoBananaPro, Flux, Midjourney, SD)",
    meta: "Fine-tuning PyTorch",
    github: "https://github.com/julienlucas/fake-detector-nanobananapro",
  },
];
