/* Contenu des etudes de cas. Une entree = une page /etudes-de-cas/[slug].
   Tout texte contenant « [À compléter : …] » est rendu surligne dans la
   page : c'est une information a fournir, pas a publier telle quelle. */

export interface CaseFact {
  label: string;
  value: string;
}

export interface CaseMetric {
  value: string;
  label: string;
}

export interface CaseApproachBlock {
  lead: string;
  body: string;
  /** Capture mobile incrustee dans le texte, calee a gauche ou a droite. */
  image?: { src: string; alt: string; side: "left" | "right"; caption?: string };
}

/** Conversation affichee dans un telephone a droite du hero (ecran WhatsApp en HTML). */
export interface CaseChat {
  contact: string;
  alt: string;
  messages: { from: "agent" | "prospect"; text: string; time: string }[];
}

import type { Brand } from "@/app/components/brand-logo";

export interface CaseStudy {
  slug: string;
  /** Logo de marque complet affiche dans le hero (comme sur l'accueil). */
  brand?: Brand;
  client: string;
  status: string;
  /** Couleur du badge : vert en production, orange en beta, gris en pause, sans pastille (neutral). */
  statusTone?: "live" | "beta" | "paused" | "neutral";
  /** Badge de la liste /etudes-de-cas : projet personnel (par defaut) ou mission client. */
  kind?: "Projet personnel" | "Mission client";
  title: string;
  /** Mot du titre mis en italique bleu. */
  titleAccent?: string;
  lede: string;
  /** Carte de la liste des etudes de cas. */
  summary: string;
  /** Tuile de logo (image, ou monogramme `text` sans image). */
  logo?: { src?: string; text?: string; bg: string };
  facts: CaseFact[];
  metrics: CaseMetric[];
  /** Capture d'ecran affichee a droite du hero (la fiche passe sous le chapo). */
  visual?: { src: string; alt: string; width: number; height: number };
  /** Bloc visuel de l'accueil (section Produits IA) affiche a droite du hero, a la place d'une capture. */
  showcase?: "shootingpro";
  /** Conversation dans un telephone a droite du hero, a la place d'une capture. */
  chat?: CaseChat;
  /** Capture mobile affichee dans un cadre de telephone a droite du hero
      (la fiche passe alors sous le chapo, sur deux colonnes). */
  phone?: { src: string; alt: string; width: number; height: number };
  /** Titre de la section Contexte ; « Contexte » par defaut. */
  contextLabel?: string;
  context: string[];
  challenges: string[];
  approach: CaseApproachBlock[];
  /** Puces des resultats ; **texte** passe en gras (le chiffre qui compte). */
  results: string[];
  takeaway: string;
  stack: string[];
  links?: { label: string; href: string }[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "prospable",
    brand: "prospable",
    client: "Prospable",
    status: "En production",
    title:
      "Prospable : la prospection B2B en autopilote sur signaux d'intention",
    titleAccent: "autopilote",
    lede:
      "Un SaaS de prospection conçu et construit seul, de bout en bout : détection de signaux d'achat et d'ICP sur LinkedIn, enrichissement des prospects, cold emails et messages LinkedIn rédigés par IA à partir du signal, et toute l'infrastructure d'envoi (domaines, boîtes Google, chauffe continue).",
    summary:
      "Signaux d'achat détectés sur LinkedIn, prospects enrichis, cold emails rédigés par IA et infrastructure d'envoi intégrée. Jusqu'à 300 emails ciblés par jour.",
    logo: { src: "/prospable.png", bg: "#1F21D5" },
    facts: [
      { label: "Type", value: "Produit SaaS, édité en propre" },
      { label: "Rôle", value: "Fondateur · conception et développement de bout en bout" },
      { label: "Période", value: "Avril 2025 – en cours" },
      { label: "Pour qui est-ce", value: "Fondateurs, équipes B2B et indépendants" },
      { label: "Expertises", value: "Agents IA · Fullstack · Délivrabilité" },
    ],
    metrics: [
      { value: "30 à 300", label: "emails ciblés envoyés en autopilote et autant de signaux d'intention détectés chaque jour" },
      { value: "2 canaux", label: "cold email et messages LinkedIn, rédigés selon le signal" },
      { value: "4,5 €", label: "la boîte Google achetée directement depuis l'outil" }
    ],
    visual: {
      src: "/prospable-c.jpg",
      alt: "Tableau de bord Prospable : prospects, envois, messages reçus et intentions détectées",
      width: 1873,
      height: 1151,
    },
    context: [
      "Pour un fondateur B2B, la prospection mange un temps énorme : trouver les bons comptes au bon moment, écrire un message qui ne sonne pas comme un template, envoyer sans griller ses domaines. Les outils existants découpent le problème en morceaux ; Prospable réunit toute la chaîne dans un seul produit, sans compétence technique requise.",
    ],
    challenges: [
      "Détecter le bon moment : des signaux d'achat, filtrés sur l'ICP.",
      "Personnaliser à l'échelle : un message par prospect, parti du signal détecté.",
      "Tenir la délivrabilité : jusqu'à 300 emails par jour sans finir en spam.",
      "Rester simple : tout en autopilote, dans un seul outil, sans technique.",
    ],
    approach: [
      {
        lead: "Des signaux, pas des listes.",
        body: "Offre d'emploi récente, nouveau décideur, levée de fonds ; l'ICP est filtré gratuitement avant tout scraping payant.",
      },
      {
        lead: "Un enrichissement automatique.",
        body: "Chaque email est vérifié avant la campagne, jamais stocké s'il est invalide ; FullEnrich et Pappers complètent les données.",
      },
      {
        lead: "Une rédaction par IA qui part du signal.",
        body: "Claude Sonnet 4.6, un prompt par type de signal ; le cache divise par dix le coût de lecture dès le deuxième prospect.",
      },
      {
        lead: "L'infrastructure d'envoi intégrée.",
        body: "Boîtes Google à 4,5 € achetées depuis l'outil, chauffe continue, rotation des envois, actions LinkedIn à heures aléatoires.",
      },
      {
        lead: "Un tableau de bord unique.",
        body: "Prospects, envois et réponses au même endroit ; une réponse n'est signalée positive que si l'IA est sûre d'elle.",
      },
      {
        lead: "Construit seul, de bout en bout.",
        body: "Modèle, back, front, paiement et monitoring, conçus et mis en production par une seule personne.",
      },
    ],
    results: [
      "Un produit **en production** sur prospable.com.",
      "**30 à 300 emails ciblés par jour**, en autopilote.",
      "Coût de lecture du prompt **divisé par dix** grâce au cache.",
      "**Aucun email invalide stocké** : chaque adresse est vérifiée.",
      "**Toute la chaîne dans un seul outil**, du signal au suivi.",
    ],
    takeaway:
      "Le volume ne fait pas la réponse. Le volume est important. Mais c'est le bon signal, au bon moment, dans les 48 heures après son apparition, qui génère une conversation utile.",
    stack: [
      "Claude Sonnet 4.6 · Haiku 4.5",
      "Python · Django · Celery",
      "PostgreSQL · Redis",
      "React · Vite",
      "Apify · Unipile",
      "Instantly · Mailpool",
      "FullEnrich · Pappers",
      "Stripe",
      "Vercel · Railway",
      "LangSmith · Sentry",
    ],
    links: [{ label: "prospable.com", href: "https://prospable.com" }],
  },
  {
    slug: "agentic-search",
    brand: "agentic-search",
    client: "Agentic Search",
    status: "En bêta",
    statusTone: "beta",
    title:
      "Agentic Search : un agent qui navigue dans vos documents et cite la page exacte",
    titleAccent: "navigue",
    lede:
      "Un moteur de RAG agentique, actuellement en bêta ouverte. Plutôt que de servir au modèle des extraits découpés à l'avance, j'ai développé des outils de navigation que l'agent utilise lui-même : relancer la recherche, ouvrir un document, lire la page entière, regarder le contexte autour.",
    summary:
      "RAG agentique en bêta : l'agent navigue dans vos documents et cite la page exacte. 88,1 % de bonnes réponses sur FinanceBench, contre 46 % pour un RAG classique.",
    logo: { src: "/logos/agentic-search.png", bg: "#ED3108" },
    facts: [
      { label: "Type", value: "Produit SaaS, édité en propre" },
      { label: "Statut", value: "Bêta ouverte · essai gratuit" },
      { label: "Rôle", value: "Fondateur · conception et développement de bout en bout" },
      { label: "Période", value: "Septembre 2026 – en cours" },
      { label: "Pour qui est-ce", value: "Les équipes qui cherchent des réponses fiables dans leurs documents" },
      { label: "Expertises", value: "RAG agentique · Évaluation · MCP" },
    ],
    metrics: [
      { value: "88,1 %", label: "de bonnes réponses sur le benchmark FinanceBench" },
      { value: "46 %", label: "pour un RAG naïf sur les mêmes questions" },
      { value: "3 agents", label: "recherche dans les documents, vérification de la pertinence des passages, vérification de chaque affirmation citée" },
      { value: "4 outils", label: "recherche exacte d'un terme, lecture de la page entière, plan du document, accès direct à une section" },
    ],
    visual: {
      src: "/agentic-search.jpg",
      alt: "Chat Agentic Search avec une réponse sourcée à la page près",
      width: 2039,
      height: 1238,
    },
    context: [
      "Les équipes perdent un temps considérable à chercher dans leurs documents. Les assistants IA promettent de le faire à leur place, mais sur des documents longs et denses, leurs réponses restent souvent approximatives et invérifiables. Agentic Search est né de ce constat ; il est aujourd'hui en bêta ouverte.",
    ],
    challenges: [
      "Documents longs : la réponse tient souvent à un tableau ou à la page d'à côté.",
      "Réponses vérifiables : chaque affirmation renvoie à la page exacte de la source.",
      "84 rapports indexés ensemble, sans confondre entreprises ni exercices.",
      "Prouver le gain sur un benchmark public, pas sur une démo choisie.",
    ],
    approach: [
      {
        lead: "Un agent qui cherche, pas un pipeline qui découpe.",
        body: "Il relance une recherche, ouvre un document, lit la page entière : un analyste qui feuillette.",
      },
      {
        lead: "Des réponses sourcées à la page près.",
        body: "Chaque affirmation cite sa page, vérifiable en un clic : décisif en finance, juridique ou conformité.",
      },
      {
        lead: "Toutes vos sources au même endroit.",
        body: "OCR Mistral, recherche hybride Qdrant, rerank Cohere, et une vingtaine de connecteurs : Drive, Notion, Slack…",
      },
      {
        lead: "Évalué sur un benchmark public.",
        body: "FinanceBench : 135 questions d'analystes sur 12 000 pages, 88,1 % de bonnes réponses contre 46 % pour un RAG naïf.",
      },
      {
        lead: "Branché là où vous travaillez.",
        body: "En chat, en serveur MCP depuis Claude ou Cursor, ou dans vos applications via l'API REST.",
      },
      {
        lead: "Une bêta assumée.",
        body: "Ouverte pour confronter l'approche à de vrais documents avant la v1 ; prochaine étape : OAuth sur le serveur MCP.",
      },
    ],
    results: [
      "**88,1 % de bonnes réponses**, contre 46 % pour un RAG naïf.",
      "Des réponses **sourcées à la page exacte**, vérifiables en un clic.",
      "**Bêta ouverte**, en chat, en **serveur MCP** et en **API REST**.",
      "**~0,07 $ par question** sur le benchmark.",
    ],
    takeaway:
      "Dans un RAG, toutes les parties du pipeline sont importantes : modèle, reranker. Mais donner des outils à l'agent pour naviguer dans les documents permet la meilleure pertinence de réponses, au prix d'un peu plus de tokens consommés. Un dilemme intéressant parfois.",
    stack: [
      "Claude Sonnet 4.6 · Haiku 4.5",
      "LangGraph",
      "Cohere Embed v4 · Rerank 4 Pro",
      "Mistral OCR",
      "Qdrant (recherche hybride)",
      "Python · Django · PostgreSQL",
      "React · Vite · Tailwind",
      "MCP · API REST",
      "Stripe",
      "Railway · Vercel",
      "LangSmith · Sentry",
    ],
    links: [{ label: "Essayer la bêta", href: "https://agentic-search.cc" }],
  },
  {
    slug: "cvc-assistant",
    kind: "Mission client",
    client: "CVC Assistant",
    status: "Mission client",
    statusTone: "neutral",
    title: "CVC Assistant : un agent de dépannage qui lit les notices constructeur et cite la page",
    titleAccent: "dépannage",
    lede:
      "La reprise d'un assistant de dépannage pour les techniciens d'une entreprise de chauffage. J'ai refait sa chaîne de recherche et son agent : il retrouve la bonne page parmi 5 000 documents constructeur, suit le logigramme du fabricant et cite chaque source à la page près.",
    summary:
      "Reprise d'un agent de dépannage pour techniciens CVC : pipeline RAG refait, création agent diagnostic en cinq phases, six outils de recherche.",
    logo: { src: "/logos/cvc-assistant.svg", bg: "#3795af" },
    facts: [
      { label: "Type", value: "Mission client · reprise d'un projet livré" },
      { label: "Rôle", value: "Agentic AI Engineer / Fullstack" },
      { label: "Période", value: "2026 – en cours" },
      { label: "Pour qui est-ce", value: "Les techniciens de terrain qui dépannent des pompes à chaleur" },
      { label: "Expertises", value: "RAG · Agents IA · Évaluation · Fullstack" },
    ],
    phone: {
      src: "/cvc/IMG_7990.jpg",
      alt: "CVC Assistant sur mobile : la source citée s'ouvre sur la page 660 du manuel de maintenance Hitachi Yutaki, étape surlignée",
      width: 750,
      height: 1624,
    },
    metrics: [
      { value: "94,5 %", label: "de réponses justes avec la page citée, contre 83 % à la reprise" },
      { value: "Top 15 → Top 6", label: "93% des passages pertinents passés dans les 6 premiers extraits servis à l'agent" },
      { value: "5 000", label: "documents constructeur indexés, natifs ou scannés" },
      { value: "11 s", label: "de latence moyenne par réponse, ~0,05 € par message" },
    ],
    contextLabel: "État des lieux de mon client",
    context: [
      "Un technicien qui dépanne une pompe à chaleur a rarement la bonne notice sous la main. L'entreprise voulait un assistant qui retrouve la bonne page et conduit le diagnostic, sources à l'appui. À la reprise, le code d'un premier prestataire n'avait qu'un outil de recherche, testé sur une seule notice : assez pour une démo, pas pour le terrain.",
    ],
    challenges: [
      "Reprendre un code livré sans casser la production : mesurer avant de toucher.",
      "Exploiter des notices hétérogènes : PDF natifs ou scannés, tableaux, schémas.",
      "Ne jamais inventer : une valeur fausse coûte cher, chaque réponse cite sa page.",
      "Suivre le logigramme du fabricant, branche par branche, plutôt qu'improviser.",
      "Tenir la précision en passant de 17 notices à 5 000 documents.",
      "Garder les coûts très bas : moins de 0,1 € par réponse, même en dépannage.",
    ],
    approach: [
      {
        lead: "Mesurer avant de toucher.",
        body: "Un banc de 100 cas vérifiés ; un manqué se corrige dans la recherche, jamais dans le prompt.",
      },
      {
        lead: "Des extraits structurés en métadonnées.",
        image: {
          src: "/cvc/IMG_7988.jpg",
          caption: "Scan de plaques signalétiques",
          alt: "Lecture de la plaque signalétique par photo : marque Panasonic et modèle WH-ADC0309J3E5 reconnus, à vérifier avant de continuer",
          side: "left",
        },
        body: "Marque, gamme, machine, page : la recherche part de la machine puis s'élargit.",
      },
      {
        lead: "Une recherche hybride, BM25 et vecteurs.",
        body: "BM25 pour les codes d'erreur et les références, vecteurs pour le sens, d'une langue à l'autre.",
      },
      {
        lead: "Un reranker Cohere en bout de chaîne.",
        body: "15 candidats reclassés, 6 servis à l'agent : 2 300 tokens de moins par recherche.",
      },
      {
        lead: "Six outils, chacun son déclencheur.",
        body: "Un outil par source au lieu d'un seul : un DTU ne répond plus à la place du constructeur.",
      },
      {
        lead: "Un diagnostic en cinq phases.",
        body: "Symptômes, hypothèse, test, vérification, consignation ; une hypothèse sans page citée est refusée.",
      },
      {
        lead: "5 000 documents ingérés.",
        image: {
          src: "/cvc/IMG_7989.jpg",
          caption: "5 000 documents, notices et autres, indexés dans le RAG",
          alt: "L'écran Documents de l'application mobile : 5 078 documents indexés, notices et abaques",
          side: "right",
        },
        body: "Notices, catalogues, DTU, abaques ; pages scannées lues par un modèle de vision.",
      },
      {
        lead: "Une architecture libre de ses fournisseurs.",
        body: "Modèle, reranker et stockage derrière des ports ; chaque entreprise cloisonnée dans PostgreSQL.",
      },
      {
        lead: "Le terrain aussi.",
        body: "Une application mobile : plaque signalétique lue par photo, interventions, compte rendu en PDF.",
      },
    ],
    results: [
      "Pages attendues dans les 6 extraits : **de 75 % à 93 %**.",
      "Réponses justes avec page citée : **de 83 % à 94,5 %**.",
      "Bon groupe de documents choisi : **de 34 % à 94 %**.",
      "**~2 300 tokens de moins** par recherche grâce au reranker.",
      "**88 % des diagnostics complets** réussis du premier coup.",
      "**11 s de latence**, **~0,05 € par message**, sur 5 000 documents.",
      "**En production**, remis avec son code et sa documentation.",
    ],
    takeaway:
      "Sur un outil de terrain, la confiance se gagne à la page citée : un technicien suit l'agent parce qu'il peut vérifier chaque réponse dans la notice. Ici, le RAG extrêmement bien découpé en métadonnées et vecteurs permet d'atteindre une précision de 94 %, même parmi des milliers de documents.",
    stack: [
      "Claude Sonnet/Haiku · OpenAI (vision, embeddings)",
      "Reranker Cohere v5 fast",
      "NestJS · TypeScript · Bun",
      "PostgreSQL 16 · pgvector · RLS",
      "Valkey · BullMQ",
      "React 19 · Vite",
      "PWA",
      "Google Cloud Storage",
      "Poppler · Tesseract",
      "LangSmith",
      "Docker · Coolify · GitHub Actions",
    ],
  },
  {
    slug: "shootingpro",
    brand: "shootingpro",
    client: "Shootingpro",
    status: "En production",
    title: "Shootingpro : des portraits professionnels générés à partir de quelques selfies",
    titleAccent: "selfies",
    lede:
      "Mon premier produit IA, construit seul de bout en bout en 2025. Quelques selfies en entrée, une série de portraits professionnels en sortie, pour LinkedIn, un CV ou la presse. Derrière : un modèle Flux 1 fine-tuné en LoRA pour chaque client, et un pipeline d'inférence GPU.",
    summary:
      "Portraits professionnels générés à partir de quelques selfies : un modèle Flux 1 fine-tuné en LoRA par client, sur un pipeline d'inférence GPU. Mon premier produit IA.",
    logo: { src: "/shootingpro.png", bg: "var(--c-ink)" },
    facts: [
      { label: "Type", value: "Produit SaaS, édité en propre" },
      { label: "Rôle", value: "Fondateur · conception et développement de bout en bout" },
      { label: "Période", value: "2025" },
      { label: "Pour qui est-ce", value: "Les personnes à la recherche d'un shooting professionnel" },
      { label: "Expertises", value: "Fine-tuning LoRA · Génération d'images · Inférence GPU" },
    ],
    metrics: [
      { value: "Flux 1", label: "modèle de génération d'images fine-tuné en LoRA" },
      { value: "1 modèle", label: "entraîné par client, à partir de ses propres selfies" },
      { value: "2025", label: "mon premier produit IA mis en production" }
    ],
    showcase: "shootingpro",
    context: [
      "Un portrait professionnel compte pour LinkedIn, un CV ou la presse, mais un vrai shooting coûte cher et prend du temps. Shootingpro le remplace par quelques selfies : un modèle apprend le visage du client, puis génère une série de portraits professionnels.",
    ],
    challenges: [
      "Garder la ressemblance : un portrait qui ne ressemble pas est inutilisable.",
      "Partir de selfies amateurs pour un rendu de studio.",
      "Entraîner un modèle par client sans que le coût GPU ne mange la marge.",
      "Livrer 20 portraits en dix minutes, sans garder les photos du client.",
    ],
    approach: [
      {
        lead: "Un modèle par client, fine-tuné en LoRA.",
        body: "Une LoRA sur Flux 1 entraînée en 3 minutes sur 7 à 12 selfies, supprimés dès la fin.",
      },
      {
        lead: "Un pipeline d'inférence GPU.",
        body: "20 portraits générés en tâches Celery sur Replicate, avec LoRA de style, retouche Flux Kontext et upscale Topaz.",
      },
      {
        lead: "Construit seul, de bout en bout.",
        body: "Modèle, back, front, paiement et monitoring, conçus et mis en production par une seule personne.",
      },
    ],
    results: [
      "Produit **en production** sur shootingpro.co.",
      "**20 portraits pour 19 €**, contre 300 à 400 € chez un photographe.",
      "Un shooting **prêt en 8 à 10 minutes**, entraînement compris.",
      "**7 à 12 selfies suffisent**, supprimés après l'entraînement.",
    ],
    takeaway:
      "Sur un produit d'images, le modèle ne suffit pas : la ressemblance et le rendu studio se jouent dans les réglages, les LoRA de style et la retouche autour.",
    stack: [
      "Flux 1 · LoRA",
      "Replicate (entraînement et inférence GPU)",
      "Flux Kontext · Topaz Upscale",
      "Django · Celery · Redis",
      "React · TypeScript · Vite",
      "Supabase · OpenCV",
      "LangSmith",
      "Stripe",
    ],
    links: [{ label: "shootingpro.co", href: "https://shootingpro.co" }],
  },
  {
    slug: "closechat",
    brand: "closechat",
    client: "Closechat",
    status: "En pause",
    statusTone: "paused",
    title:
      "Closechat : un agent WhatsApp qui qualifie vos leads et propose le rendez-vous au bon moment",
    titleAccent: "bon moment",
    lede:
      "Un agent commercial sur WhatsApp, construit seul de bout en bout. Il relance les leads dormants, comprend ce qu'ils répondent, encaisse les objections et ne pose le rendez-vous dans l'agenda que lorsque l'intérêt est réellement établi. Il ne vend pas le produit : il vend le rendez-vous.",
    summary:
      "Agent LangGraph qui qualifie les leads dormants sur WhatsApp et pose le rendez-vous quand l'intérêt est établi. Évalué en continu : 4 juges sur chaque message, 14 scénarios simulés avant chaque mise en prod.",
    logo: { text: "Cc", bg: "var(--c-ink)" },
    facts: [
      { label: "Type", value: "Produit SaaS, édité en propre" },
      { label: "Statut", value: "En pause" },
      { label: "Rôle", value: "Fondateur · conception et développement de bout en bout" },
      { label: "Période", value: "Mars 2026 – octobre 2026" },
      { label: "Pour qui est-ce", value: "Les entrepreneurs ayant une audience" },
      { label: "Expertises", value: "Agents IA · LangGraph · Évaluation" },
    ],
    metrics: [
      { value: "4 agents", label: "routeur, stratégie, rédaction et relecture, orchestrés par LangGraph" },
      { value: "5 phases", label: "du premier contact au rendez-vous obtenu, pilotées par un score de qualification" },
      { value: "84", label: "messages étiquetés pour tester le routeur avant chaque mise en prod" },
      { value: "14", label: "scénarios de conversation joués par un faux prospect simulé" },
    ],
    // Conversation du jeu d'evaluation du depot closechat (router_cases.jsonl, cas « demo »),
    // derniere reponse telle que l'exemple du prompt de l'agent pour « quand ? ».
    chat: {
      contact: "Marc",
      alt: "Conversation WhatsApp : l'agent Closechat relance Marc, fait ressortir son problème de relances et lui envoie le lien de rendez-vous quand il demande un call",
      messages: [
        { from: "agent", text: "Salut Marc, ici Julien de CloseChat, tu gères comment tes leads entrants aujourd'hui ?", time: "10:02" },
        { from: "prospect", text: "un peu à l'arrache", time: "10:14" },
        { from: "agent", text: "Je vois, et c'est quoi le plus pénible pour toi dans tout ça ?", time: "10:14" },
        { from: "prospect", text: "les relances, j'oublie la moitié des gens", time: "10:16" },
        { from: "agent", text: "Ok, ça te dirait qu'on regarde ensemble en 15 min comment automatiser ça ?", time: "10:16" },
        { from: "prospect", text: "on peut caler un call cette semaine ?", time: "10:21" },
        { from: "agent", text: "Quand tu veux, choisis ton créneau ici : cal.com/closechat/demo", time: "10:21" },
      ],
    },
    context: [
      "Un entrepreneur génère des leads par ses formulaires, publicités ou webinaires, mais beaucoup laissent un numéro puis disparaissent. Closechat les reprend sur WhatsApp : l'agent mène la conversation, qualifie le besoin et ne propose le rendez-vous qu'au bon moment. Construit et mis en production, le produit est aujourd'hui en pause.",
    ],
    challenges: [
      "Converser comme un humain sur WhatsApp, sans forcer la main.",
      "Proposer le rendez-vous au bon moment, une fois le besoin qualifié.",
      "Respecter WhatsApp : premier message sur modèle approuvé par Meta.",
      "Ne jamais inventer : rien que du vrai sur le produit du client.",
      "Faire évoluer l'agent en mesurant chaque version avant la production.",
    ],
    approach: [
      {
        lead: "Un graphe d'agents, pas un prompt unique.",
        body: "Un routeur lit l'intention, un agent rédige un brief, le commercial répond, un relecteur valide.",
      },
      {
        lead: "Une qualification par phases.",
        body: "Un score sur les signaux BANT fait avancer le prospect en cinq phases, jusqu'au rendez-vous.",
      },
      {
        lead: "Le rendez-vous posé directement dans l'agenda.",
        body: "Créneau réservé sur Cal.com ou Calendly, lead synchronisé dans HubSpot ou Pipedrive.",
      },
      {
        lead: "Chaque client branche son propre WhatsApp.",
        body: "Son compte Business connecté en quelques clics via l'API WhatsApp Cloud de Meta.",
      },
      {
        lead: "Un agent développé par l'évaluation.",
        body: "Quatre juges LLM sur chaque message, et 14 scénarios rejoués avant chaque mise en production.",
      },
      {
        lead: "Des tests qui bloquent la mise en production.",
        body: "Un test qui casse, et rien n'est déployé.",
      },
    ],
    results: [
      "Un agent **en production** sur WhatsApp, agenda et CRM branchés.",
      "**Quatre juges sur chaque message**, pour **~0,025 $**.",
      "Une évaluation **rejouable avant chaque changement**, **~1,30 $**.",
      "Un produit aujourd'hui en pause.",
    ],
    takeaway:
      "Le harness d'un agent, c'est là qu'est la valeur dans le développement d'un système IA. Ici ce sont 5 agents utilisés pour maîtriser une conversation badine mais commerciale.",
    stack: [
      "Claude Sonnet 4.6 · Haiku 4.5",
      "LangGraph",
      "Python · Django · Celery · Redis",
      "Supabase (PostgreSQL)",
      "React · Vite",
      "API WhatsApp Cloud (Meta)",
      "Cal.com · Calendly",
      "HubSpot · Pipedrive",
      "Stripe",
      "Langfuse",
      "Railway",
    ],
    links: [{ label: "closechat.co", href: "https://closechat.co" }],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

/** Autres projets proposes en bas de page tant qu'il n'y a pas d'autres
    etudes de cas : ils renvoient vers les blocs produits de l'accueil. */
export const otherProjects: { name: string; desc: string; href: string }[] = [];
