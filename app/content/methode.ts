/* Contenu de /methode. Un passage « [À compléter : …] » serait surligne
   dans la page (cf. TodoText). */

export const steps = [
  {
    title: "Cadrer",
    subtitle: "Faire les bons choix, dès le départ.",
    body: "Comprendre vos enjeux, évaluer votre maturité et ne retenir que les cas d'usage qui justifient l'investissement.",
    result: "une feuille de route claire et des objectifs mesurables.",
  },
  {
    title: "Architecturer",
    subtitle: "La plus simple qui tienne en production.",
    body: "Agents, RAG ou simple automatisation : je conçois l'architecture à partir de vos données et de vos outils, avec les accès, la traçabilité et les coûts pensés dès le départ.",
    result: "une architecture intégrable à votre SI, chiffrée avant d'être construite.",
  },
  {
    title: "Mesurer",
    subtitle: "Aucune mise en production sans confiance envers l'IA.",
    body: "Chaque agent et chaque RAG est évalué sur des jeux de données construits avec vos experts : qualité des réponses, coûts, régressions à chaque changement.",
    result: "des décisions fondées sur des chiffres, pas sur l'intuition.",
  },
  {
    title: "Déployer en continu",
    subtitle: "Toutes les semaines, et sous contrôle.",
    body: "Un déploiement chaque semaine, par petites évolutions. Chacune passe par les évaluations avant d'arriver chez vos utilisateurs.",
    result: "une solution qui progresse chaque semaine, sans mauvaise surprise.",
  },
];

export const commitments = [
  {
    title: "Un périmètre clair avant de commencer",
    body: "Le périmètre est écrit, les livrables listés et les critères de réussite validés ensemble avant la première ligne de code.",
  },
  {
    title: "Un harnais finement conçu",
    body: "Le code, les prompts, les jeux de données, les évaluations, l'infrastructure et la documentation restent dans vos comptes. Chaque mission laisse une base réutilisable, pas une dépendance.",
  },
  {
    title: "L'évaluation IA en continu avec baseline chiffrée",
    body: "Accès, traçabilité et contrôle humain sont traités dès le cadrage. Chaque changement d'un agent ou d'un RAG est évalué sur des jeux de données pour en mesurer l'effet réel. Pas de boîte noire.",
  },
];

export const faq = [
  {
    question: "Qui êtes-vous ?",
    answer:
      "Julien Lucas, AI Engineer indépendant basé à Avignon. Cinq ans de développement front/fullstack en startups et scale-ups, puis l'IA appliquée depuis 2025, avec quatre produits IA en production construits seul. Vous avez un seul interlocuteur, qui cadre, construit et met en production.",
  },
  {
    question: "À qui vous adressez-vous ?",
    answer:
      "À un public large : indépendants, TPE, PME / ETI et grands comptes. Ce qui compte, c'est d'avoir un usage de l'IA à mettre en production. La méthode reste la même, seule l'échelle change.",
  },
  {
    question: "Quelle différence avec une ESN ou un cabinet de conseil ?",
    answer:
      "Pas de slides ni de chaîne de sous-traitance : la personne qui cadre est celle qui construit. Et chaque mission vous laisse un socle réutilisable, pour que le projet suivant se branche plus vite.",
  },
  {
    question: "Sur quelle stack travaillez-vous ?",
    answer:
      "Je pars de votre environnement réel plutôt que d'imposer une technologie. Côté IA : Claude, OpenAI, Mistral, Gemini, les modèles open source via Hugging Face, LangChain / LangGraph, PyTorch. Côté produit : Python et FastAPI, TypeScript et Next.js, PostgreSQL, Docker, AWS.",
  },
  {
    question: "Nous avons déjà une équipe data ou IA, est-ce pertinent ?",
    answer:
      "Oui. Je m'intègre alors à vos équipes comme accélérateur : cadrage, prototypage, mise en production, évaluation. Je peux venir sur site 2 à 3 jours par semaine à Aix-en-Provence, Marseille, Montpellier, Lyon ou Paris.",
  },
  {
    question: "Comment démarre une mission ?",
    answer:
      "Par un cadrage court : objectifs, cas d'usage, données disponibles, contraintes de sécurité, architecture existante, valeur attendue. Un premier échange suffit pour savoir si c'est pertinent.",
  },
  {
    question: "Comment mesurez-vous le succès ?",
    answer:
      "Avec des indicateurs fixés au départ : usage réel, temps gagné, qualité des réponses mesurée sur des jeux d'évaluation, coûts maîtrisés. Une IA que personne n'utilise n'est pas un succès.",
  },
];

