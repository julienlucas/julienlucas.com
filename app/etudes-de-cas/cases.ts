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
        body: "On part d'un événement, pas d'un fichier : offre d'emploi des dernières 24 h, décideur en poste depuis moins de 120 jours, levée de fonds, engagement sur un post. L'ICP est filtré gratuitement (pays, effectif, secteur) avant tout scraping payant.",
      },
      {
        lead: "Un enrichissement automatique.",
        body: "Chaque prospect est enrichi avant d'entrer en campagne, et chaque email vérifié : un email invalide n'est jamais stocké. FullEnrich complète les adresses manquantes, Pappers les données des entreprises françaises.",
      },
      {
        lead: "Une rédaction par IA qui part du signal.",
        body: "Cold email, relances et message LinkedIn par Claude Sonnet 4.6, un prompt par type de signal ; le tri sur Haiku 4.5. Le prompt mis en cache divise par dix le coût de lecture dès le deuxième prospect.",
      },
      {
        lead: "L'infrastructure d'envoi intégrée.",
        body: "Domaines et boîtes Google à 4,5 € achetés depuis l'outil, chauffe continue, rotation des envois. Sur LinkedIn, des actions à heures tirées au sort pour ne pas ressembler à un robot.",
      },
      {
        lead: "Un tableau de bord unique.",
        body: "Prospects, envois, réponses et intentions au même endroit. Les réponses sont classées par l'IA derrière deux seuils de confiance : l'alerte « réponse positive » ne part que si le modèle est sûr.",
      },
      {
        lead: "Construit seul, de bout en bout.",
        body: "Modèle, back, front, paiement et monitoring conçus, développés et mis en production par une seule personne.",
      },
    ],
    results: [
      "Un produit **en production**, ouvert aux clients sur prospable.com.",
      "**Jusqu'à 300 emails ciblés par jour** en autopilote, en cold email et sur LinkedIn.",
      "Coût de lecture du prompt **divisé par dix** dès le deuxième prospect grâce au cache.",
      "**Aucun email invalide stocké** : chaque adresse est vérifiée avant la campagne.",
      "**Toute la chaîne dans un seul outil** : signaux, enrichissement, rédaction, envoi, suivi.",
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
      { value: "12 000 pages", label: "84 rapports SEC indexés ensemble" },
      { value: "135", label: "questions d'analystes financiers pour l'évaluation" },
    ],
    visual: {
      src: "/agentic-search.jpg",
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
        body: "Au lieu d'extraits découpés à l'avance, l'agent navigue lui-même : il relance une recherche, ouvre un document, lit la page entière et son contexte. Un analyste qui feuillette, pas un moteur qui pioche.",
      },
      {
        lead: "Des réponses sourcées à la page près.",
        body: "Chaque réponse cite sa page exacte, vérifiable en un clic : décisif là où l'erreur coûte cher, en finance, juridique ou conformité.",
      },
      {
        lead: "Toutes vos sources au même endroit.",
        body: "OCR Mistral, index Qdrant en recherche hybride avec Cohere Embed v4, passages triés par Cohere Rerank 4 Pro. Une vingtaine de connecteurs : Google Drive, Notion, SharePoint, Confluence, GitHub, Slack, Gmail…",
      },
      {
        lead: "Évalué sur un benchmark public.",
        body: "FinanceBench : 84 rapports SEC, 12 000 pages, 135 questions d'analystes. 88,1 % de bonnes réponses contre 46 % pour un RAG classique, notées par un juge LLM selon le protocole officiel et recalibrées en production sur les votes 👍 / 👎.",
      },
      {
        lead: "Branché là où vous travaillez.",
        body: "En chat, depuis tout client compatible MCP grâce au serveur MCP, ou dans vos applications via l'API REST.",
      },
      {
        lead: "Une bêta assumée.",
        body: "Ouverte pour confronter l'approche à de vrais documents avant la v1. Prochaine étape : OAuth sur le serveur MCP, pour se brancher aux connecteurs de Claude.ai.",
      },
    ],
    results: [
      "**88,1 % de bonnes réponses** sur FinanceBench, **contre 46 %** pour un RAG classique sur les mêmes questions.",
      "Des réponses **sourcées à la page exacte**, vérifiables en un clic.",
      "**Bêta ouverte** et gratuite à l'essai sur agentic-search.cc, en chat, en **serveur MCP** et en **API REST**.",
      "**~0,07 $ par question** sur le benchmark, pour près de 18 000 tokens lus.",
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
      "Reprise d'un agent de dépannage pour techniciens CVC : pipeline RAG refait (métadonnées, recherche hybride, reranker), six outils de recherche, diagnostic en cinq phases. De 83 % à 94,5 % de réponses justes, 5 000 documents indexés, ~0,05 € par message.",
    logo: { src: "/logos/cvc-assistant.svg", bg: "#3795af" },
    facts: [
      { label: "Type", value: "Mission client · reprise d'un projet livré" },
      { label: "Rôle", value: "AI Engineer · reprise du code, refonte du RAG et de l'agent" },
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
      { value: "75 → 93 %", label: "des pages attendues parmi les 6 extraits servis à l'agent" },
      { value: "5 000", label: "documents constructeur indexés, natifs ou scannés" },
      { value: "11 s", label: "de latence moyenne par réponse, ~0,05 € par message" },
    ],
    contextLabel: "État des lieux de mon client",
    context: [
      "Un technicien qui dépanne une pompe à chaleur a rarement la bonne notice sous la main : codes d'erreur propres à chaque marque, logigrammes enfouis dans des PDF de centaines de pages, souvent scannés, parfois en anglais.",
      "L'entreprise voulait un assistant qui retrouve la bonne page, conduit le diagnostic étape par étape et ne répond jamais sans source.",
      "À la reprise, mi-novembre 2026, le code livré par un premier prestataire n'avait qu'un outil de recherche, testé sur une seule notice. Sur tout le corpus : 75 % des pages retrouvées, 77 réponses justes sur 93. Assez pour une démo, pas pour le terrain.",
    ],
    challenges: [
      "Reprendre un code livré sans casser la production, et savoir d'abord où il en est : mesurer avant de toucher.",
      "Exploiter des notices hétérogènes : PDF natifs ou scannés, tableaux de codes d'erreur, schémas, plusieurs langues.",
      "Ne jamais inventer : sur un dépannage, une valeur fausse (débit, référence de pièce, température) coûte cher. Chaque réponse doit citer sa page.",
      "Suivre la méthode de diagnostic du fabricant plutôt qu'improviser : un logigramme se déroule branche par branche, avec les retours du technicien.",
      "Tenir la précision et les coûts quand le corpus passe de quelques dizaines de notices à des milliers de documents.",
    ],
    approach: [
      {
        lead: "Mesurer avant de toucher.",
        body: "Un banc de 100 cas tirés de citations vérifiées, sur quatre paliers : récupération, réponses, diagnostics complets, choix des outils. Coût et latence suivis dans LangSmith ; un manqué se corrige dans la recherche, jamais dans le prompt.",
      },
      {
        lead: "Des extraits structurés en métadonnées.",
        image: {
          src: "/cvc/IMG_7988.jpg",
          caption: "Scan de plaques signalétiques",
          alt: "Lecture de la plaque signalétique par photo : marque Panasonic et modèle WH-ADC0309J3E5 reconnus, à vérifier avant de continuer",
          side: "left",
        },
        body: "Document, section, page, langue, marque, gamme, machines : chaque extrait est étiqueté. La recherche part de la machine puis s'élargit à sa gamme et à sa marque. Titre et section entrent dans le vecteur, et une référence exacte remonte la page qui l'imprime.",
      },
      {
        lead: "Une recherche hybride, BM25 et vecteurs.",
        body: "BM25 pour les codes d'erreur et les références, vecteurs pour le sens de la question, d'une langue à l'autre.",
      },
      {
        lead: "Un reranker Cohere en bout de chaîne.",
        body: "Il reclasse 15 candidats et n'en sert que 6 à l'agent : la précision du top 15, au coût du top 6, avec 2 300 tokens de moins par recherche.",
      },
      {
        lead: "Six outils, chacun son déclencheur.",
        body: "L'outil unique de départ lisait tout le corpus : un DTU pouvait répondre à la place du constructeur. Six outils, un par source : l'agent classe la demande, le serveur filtre les documents.",
      },
      {
        lead: "Un diagnostic en cinq phases.",
        body: "Symptômes, première hypothèse sourcée, test et réparation, vérification, consignation. Le code tient la phase, et une hypothèse sans page citée est refusée.",
      },
      {
        lead: "5 000 documents ingérés.",
        image: {
          src: "/cvc/IMG_7989.jpg",
          caption: "5 000 documents, notices et autres, indexés dans le RAG",
          alt: "L'écran Documents de l'application mobile : 5 078 documents indexés, notices et abaques",
          side: "right",
        },
        body: "De 17 notices à 5 000 documents : notices, manuels de maintenance, catalogues, DTU, abaques. Texte natif extrait, pages scannées et schémas lus par un modèle de vision, contrôle humain en fin d'ingestion.",
      },
      {
        lead: "Une architecture libre de ses fournisseurs.",
        body: "Modèle, reranker, stockage et recherche derrière des ports : changer de fournisseur ne touche pas au métier. Chaque entreprise est cloisonnée par la sécurité des lignes PostgreSQL.",
      },
      {
        lead: "Le terrain aussi.",
        body: "Une application mobile pour le technicien : plaque signalétique lue par photo, fiches clients et interventions, compte rendu en PDF.",
      },
    ],
    results: [
      "Pages attendues retrouvées dans les 6 extraits : **de 75 % à 93 %**.",
      "Réponses justes avec la page citée : **de 83 % à 94,5 %**, et **aucune réponse inventée**.",
      "Bon groupe de documents choisi : **de 34 % à 94 %** avec un outil par source au lieu d'un seul.",
      "**6 extraits au lieu de 15** servis à l'agent grâce au reranker : **~2 300 tokens de moins** par recherche.",
      "**88 % des diagnostics complets** réussis au premier passage.",
      "**11 s de latence moyenne** sur 5 000 documents, **~0,05 € par message**.",
      "Un assistant **en production**, remis au client avec son code et sa documentation.",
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
      { value: "2025", label: "mon premier produit IA mis en production" },
      { value: "1 personne", label: "modèle, back, front, paiement et monitoring construits seul" },
    ],
    showcase: "shootingpro",
    context: [
      "Un portrait professionnel compte pour un profil LinkedIn, un CV ou une page presse. Un vrai shooting photo coûte cher, demande de se déplacer et de bloquer du temps, et beaucoup de gens repoussent indéfiniment.",
      "Shootingpro remplace le shooting par quelques selfies pris au téléphone : le client envoie ses photos, un modèle apprend son visage, puis génère une série de portraits professionnels.",
    ],
    challenges: [
      "Garder la ressemblance : un portrait généré qui ne ressemble pas tout à fait au client est inutilisable.",
      "Partir de selfies amateur : lumière, angle et qualité variables en entrée, rendu de studio attendu en sortie.",
      "Entraîner un modèle par client sans que le coût GPU ne mange la marge.",
      "Livrer vite : un modèle entraîné et 20 portraits prêts en une dizaine de minutes, sans garder les photos du client.",
    ],
    approach: [
      {
        lead: "Un modèle par client, fine-tuné en LoRA.",
        body: "Chaque client a son propre modèle : une LoRA entraînée sur Flux 1 à partir de 7 à 12 selfies, avec le fast-flux-trainer de Replicate (1 000 étapes, environ 3 minutes). Les photos d'entraînement sont supprimées dès la fin.",
      },
      {
        lead: "Un pipeline d'inférence GPU.",
        body: "Un shooting, c'est 20 portraits répartis sur les thèmes choisis, générés par des tâches Celery sur les GPU de Replicate : Flux 1 dev avec la LoRA du client et des LoRA de style maison (Harcourt, influenceur), puis étalonnage OpenCV. Retouches par Flux Kontext, upscale 4x Topaz. Prêt en 8 à 10 minutes.",
      },
      {
        lead: "Construit seul, de bout en bout.",
        body: "Modèle, back-end, front-end, paiement et monitoring : toute la chaîne a été conçue, développée et mise en production par une seule personne.",
      },
    ],
    results: [
      "Produit **en production** sur shootingpro.co.",
      "**20 portraits pour 19 €**, contre 300 à 400 € chez un photographe.",
      "Un shooting **prêt en 8 à 10 minutes**, entraînement du modèle compris.",
      "**7 à 12 selfies suffisent**, supprimés dès la fin de l'entraînement.",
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
        body: "Un pipeline LangGraph : un routeur (Haiku 4.5) lit l'intention et la température du prospect, un agent de raisonnement (Sonnet 4.6) rédige un brief privé, l'agent commercial répond, un relecteur valide ou réécrit avant l'envoi.",
      },
      {
        lead: "Une qualification par phases.",
        body: "Un score fait avancer le prospect en cinq phases, du premier contact au rendez-vous obtenu, sur les signaux BANT et des seuils à franchir avant toute proposition.",
      },
      {
        lead: "Le rendez-vous posé directement dans l'agenda.",
        body: "Le créneau est réservé dans l'agenda du commercial (Cal.com, Calendly) et le lead synchronisé dans le CRM (HubSpot, Pipedrive). Relances automatiques, messages hors horaires rattrapés.",
      },
      {
        lead: "Chaque client branche son propre WhatsApp.",
        body: "Via l'API WhatsApp Cloud de Meta, chaque client connecte son compte Business en quelques clics. Premiers messages sur modèles approuvés par Meta.",
      },
      {
        lead: "Un agent développé par l'évaluation.",
        body: "Quatre juges LLM relisent chaque message en production : compréhension, ton, pertinence, vérité sur le produit. Avant chaque mise en prod : 84 messages étiquetés et 14 scénarios face à un faux prospect, notés par Mistral Large 4 pour ne pas favoriser Claude. Traces dans Langfuse.",
      },
      {
        lead: "Des tests qui bloquent la mise en production.",
        body: "Un test qui casse, et rien n'est déployé.",
      },
    ],
    results: [
      "Un agent **en production** sur l'API WhatsApp Cloud de Meta, avec agenda et CRM branchés.",
      "**Quatre juges sur chaque vrai message**, pour **~0,025 $ par message**.",
      "Une batterie d'évaluation **rejouable avant chaque changement**, pour **~1,30 $** (3,30 $ avec la mesure de convergence sur 42 conversations).",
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
