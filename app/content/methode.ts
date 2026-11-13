/* Contenu de /methode. Un passage « [À compléter : …] » serait surligne
   dans la page (cf. TodoText). */

export const obstacles = [
  {
    title: "Mauvais cas d'usage",
    body: "Des sujets sans impact réel, ou trop complexes à mettre en œuvre pour la valeur attendue.",
  },
  {
    title: "Intégration insuffisante",
    body: "Une IA déconnectée des données, des outils et des processus existants.",
  },
  {
    title: "Adoption trop faible",
    body: "Un service livré, mais rarement utilisé au quotidien par les équipes.",
  },
];

export const automationCriteria = ["Récurrence", "Déterminisme", "Réversibilité", "Observabilité", "Consensus de l'équipe"];

export const steps = [
  {
    title: "Équiper les humains",
    body: "Mettre d'abord l'IA dans les mains des équipes, sur leurs vrais outils et leurs cas du quotidien.",
  },
  {
    title: "Observer ce qui marche",
    body: "L'usage réel révèle les cas qui reviennent et créent de la valeur. Je les mesure : jeux d'évaluation, qualité des réponses, coûts.",
  },
  {
    title: "Automatiser ce qui se répète",
    body: "Un agent gagne son autonomie sur des critères explicites. Rien ne part en production sans contrôle.",
  },
];

export const entryPoints = [
  {
    stage: "Cadrage",
    title: "Explorer & prioriser",
    body: "Identifier les bons usages de l'IA et choisir les priorités.",
    includes: [
      "Ateliers avec les équipes métier et techniques",
      "Qualification des cas d'usage",
      "Notation impact, faisabilité et risque",
      "Trajectoire de mise en œuvre et estimation",
    ],
  },
  {
    stage: "Construction",
    title: "Construire & intégrer",
    body: "Transformer un cas d'usage prioritaire en service réellement utilisable.",
    includes: [
      "Conception fonctionnelle et technique",
      "Agents, RAG ou automatisation, avec leurs jeux d'évaluation",
      "Intégration fullstack à vos outils et à vos données",
      "Accès, traçabilité, formation et mise en production",
    ],
  },
  {
    stage: "Run & adoption",
    title: "Étendre & maintenir",
    body: "Faire durer les premiers usages, les mesurer et les étendre.",
    includes: [
      "Suivi de l'usage, des coûts et de la qualité",
      "Amélioration continue à partir des évaluations",
      "Formation de référents internes",
      "Extension à d'autres équipes et d'autres usages",
    ],
  },
];

export const commitments = [
  {
    title: "Un périmètre clair avant de commencer",
    body: "Le périmètre est écrit, les livrables listés et les critères de réussite validés ensemble avant la première ligne de code.",
  },
  {
    title: "Un socle qui vous reste",
    body: "Le code, les prompts, les jeux de données, les évaluations, l'infrastructure et la documentation restent dans vos comptes. Chaque mission laisse une base réutilisable, pas une dépendance.",
  },
  {
    title: "La maîtrise dès la conception",
    body: "Accès, traçabilité, données sensibles et contrôle humain sont traités dès le cadrage, pas ajoutés à la fin.",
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
      "Je pars de votre environnement réel plutôt que d'imposer une technologie. Côté IA : Claude, OpenAI, Mistral, Gemini, les modèles open source via Hugging Face, LangChain / LangGraph, PyTorch. Côté produit : Python et FastAPI, TypeScript et Next.js, PostgreSQL et pgvector, Docker, AWS.",
  },
  {
    question: "Nous avons déjà une équipe data ou IA, est-ce pertinent ?",
    answer:
      "Oui. Je m'intègre alors à vos équipes comme accélérateur : cadrage, prototypage, mise en production, évaluation. Je peux venir sur site 2 à 3 jours par semaine à Aix, Marseille, Montpellier, Lyon ou Paris.",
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
