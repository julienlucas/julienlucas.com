/* Contenu de /mon-offre. Les passages « [À compléter : …] » sont surlignes
   a l'ecran (TodoText) : a remplir avant la mise en ligne. */
export const offers = [
  {
    stage: "Cadrage",
    title: "Cadrage IA",
    tagline: "Identifier les bons usages de l'IA et choisir les priorités.",
    price: "[À compléter : prix du cadrage]",
    body: [
      "Avant de construire, on choisit quoi construire. Avec vos équipes métier et techniques, je qualifie les cas d'usage et je les note selon leur impact, leur faisabilité et leur risque.",
    ],
    includes: [
      "Ateliers avec les équipes métier et techniques",
      "Qualification des cas d'usage",
      "Notation impact, faisabilité et risque",
      "Trajectoire de mise en œuvre et estimation",
    ],
    commitment: "un périmètre écrit et des critères de réussite validés ensemble, avant la première ligne de code.",
    cta: "Cadrer votre projet IA",
  },
  {
    stage: "Construction",
    title: "Produit IA en production",
    tagline: "Transformer un cas d'usage prioritaire en service réellement utilisable.",
    price: "4 000 € · en production en 1 mois",
    body: [
      "Je conçois et je mets en production votre produit IA : agents, RAG ou automatisation, avec leurs jeux d'évaluation, intégrés à vos outils et à vos données.",
    ],
    includes: [
      "Conception fonctionnelle et technique",
      "Agents, RAG ou automatisation, avec leurs jeux d'évaluation",
      "Intégration fullstack à vos outils et à vos données",
      "Accès, traçabilité, formation et mise en production",
    ],
    commitment: "un socle qui vous reste : code, prompts, évaluations et infrastructure dans vos comptes.",
    cta: "Construire votre produit IA",
  },
  {
    stage: "Run & adoption",
    title: "Suivi & évolution",
    tagline: "Faire durer les premiers usages, les mesurer et les étendre.",
    price: "[À compléter : prix du suivi]",
    body: [
      "Un service IA vit après sa mise en production. Je suis l'usage, les coûts et la qualité, et j'améliore le service à partir des évaluations.",
    ],
    includes: [
      "Suivi de l'usage, des coûts et de la qualité",
      "Amélioration continue à partir des évaluations",
      "Formation de référents internes",
      "Extension à d'autres équipes et d'autres usages",
    ],
    commitment: "accès, traçabilité et contrôle humain tenus dans la durée, pas seulement au lancement.",
    cta: "Faire évoluer votre service IA",
  },
];
