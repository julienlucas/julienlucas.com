/* Contenu des pages Mentions legales et Politique de donnees.
   Un bloc = un paragraphe (string) ou une liste (string[]).
   « [À compléter : …] » est surligne a l'ecran tant que l'information manque. */

export type LegalBlock = string | string[];

export interface LegalSection {
  title: string;
  blocks: LegalBlock[];
}

export interface LegalPageContent {
  title: string;
  titleAccent: string;
  updated: string;
  intro: LegalBlock[];
  sections: LegalSection[];
}

const EDITOR = "Julien Lucas";
const EMAIL = "contact@julienlucas.com";
const STATUS = "DeepAgenticAI, entrepreneur individuel";
const ADDRESS = "10 Impasse Pierre Piquet, 84140 Avignon, France";
const SIRET = "SIRET : 794 397 125 00012 · SIREN : 794 397 125";
const HOST = "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com)";

export const mentionsLegales: LegalPageContent = {
  title: "Mentions légales",
  titleAccent: "légales",
  updated: "Décembre 2026",
  intro: [
    "La poursuite de la navigation sur ce site vaut acceptation des dispositions qui suivent. La version en ligne de ces mentions est la seule opposable jusqu'à ce qu'une nouvelle version la remplace.",
  ],
  sections: [
    {
      title: "Article 1 – Informations légales",
      blocks: [
        [
          "Site : julienlucas.com",
          `Éditeur : ${EDITOR}, ${STATUS}`,
          `Adresse : ${ADDRESS}`,
          SIRET,
          "Immatriculé au Registre National des Entreprises (RNE)",
          "TVA non applicable, article 293 B du Code général des impôts",
          `Courriel : ${EMAIL}`,
          "Téléphone : 06 76 09 58 05",
          `Directeur de la publication : ${EDITOR}`,
          `Conception et réalisation : ${EDITOR}`,
        ],
        `Hébergeur : ${HOST}`,
      ],
    },
    {
      title: "Article 2 – Accès au site",
      blocks: [
        "Le site est accessible gratuitement à tout utilisateur disposant d'un accès à Internet. L'utilisateur s'engage à ne pas utiliser le site ni les informations qu'il contient à des fins de sollicitation commerciale non désirée, notamment l'envoi de courriers électroniques non sollicités.",
      ],
    },
    {
      title: "Article 3 – Contenu du site et propriété intellectuelle",
      blocks: [
        `Les textes, photographies, illustrations, captures d'écran, vidéos et le code de ce site sont la propriété de ${EDITOR}, sauf mention contraire, et sont protégés par le droit de la propriété intellectuelle.`,
        "Toute reproduction, représentation, modification ou adaptation de tout ou partie de ces éléments, sans autorisation écrite préalable, est interdite et peut constituer une contrefaçon.",
        "Les marques et logos de tiers cités sur le site (clients, constructeurs, organismes de certification, outils) restent la propriété de leurs titulaires et ne sont utilisés qu'à titre de référence.",
      ],
    },
    {
      title: "Article 4 – Gestion du site",
      blocks: [
        "Pour la bonne gestion du site, l'éditeur peut à tout moment :",
        [
          "suspendre, interrompre ou limiter l'accès à tout ou partie du site ;",
          "supprimer toute information pouvant en perturber le fonctionnement ou contraire à la loi ;",
          "suspendre le site afin de procéder à des mises à jour.",
        ],
      ],
    },
    {
      title: "Article 5 – Responsabilités",
      blocks: [
        "L'éditeur s'efforce de fournir des informations aussi précises que possible, mais ne peut être tenu responsable des omissions, inexactitudes ou carences dans leur mise à jour. Les chiffres présentés dans les études de cas proviennent de mesures réalisées dans le cadre de chaque projet et ne constituent pas un engagement de résultat.",
        "La responsabilité de l'éditeur ne peut être engagée en cas de panne, d'interruption ou de difficulté d'accès au site. Le matériel de connexion utilisé reste sous l'entière responsabilité de l'utilisateur, qui doit prendre les mesures appropriées pour protéger ses équipements et ses données.",
      ],
    },
    {
      title: "Article 6 – Liens hypertextes",
      blocks: [
        "Le site contient des liens vers d'autres sites (produits, dépôts GitHub, YouTube, réseaux sociaux). Ces sites ne sont pas sous le contrôle de l'éditeur, qui décline toute responsabilité quant à leur contenu.",
        `La création d'un lien vers ce site est libre, à condition qu'il ne porte pas atteinte à l'image de l'éditeur et n'induise pas en erreur sur l'origine du contenu. L'éditeur peut demander son retrait à tout moment, à l'adresse ${EMAIL}.`,
      ],
    },
    {
      title: "Article 7 – Protection des données à caractère personnel",
      blocks: [
        "Les données personnelles collectées sur le site (formulaire de contact, mesure d'audience) sont traitées dans le respect du Règlement (UE) 2016/679 (RGPD) et de la loi n° 78-17 du 6 janvier 1978 modifiée, dite « Informatique et Libertés ».",
        "Le détail des données collectées, de leurs finalités et de vos droits figure dans la politique de protection des données, accessible depuis le pied de page.",
      ],
    },
    {
      title: "Article 8 – Cookies",
      blocks: [
        "Le site utilise Google Analytics pour mesurer son audience (pages vues, provenance, type d'appareil). Le choix du thème clair ou sombre est enregistré dans le navigateur de l'utilisateur et n'est transmis à personne. Le détail figure dans la politique de protection des données.",
      ],
    },
    {
      title: "Article 9 – Loi applicable",
      blocks: [
        "Les présentes mentions légales sont régies par la loi française. En cas de litige, et à défaut de résolution amiable, les tribunaux du ressort du Tribunal de commerce d'Avignon sont seuls compétents.",
      ],
    },
    {
      title: "Article 10 – Contact",
      blocks: [`Pour toute question relative au site, vous pouvez écrire à ${EMAIL}.`],
    },
  ],
};

