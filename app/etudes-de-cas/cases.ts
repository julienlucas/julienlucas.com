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
}

import type { Brand } from "@/app/components/brand-logo";

export interface CaseStudy {
  slug: string;
  /** Logo de marque complet affiche dans le hero (comme sur l'accueil). */
  brand?: Brand;
  client: string;
  status: string;
  /** Couleur du badge : vert en production, orange en beta, gris en pause. */
  statusTone?: "live" | "beta" | "paused";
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
  visual?: { src: string; alt: string; width: number; height: number };
  context: string[];
  challenges: string[];
  approach: CaseApproachBlock[];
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
      "Prospable : la prospection B2B en autopilote sur signaux d'achat",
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
      { value: "300 / jour", label: "emails ciblés envoyés en autopilote" },
      { value: "2 canaux", label: "cold email et messages LinkedIn, rédigés selon le signal" },
      { value: "4,5 €", label: "la boîte Google achetée directement depuis l'outil" },
      { value: "1 personne", label: "produit, back, front, paiement et monitoring construits seul" },
    ],
    visual: {
      src: "/prospable-c.jpg",
      alt: "Tableau de bord Prospable : prospects, envois, messages reçus et intentions détectées",
      width: 1873,
      height: 1151,
    },
    context: [
      "Pour un fondateur ou une petite équipe B2B, la prospection mange un temps énorme : trouver les bons comptes, au bon moment, écrire un message qui ne sonne pas comme un template, puis gérer l'envoi sans griller ses domaines.",
      "Les outils existants découpent le problème en morceaux : une base de données d'un côté, un outil d'enrichissement de l'autre, un séquenceur, un service de chauffe des boîtes. Prospable réunit toute la chaîne dans un seul produit, pensé pour être utilisé sans compétence technique.",
    ],
    challenges: [
      "Détecter le bon moment : repérer les signaux d'achat (offres d'emploi, nouveaux recrutements, décideur récemment en poste) et ne garder que les comptes qui correspondent à l'ICP.",
      "Personnaliser à l'échelle : un message par prospect, qui part du signal détecté, sans retomber dans le template générique.",
      "Tenir la délivrabilité : envoyer jusqu'à 300 emails par jour sans finir en spam, ce qui impose domaines dédiés, boîtes multiples et chauffe continue.",
      "Rester simple : tout le pipeline doit tourner en autopilote, dans un seul outil, pour un utilisateur non technique.",
    ],
    approach: [
      {
        lead: "Des signaux, pas des listes.",
        body: "Le point de départ n'est pas un fichier de contacts mais un événement : une offre d'emploi publiée, un recrutement, un décideur qui vient de prendre son poste. Ces signaux sont collectés en continu (offres d'emploi LinkedIn des dernières 24 heures, décideurs en poste depuis moins de 120 jours, levées de fonds, engagement sur les posts d'influenceurs ou sur vos propres posts) puis passés dans un entonnoir du moins cher au plus cher : l'ICP est qualifié avant tout scraping payant, avec des filtres gratuits sur le pays, l'effectif, le secteur, et l'exclusion des cabinets et job boards.",
      },
      {
        lead: "Un enrichissement automatique.",
        body: "Chaque prospect retenu est enrichi avant d'entrer en campagne, pour que le message s'appuie sur un contexte réel. Chaque email est vérifié : s'il n'est pas jugé valide, il n'est jamais stocké. Les prospects sans email exploitable passent par FullEnrich, qui ne renvoie que des adresses délivrables ou à forte probabilité, et Pappers complète les données des entreprises françaises.",
      },
      {
        lead: "Une rédaction par IA qui part du signal.",
        body: "Le cold email, les relances et le message LinkedIn sont rédigés par Claude Sonnet 4.6, avec un prompt dédié à chaque type de signal (offre d'emploi, levée de fonds, nouveau poste, engagement). Les tâches de tri plus simples tournent sur Claude Haiku 4.5. Le prompt est découpé pour le cache : la partie commune à la campagne est mise en cache, seules les données du prospect changent, ce qui divise par dix le coût de lecture dès le deuxième prospect.",
      },
      {
        lead: "L'infrastructure d'envoi intégrée.",
        body: "Achat de domaines et de boîtes Google à 4,5 € directement depuis l'outil, chauffe des boîtes en continu, rotation des envois : la délivrabilité fait partie du produit, pas d'un service tiers à brancher. Sur LinkedIn, les actions sont cadencées à des instants tirés au sort, jamais à heure fixe, pour ne pas ressembler à un robot.",
      },
      {
        lead: "Un tableau de bord unique.",
        body: "Prospects, envois, messages reçus et intentions détectées se suivent au même endroit. Les réponses entrantes sont classées par l'IA (positive, négative, hors sujet) derrière une garde déterministe et deux seuils de confiance : l'alerte « réponse positive » ne part que si le modèle est sûr de lui.",
      },
      {
        lead: "Construit seul, de bout en bout.",
        body: "Modèle, back-end, front-end, paiement et monitoring : toute la chaîne a été conçue, développée et mise en production par une seule personne.",
      },
    ],
    results: [
      "Produit en production, ouvert aux clients sur prospable.com.",
      "Jusqu'à 300 emails ciblés envoyés par jour en autopilote, en cold email et sur LinkedIn.",
      "Toute la chaîne de prospection dans un seul outil : signaux, enrichissement, rédaction, envoi et suivi.",
    ],
    takeaway:
      "Le volume ne fait pas la réponse. C'est le bon signal, au bon moment, qui la fait. L'IA sert à écrire le message, le signal lui donne une raison d'exister.",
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
      "Un moteur de RAG agentique, actuellement en bêta ouverte. Plutôt que de servir au modèle des extraits découpés à l'avance, j'ai développé des outils de navigation que l'agent utilise lui-même : relancer la recherche, ouvrir un document, lire la page entière, regarder le contexte autour. Accessible en serveur MCP et en API REST.",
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
      { value: "46 %", label: "pour un RAG classique sur les mêmes questions" },
      { value: "12 000 pages", label: "84 rapports SEC indexés ensemble" },
      { value: "135", label: "questions d'analystes financiers pour l'évaluation" },
    ],
    visual: {
      src: "/agentic-search.png",
      alt: "Chat Agentic Search avec une réponse sourcée à la page près",
      width: 2039,
      height: 1238,
    },
    context: [
      "Les équipes passent un temps considérable à chercher des réponses dans leurs documents : PDF, rapports, contrats, mais aussi Drive, Notion ou Slack. Les assistants IA promettent de le faire à leur place, mais sur des documents longs et denses, leurs réponses restent trop souvent approximatives, et invérifiables.",
      "Agentic Search est né de ce constat. Le produit est aujourd'hui en bêta ouverte : il est utilisable et gratuit à l'essai, et il évolue encore à partir des retours des premiers utilisateurs.",
    ],
    challenges: [
      "Les documents longs cassent le RAG classique : la bonne réponse tient souvent à un tableau, une note de bas de page ou la page d'à côté, que le découpage en extraits fait disparaître.",
      "Une réponse n'est utile que si on peut la vérifier : chaque affirmation doit renvoyer à la page exacte du document source.",
      "Chercher dans beaucoup de documents à la fois : 84 rapports indexés ensemble, sans confondre les entreprises ni les exercices.",
      "Mesurer plutôt qu'affirmer : prouver le gain face à un RAG classique sur un benchmark public, pas sur une démo choisie.",
    ],
    approach: [
      {
        lead: "Un agent qui cherche, pas un pipeline qui découpe.",
        body: "Un RAG classique sert au modèle des extraits découpés à l'avance et espère que la réponse s'y trouve. Ici, l'agent dispose d'outils de navigation qu'il utilise lui-même : relancer une recherche, ouvrir un document, lire la page entière, regarder le contexte autour. Il travaille comme un analyste qui feuillette, pas comme un moteur qui pioche.",
      },
      {
        lead: "Des réponses sourcées à la page près.",
        body: "Chaque réponse cite la page exacte d'où elle vient. L'utilisateur peut vérifier en un clic, ce qui change tout pour des usages où l'erreur coûte cher : finance, juridique, conformité.",
      },
      {
        lead: "Toutes vos sources au même endroit.",
        body: "Les documents passent par l'OCR (Mistral OCR), puis sont indexés dans Qdrant avec les embeddings Cohere Embed v4, en recherche hybride ; Cohere Rerank 4 Pro trie les passages retrouvés. Une vingtaine de connecteurs alimentent l'index : Google Drive, Notion, SharePoint et OneDrive, Confluence, Dropbox, GitHub, Slack, Gmail, Outlook…",
      },
      {
        lead: "Évalué sur un benchmark public.",
        body: "Le système est mesuré sur FinanceBench : 84 rapports SEC, soit 12 000 pages indexées ensemble, et 135 questions posées par des analystes. Résultat : 88,1 % de bonnes réponses, contre 46 % pour un RAG classique sur les mêmes questions. Les réponses de Claude Sonnet 4.6 sont notées par un juge LLM selon le protocole FinanceBench (exactitude, refus, hallucinations, plus fidélité aux sources et pertinence), et la recherche est mesurée à la page près grâce aux pages annotées. En production, les juges sont recalibrés contre les votes 👍 / 👎 des utilisateurs.",
      },
      {
        lead: "Branché là où vous travaillez.",
        body: "Agentic Search s'utilise depuis son interface de chat, depuis un client compatible MCP grâce à son serveur MCP, ou depuis vos propres applications via l'API REST.",
      },
      {
        lead: "Une bêta assumée.",
        body: "Le produit est ouvert en bêta pour confronter l'approche à de vrais documents et de vrais usages avant la version 1. Prochaine étape : l'authentification OAuth du serveur MCP, pour se brancher directement aux connecteurs de Claude.ai.",
      },
    ],
    results: [
      "88,1 % de bonnes réponses sur FinanceBench, contre 46 % pour un RAG classique sur les mêmes questions.",
      "Des réponses sourcées à la page exacte, vérifiables en un clic.",
      "Bêta ouverte et gratuite à l'essai sur agentic-search.cc, accessible en chat, en serveur MCP et en API REST.",
      "Un coût mesuré d'environ 0,07 $ par question sur le benchmark, pour près de 18 000 tokens lus.",
    ],
    takeaway:
      "Sur des documents longs, la qualité dépend moins du modèle que de ce qu'on le laisse faire : chercher, ouvrir, lire, vérifier. Un agent qui navigue bat un pipeline qui découpe.",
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
    status: "En production",
    title: "CVC Assistant : un agent de dépannage qui lit les notices constructeur et cite la page",
    titleAccent: "dépannage",
    lede:
      "Une mission pour une entreprise de chauffage : un assistant de dépannage pour ses techniciens de terrain, spécialisé sur les pompes à chaleur. Le technicien décrit la panne, l'agent cherche dans les notices constructeur et la fiche de la machine, suit au besoin le logigramme de diagnostic du fabricant, et cite chaque source au document et à la page près.",
    summary:
      "Agent de dépannage pour techniciens CVC : notices constructeur indexées, logigrammes de diagnostic suivis pas à pas, chaque réponse sourcée à la page. 94,5 % de réponses justes sur 91 cas, ~0,03 € par message.",
    logo: { text: "CVC", bg: "var(--c-accent)" },
    facts: [
      { label: "Type", value: "Mission client · entreprise de chauffage" },
      { label: "Rôle", value: "AI Engineer · conception et développement de bout en bout" },
      { label: "Période", value: "Août 2026 – en cours" },
      { label: "Pour qui est-ce", value: "Les techniciens de terrain qui dépannent des pompes à chaleur" },
      { label: "Expertises", value: "Agents IA · RAG · Évaluation · Fullstack" },
    ],
    metrics: [
      { value: "94,5 %", label: "de réponses justes sur 91 cas de dépannage, avec la page citée" },
      { value: "91 %", label: "des pages attendues retrouvées parmi les 6 extraits servis à l'agent" },
      { value: "2 406 pages", label: "66 notices constructeur indexées, natives ou scannées" },
      { value: "~0,03 €", label: "par message, pour une réponse en 10 secondes en médiane" },
    ],
    context: [
      "Un technicien qui dépanne une pompe à chaleur chez un client a rarement la bonne notice sous la main. Les codes d'erreur changent d'une marque à l'autre, les logigrammes de diagnostic sont enfouis dans des PDF de plusieurs centaines de pages, souvent scannés, parfois en anglais.",
      "L'entreprise voulait un assistant que ses techniciens interrogent comme un collègue expérimenté : il retrouve la bonne page de la bonne notice, conduit le diagnostic étape par étape et ne répond jamais sans source.",
    ],
    challenges: [
      "Exploiter des notices hétérogènes : PDF natifs ou scannés, tableaux de codes d'erreur, schémas, plusieurs langues.",
      "Ne jamais inventer : sur un dépannage, une valeur fausse (débit, référence de pièce, température) coûte cher. Chaque réponse doit citer sa page.",
      "Suivre la méthode de diagnostic du fabricant plutôt qu'improviser : un logigramme se déroule branche par branche, avec les retours du technicien.",
      "Préparer la suite : la pompe à chaleur est la première famille d'équipement, pas la seule (chaudières, climatisation…), et d'autres langues viendront.",
      "Isoler les données de chaque entreprise et garder la maîtrise des coûts de modèle.",
    ],
    approach: [
      {
        lead: "Une ingestion qui lit vraiment les notices.",
        body: "Les notices sont versées dans un back-office, puis découpées, transcrites (y compris les pages scannées, lues par un modèle de vision) et indexées pour une recherche à la fois sémantique et lexicale, dans PostgreSQL avec pgvector. Les machines citées dans chaque document sont détectées et rattachées, et un contrôle après ingestion signale ce qui doit être vérifié par un humain.",
      },
      {
        lead: "Un agent outillé, pas un prompt.",
        body: "L'agent cherche par groupe de documents (notices, DTU et abaques, livres de référence), consulte la fiche de la machine, et un reranker trie les extraits avant de les lui servir. La question est traduite et cherchée dans chaque langue du corpus : une notice en anglais répond aussi à un technicien francophone. Chaque réponse cite le document et la page.",
      },
      {
        lead: "Une méthode de diagnostic en cinq phases.",
        body: "Symptômes, hypothèses, test et réparation, vérification avec remise en service, consignation de l'intervention. L'agent pose une question à la fois, demande toujours le code d'erreur et la machine, et suit les logigrammes constructeur branche par branche. Les rappels de sécurité s'affichent sous chaque hypothèse.",
      },
      {
        lead: "Mesuré avant chaque mise en production.",
        body: "Un banc en trois paliers rejoue 100 cas écrits à partir de citations vérifiées dans les notices : la récupération seule, les réponses de l'agent, puis des conversations de diagnostic complètes. Chaque exécution est consignée avec son coût et sa latence, et aucun test automatique n'appelle un modèle payant sans le demander explicitement.",
      },
      {
        lead: "Une architecture libre de ses fournisseurs.",
        body: "Le domaine ne dépend que de ports : modèle, stockage objet, recherche. Changer de fournisseur de modèle ou de base ne réécrit pas la logique métier. La famille d'équipement est une donnée et non du code, les textes passent par un catalogue par langue, et chaque entreprise est cloisonnée par la sécurité au niveau des lignes de PostgreSQL.",
      },
      {
        lead: "Le terrain aussi.",
        body: "Une application mobile pour le technicien : lecture de la plaque signalétique par photo, fiches clients et interventions, compte rendu exporté en PDF à la fin du dépannage.",
      },
    ],
    results: [
      "Un assistant en production, remis au client avec son code, sa documentation et ses décisions d'architecture datées.",
      "94,5 % de réponses justes sur 91 cas (86/91), logigrammes, figures et scénarios à 100 %.",
      "Les échecs restants manquent un détail précis (une référence de pièce, une durée) : aucune réponse fausse ou inventée.",
      "88 % des conversations de diagnostic complètes réussies au premier passage, puis les trois échecs corrigés par deux garde-fous.",
    ],
    takeaway:
      "Sur un outil de terrain, la confiance se gagne à la page citée : un technicien suit l'agent parce qu'il peut vérifier chaque réponse dans la notice.",
    stack: [
      "Claude Sonnet · OpenAI (vision, embeddings)",
      "Reranker Cohere",
      "NestJS · TypeScript · Bun",
      "PostgreSQL 16 · pgvector · RLS",
      "Valkey · BullMQ",
      "React 19 · Vite · React Native",
      "Google Cloud Storage",
      "poppler · Tesseract",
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
      { label: "Période", value: "2025 – [À compléter : date de fin ou « en cours »]" },
      { label: "Pour qui est-ce", value: "Les personnes à la recherche d'un shooting professionnel" },
      { label: "Expertises", value: "Fine-tuning LoRA · Génération d'images · Inférence GPU" },
    ],
    metrics: [
      { value: "Flux 1", label: "modèle de génération d'images fine-tuné en LoRA" },
      { value: "1 modèle", label: "entraîné par client, à partir de ses propres selfies" },
      { value: "2025", label: "mon premier produit IA mis en production" },
      { value: "1 personne", label: "modèle, back, front, paiement et monitoring construits seul" },
    ],
    context: [
      "Un portrait professionnel compte pour un profil LinkedIn, un CV ou une page presse. Un vrai shooting photo coûte cher, demande de se déplacer et de bloquer du temps, et beaucoup de gens repoussent indéfiniment.",
      "Shootingpro remplace le shooting par quelques selfies pris au téléphone : le client envoie ses photos, un modèle apprend son visage, puis génère une série de portraits professionnels.",
    ],
    challenges: [
      "Garder la ressemblance : un portrait généré qui ne ressemble pas tout à fait au client est inutilisable.",
      "Partir de selfies amateur : lumière, angle et qualité variables en entrée, rendu de studio attendu en sortie.",
      "Entraîner un modèle par client sans que le coût GPU ne mange la marge.",
      "[À compléter : autre défi rencontré, par exemple les délais d'entraînement ou la modération des images]",
    ],
    approach: [
      {
        lead: "Un modèle par client, fine-tuné en LoRA.",
        body: "Plutôt que de demander à un modèle générique de reproduire un visage, chaque client a son propre modèle : une LoRA entraînée sur Flux 1 à partir de ses selfies. La LoRA n'ajuste qu'une petite partie des poids, ce qui garde l'entraînement court et peu coûteux. [À compléter : nombre de selfies demandés, durée et paramètres d'entraînement]",
      },
      {
        lead: "Un pipeline d'inférence GPU.",
        body: "Une fois la LoRA entraînée, les portraits sont générés sur un pipeline d'inférence GPU, avec des styles de prise de vue prédéfinis (LinkedIn, CV, presse). [À compléter : fournisseur GPU et organisation du pipeline]",
      },
      {
        lead: "Construit seul, de bout en bout.",
        body: "Modèle, back-end, front-end, paiement et monitoring : toute la chaîne a été conçue, développée et mise en production par une seule personne.",
      },
    ],
    results: [
      "Produit en production sur shootingpro.co.",
      "[À compléter : nombre de clients, de portraits générés ou autre résultat mesuré]",
    ],
    takeaway:
      "[À compléter : ce que ce premier produit IA t'a appris, par exemple sur la maîtrise des modèles d'images]",
    stack: [
      "Flux 1 · LoRA",
      "[À compléter : framework d'entraînement et d'inférence]",
      "[À compléter : fournisseur GPU]",
      "Stripe",
    ],
    links: [{ label: "shootingpro.co", href: "https://shootingpro.co" }],
  },
  {
    slug: "closechat",
    client: "Closechat",
    status: "En pause",
    statusTone: "paused",
    title:
      "Closechat : un agent WhatsApp qui qualifie vos leads et ne propose le rendez-vous qu'au bon moment",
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
    context: [
      "Un entrepreneur qui a une audience génère des leads par ses formulaires, ses publicités, ses webinaires ou LinkedIn. Beaucoup laissent un numéro puis ne donnent plus de nouvelles. Les rappeler un par un coûte un temps considérable, et un lead qu'on relance mal, ou trop tôt, est perdu.",
      "Closechat reprend ces leads là où ils répondent : sur WhatsApp. L'agent mène la conversation, qualifie le besoin et ne propose un rendez-vous que lorsque l'intérêt est établi. Le produit a été construit, mis en production, puis mis en pause.",
    ],
    challenges: [
      "Converser comme un humain sur WhatsApp, sans forcer la main : un prospect poussé trop tôt vers un rendez-vous décroche.",
      "Proposer le rendez-vous au bon moment seulement : qualifier le besoin, le décideur et le calendrier avant de le proposer.",
      "Respecter les règles de WhatsApp : un premier message passe obligatoirement par un modèle approuvé par Meta.",
      "Ne jamais inventer : l'agent ne doit dire que des choses vraies sur le produit du client.",
      "Pouvoir faire évoluer l'agent sans casser ce qui marche, en mesurant chaque version avant la mise en production.",
    ],
    approach: [
      {
        lead: "Un graphe d'agents, pas un prompt unique.",
        body: "La conversation passe par un pipeline LangGraph. Un routeur (Claude Haiku 4.5) lit le message, détecte l'intention, la température du prospect et les signaux de qualification. Un agent de raisonnement (Claude Sonnet 4.6) rédige un brief stratégique privé, que le prospect ne voit jamais. L'agent commercial écrit la réponse, puis un agent de relecture l'approuve ou la réécrit avant l'envoi.",
      },
      {
        lead: "Une qualification par phases.",
        body: "Un score de qualification fait avancer le prospect en cinq phases : premier contact, découverte, intérêt confirmé, rendez-vous proposé, rendez-vous obtenu. Il s'appuie sur les signaux BANT extraits par le modèle (besoin, autorité, calendrier) et sur des seuils à franchir avant toute proposition de rendez-vous.",
      },
      {
        lead: "Le rendez-vous posé directement dans l'agenda.",
        body: "Quand le prospect est prêt, l'agent réserve le créneau dans l'agenda du commercial (Cal.com ou Calendly) et synchronise le lead dans le CRM (HubSpot ou Pipedrive). Les relances partent automatiquement quand le prospect ne répond plus, et les messages reçus hors horaires sont rattrapés.",
      },
      {
        lead: "Chaque client branche son propre WhatsApp.",
        body: "Closechat s'appuie sur l'API WhatsApp Cloud de Meta : chaque client connecte son propre compte WhatsApp Business en quelques clics. Les premiers messages passent par des modèles approuvés par Meta, comme l'exigent les règles de WhatsApp.",
      },
      {
        lead: "Un agent développé par l'évaluation.",
        body: "En production, quatre juges LLM relisent chaque message de l'agent : le routeur a-t-il compris le prospect, la réponse est-elle polie sans forcer la main, pertinente, et vraie sur le produit ? Avant chaque mise en production, une batterie rejoue 84 messages étiquetés et 14 scénarios où un faux prospect (pressé, sceptique, en détresse) converse avec l'agent. Un juge d'une autre famille de modèles (Mistral Large 4) note les conversations pour ne pas favoriser les formulations de Claude. Toutes les traces vont dans Langfuse.",
      },
      {
        lead: "Des tests qui bloquent la mise en production.",
        body: "Le build exécute toute la suite de tests : si un test casse, rien n'est déployé.",
      },
    ],
    results: [
      "Un agent en production sur l'API WhatsApp Cloud de Meta, avec agenda et CRM branchés.",
      "Quatre juges sur chaque vrai message, pour environ 0,025 $ par message.",
      "Une batterie d'évaluation rejouable avant chaque changement, pour environ 1,30 $ (3,30 $ avec la mesure de convergence sur 42 conversations).",
      "Un produit aujourd'hui en pause.",
    ],
    takeaway:
      "Sur un agent qui parle à de vrais prospects, l'évaluation n'est pas un bonus : c'est elle qui permet de le faire évoluer sans casser ce qui marche.",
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