/* Les couches s'affichent de haut en bas (05 -> 01) : on lit l'empilement
   comme un batiment, la valeur metier repose sur l'infrastructure. */
export const layers = [
  {
    num: "05",
    title: "Adoption & valeur métier",
    desc: "Formation des équipes, utilisateurs pilotes, gains mesurés, extension à d'autres cas d'usage.",
    tags: ["Formation", "KPIs", "Utilisateurs pilotes"],
  },
  {
    num: "04",
    title: "Intégration fullstack",
    desc: "L'IA dans vos outils plutôt qu'un outil de plus : API, interfaces, connecteurs CRM, ERP, GED, messagerie.",
    tags: ["FastAPI", "Next.js", "Webhooks", "SSO"],
  },
  {
    num: "03",
    title: "Services IA",
    desc: "Agents aux outils bornés, RAG qui citent leurs sources, fine-tuning quand il se justifie. Toujours l'architecture la plus simple qui tient la charge.",
    tags: ["Agents", "RAG", "LangGraph", "Fine-tuning"],
  },
  {
    num: "02",
    title: "Données & jeux de données",
    desc: "Ingestion de vos sources, embeddings, bases vectorielles, et jeux d'évaluation construits avec vos experts métier.",
    tags: ["Ingestion", "Embeddings", "LangSmith", "Datasets"],
  },
  {
    num: "01",
    title: "Infrastructure & exploitation",
    desc: "Cloud, déploiement continu, observabilité, scalabilité et suivi des coûts.",
    tags: ["Docker", "CI/CD", "Observabilité", "FinOps"],
  },
];

export const outcomes = [
  "Les équipes métier disposent de services IA qu'elles utilisent vraiment.",
  "La DSI garde la maîtrise des données, des accès et de l'exploitation.",
  "Les assistants et les agents sont évalués, tracés et supervisés.",
  "Les équipes comprennent comment utiliser l'IA au quotidien.",
  "La direction peut mesurer les résultats, chiffres à l'appui.",
  "Les premiers usages s'étendent sans tout reconstruire.",
];

/* Une seule offre : les trois volets (strategie, plateforme, agents) reunis. */
export const offer = {
  stage: "Mission",
  title: "Stratégie & plateforme IA de bout en bout",
  tagline: "Le conseil et la construction, dans une même mission.",
  price: "À partir de 2 500 € TTC selon le projet",
  priceNotes: ["Pour un POC en 15 jours", "Ou un projet découpé en lots de 15 jours"],
  body: [
    "Je cadre avec vous la stratégie IA, puis je conçois et je mets en production la plateforme, intégrée à vos outils et à vos données.",
  ],
  includes: [
    "Stratégie et conseil IA : cas d'usage, priorités, trajectoire",
    "Architecture de la plateforme IA",
    "Agents IA intégrés à vos outils",
    "Développement fullstack : API, interfaces, connecteurs",
    "Systèmes RAG sur vos données métier spécifiques",
    "Évaluation des agents et RAG sur des jeux de données",
    "Optimisation des coûts IA : routage de modèles, caching, architecture IA à bas coûts",
  ],
  commitment: "une plateforme qui vous appartient : code, prompts, évaluations et infrastructure dans vos comptes.",
  cta: "Prendre un rendez-vous conseil",
  href: "#contact",
};