export const politiqueDonnees: LegalPageContent = {
  title: "Politique de protection des données à caractère personnel",
  titleAccent: "données",
  updated: "Décembre 2026",
  intro: [
    "Responsable du traitement",
    [`${EDITOR}, ${STATUS}`, ADDRESS, SIRET, `Courriel : ${EMAIL}`],
    `${EDITOR} est responsable du traitement des données personnelles collectées sur julienlucas.com, au sens du Règlement (UE) 2016/679 (RGPD). La taille de la structure n'impose pas la désignation d'un délégué à la protection des données : les demandes sont traitées directement par l'éditeur.`,
  ],
  sections: [
    {
      title: "Article 1 – Données collectées",
      blocks: [
        "Le site ne propose ni compte utilisateur, ni paiement, ni newsletter. Seules les données suivantes sont collectées.",
        "1.1 Formulaire de contact",
        ["Nom", "Adresse email", "Message"],
        "Finalité : répondre à votre demande (projet, devis, question). Base légale : intérêt légitime et mesures précontractuelles prises à votre demande. Les messages sont transmis par courriel à l'éditeur ; ils ne sont pas enregistrés dans une base de données du site.",
        "1.2 Données de navigation",
        ["Pages consultées et durée de visite", "Provenance (site, moteur de recherche, lien)", "Type d'appareil, navigateur et pays", "Identifiant du cookie de mesure d'audience"],
        "Finalité : mesurer l'audience et améliorer le site, avec Google Analytics. Base légale : votre consentement.",
        "1.3 Préférence d'affichage",
        "Le choix du thème clair ou sombre est conservé dans votre navigateur (stockage local). Il n'est ni transmis, ni exploité, et ne nécessite pas de consentement.",
        "1.4 Contenus intégrés",
        "Les vignettes des vidéos YouTube sont chargées depuis les serveurs de YouTube (Google). Ce chargement transmet à Google votre adresse IP, comme pour toute image hébergée par un tiers.",
      ],
    },
    {
      title: "Article 2 – Durée de conservation",
      blocks: [
        [
          "Messages reçus par le formulaire : 3 ans après le dernier contact.",
          "Données de mesure d'audience : 14 mois maximum.",
          "Cookies de mesure d'audience : 13 mois maximum.",
        ],
      ],
    },
    {
      title: "Article 3 – Destinataires des données",
      blocks: [
        "Les données sont destinées à l'éditeur seul. Elles ne sont ni vendues, ni louées, ni cédées. Elles peuvent être traitées par les prestataires techniques suivants, pour le seul fonctionnement du site :",
        [
          `Hébergeur du site : ${HOST}`,
          "Resend : envoi des courriels du formulaire de contact",
          "Google : mesure d'audience (Google Analytics) et vignettes YouTube",
        ],
        "Certains de ces prestataires sont établis aux États-Unis. Les transferts de données correspondants sont encadrés par le cadre de protection des données UE-États-Unis (Data Privacy Framework) ou par les clauses contractuelles types de la Commission européenne.",
      ],
    },
    {
      title: "Article 4 – Vos droits",
      blocks: [
        "Conformément au RGPD, vous disposez des droits suivants sur vos données :",
        [
          "droit d'accès, de rectification et d'effacement ;",
          "droit à la limitation du traitement et droit d'opposition ;",
          "droit à la portabilité ;",
          "droit de retirer votre consentement à tout moment ;",
          "droit de définir des directives relatives au sort de vos données après votre décès.",
        ],
        `Pour exercer ces droits, écrivez à ${EMAIL}. Une réponse vous sera apportée dans un délai d'un mois.`,
        "Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (www.cnil.fr).",
      ],
    },
    {
      title: "Article 5 – Sécurité",
      blocks: [
        "Le site est servi exclusivement en HTTPS. Le formulaire de contact est protégé contre les envois automatisés, et les données qu'il transmet ne sont pas stockées sur le serveur du site.",
      ],
    },
    {
      title: "Article 6 – Modification de la politique",
      blocks: [
        "Cette politique peut être mise à jour pour suivre l'évolution du site ou de la réglementation. La date de dernière mise à jour figure en haut de la page.",
      ],
    },
  ],
};
