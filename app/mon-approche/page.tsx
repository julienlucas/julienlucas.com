import type { Metadata } from "next";
import {
  CertLine,
  PageSummary,
  Button,
  ButtonGroup,
  Card,
  CardGrid,
  CtaSection,
  Eyebrow,
  Heading,
  Label,
  List,
  LogoMarquee,
  Muted,
  Num,
  Panel,
  Section,
  Stack,
  TagList,
  Text,
} from "@/app/components/ui/kit";
import { techLogos } from "@/app/content/logos";
import s from "./page.module.css";

export const metadata: Metadata = {
  title: "Mon approche — Rendre l'IA industrialisable | Julien Lucas",
  description:
    "Agents, RAG, évaluation, jeux de données et intégration fullstack : le socle technique qui fait passer un cas d'usage IA du prototype à la production.",
};

/* Les couches s'affichent de haut en bas (05 -> 01) : on lit l'empilement
   comme un batiment, la valeur metier repose sur l'infrastructure. */
const layers = [
  {
    num: "05",
    title: "Adoption & valeur métier",
    desc: "Formation des équipes, usage réel, indicateurs de valeur, gains mesurables, extension à d'autres cas d'usage.",
    tags: ["Formation", "KPIs", "Utilisateurs pilotes"],
  },
  {
    num: "04",
    title: "Intégration fullstack",
    desc: "API, interfaces et branchement dans vos outils existants (CRM, ERP, GED, messagerie, outils internes).",
    tags: ["FastAPI", "Next.js", "Webhooks", "SSO"],
  },
  {
    num: "03",
    title: "Services IA",
    desc: "Agents spécialisés, RAG et RAG agentique, assistants métier, automatisations, fine-tuning quand il se justifie.",
    tags: ["Agents", "RAG", "LangGraph", "Fine-tuning"],
  },
  {
    num: "02",
    title: "Données & jeux de données",
    desc: "Ingestion de vos sources, découpage, embeddings, bases vectorielles, et jeux d'évaluation construits avec vos experts métier.",
    tags: ["Ingestion", "Embeddings", "pgvector", "Datasets"],
  },
  {
    num: "01",
    title: "Infrastructure & exploitation",
    desc: "Cloud, environnements, déploiement continu, observabilité, scalabilité et suivi des coûts.",
    tags: ["Docker", "CI/CD", "Observabilité", "FinOps"],
  },
];

const foundations = [
  {
    title: "Données & jeux de données",
    body: "Connecter les bonnes sources, structurer les accès, limiter l'exposition des données sensibles. Et construire, avec vos experts, les jeux de données qui servent à évaluer le système. La qualité, la fraîcheur et les droits sur les données conditionnent la fiabilité des réponses.",
  },
  {
    title: "Agents & RAG",
    body: "Des agents aux outils bornés, des RAG qui citent leurs sources. Je choisis l'architecture la plus simple qui tient la charge : un pipeline RAG bien évalué bat souvent un agent ambitieux mal maîtrisé.",
  },
  {
    title: "Évaluation",
    body: "Aucune mise en production sans mesure : jeux de tests, LLM-as-a-judge calibré sur des annotations humaines, métriques de fidélité et de pertinence, détection des régressions à chaque changement de prompt ou de modèle.",
  },
  {
    title: "Intégration fullstack",
    body: "Intégrer l'IA dans vos outils plutôt que d'en ajouter un de plus : API, interfaces, connecteurs vers votre CRM, votre ERP, votre GED ou votre messagerie. Sans ajouter de complexité inutile.",
  },
  {
    title: "Sécurité & traçabilité",
    body: "Encadrer les usages, les modèles, les droits et les flux de données. Tracer les réponses générées, les sources mobilisées, les actions des agents et les décisions qui demandent une validation humaine. Chaque usage peut être audité et expliqué.",
  },
  {
    title: "Coûts & adoption",
    body: "Mesurer la consommation, anticiper les dérives et piloter les coûts dans le temps. Former les équipes, accompagner les utilisateurs pilotes, et ancrer l'IA dans les pratiques du quotidien.",
  },
];

const outcomes = [
  "Les équipes métier disposent de services IA qu'elles utilisent vraiment.",
  "La DSI garde la maîtrise des données, des accès et de l'exploitation.",
  "Les assistants et les agents sont évalués, tracés et supervisés.",
  "Les équipes comprennent comment utiliser l'IA au quotidien.",
  "La direction peut mesurer les résultats, chiffres à l'appui.",
  "Les premiers usages s'étendent sans tout reconstruire.",
];

export default function MonApprochePage() {
  return (
    <>
      {/* ─────────────────────  HERO  ───────────────────── */}
      <Section tone="paper" className={s.hero}>
        <div className={s.heroGrid}>
          <div>
            <Eyebrow items={[{ label: "Accueil", href: "/" }, "Mon approche"]} />
            <Stack gap={7}>
              <Heading level={1} size="h2" dot className={s.heroTitle}>
                Le socle qui rend l&apos;IA industrialisable
              </Heading>
              <Stack gap={5} className={s.heroBody}>
                <Text size="lead" tone="secondary" className={s.heroLead}>
                  J&apos;aide les entreprises à intégrer l&apos;IA dans leur
                  environnement réel : leurs données, leurs outils, leurs accès,
                  leur sécurité, leur supervision, leurs coûts et l&apos;adoption
                  par les équipes.
                </Text>
                <Text size="lead" tone="secondary" className={s.heroLead}>
                  Mon rôle : construire la base technique qui fait passer un cas
                  d&apos;usage IA du prototype à la production.{" "}
                  <strong>
                    Agents, RAG, évaluation, jeux de données, et toute la partie
                    fullstack
                  </strong>{" "}
                  qui les rend utilisables.
                </Text>
                <Text size="lead" tone="secondary" className={s.heroLead}>
                  Ce n&apos;est pas un produit, c&apos;est une manière de
                  travailler : de l&apos;ingénierie IA appliquée, de bout en bout.
                </Text>
                <ButtonGroup className={s.heroActions}>
                  <Button href="/#contact">Discuter de votre projet</Button>
                  <Button href="/#mes-produits" variant="link">
                    Voir mes produits en prod
                  </Button>
                </ButtonGroup>
                <CertLine />
              </Stack>
            </Stack>
          </div>
          <div className={s.heroSide}>
            <span className={s.heroDeco} aria-hidden="true" />
            <span className={s.heroShape} aria-hidden="true" />
            <PageSummary
              items={[
                { label: "Pourquoi", title: "Un bon cas d'usage IA ne suffit pas", href: "#pourquoi" },
                { label: "Approche par couches", title: "Rendre l'IA industrialisable", href: "#couches" },
                { label: "Les fondations", title: "Ce que couvre un usage IA fiable", href: "#fondations" },
                { label: "Ce que ça change", title: "Une IA plus sûre, plus utile, plus durable", href: "#ce-que-ca-change" },
              ]}
            />
          </div>
        </div>
      </Section>

      {/* ─────────────────────  POURQUOI  ───────────────────── */}
      <Section tone="soft" watermark="01" id="pourquoi">
        <Eyebrow items={["Pourquoi", "Le constat"]} />
        <div className={s.split}>
          <Heading level={2} size="h3" dot>
            Un bon cas d&apos;usage IA ne suffit pas
          </Heading>
          <Stack gap={5}>
            <Text dropcap>
              Beaucoup de projets IA s&apos;arrêtent à la démo. Rarement à
              cause du modèle : parce que le système autour n&apos;a pas été
              construit. Accès aux données, droits, coûts, traçabilité,
              supervision des agents, mesure de la qualité des réponses,
              adoption par les équipes.
            </Text>
            <Text>
              Mon travail consiste à transformer une idée IA en un usage{" "}
              <strong>fiable, sécurisé, évalué et maintenable</strong>.
            </Text>
          </Stack>
        </div>
      </Section>

      {/* ─────────────────────  COUCHES  ───────────────────── */}
      <Section tone="paper" watermark="02" id="couches">
        <Eyebrow items={["Approche par couches", "Du cloud à l'usage"]} />
        <div className={s.split}>
          <Heading level={2} size="h3" dot>
            Une approche par couches pour rendre l&apos;IA industrialisable
          </Heading>
          <Text>
            Une IA utile ne repose pas sur un modèle seul, mais sur plusieurs
            couches qui fonctionnent ensemble : données, outils, sécurité,
            infrastructure, intégration, pratiques de déploiement, gouvernance
            et adoption. Je les traite toutes.
          </Text>
        </div>

        <div className={s.stack}>
          <ol className={s.layers}>
            {layers.map((l) => (
              <Card as="li" elevation="outline" key={l.num} className={s.layer}>
                <Num value={Number(l.num)} size="lg" />
                <Stack gap={1}>
                  <Heading level={3} size="h4">
                    {l.title}
                  </Heading>
                  <Text size="small" tone="secondary">
                    {l.desc}
                  </Text>
                </Stack>
                <TagList items={l.tags} className={s.layerTags} />
              </Card>
            ))}
          </ol>
          <Panel tone="accent" className={s.band}>
            <Stack gap={3}>
              <Label>Transversal</Label>
              <Heading level={3} size="h4">
                Évaluation IA en continu, sécurité &amp; gouvernance
              </Heading>
              <Text size="small" tone="secondary">
                Évaluations continues, droits d&apos;accès, traçabilité,
                conformité RGPD, contrôle humain et règles d&apos;usage. Sur
                chaque couche.
              </Text>
            </Stack>
          </Panel>
        </div>

        <Text tone="secondary" className={s.after}>
          Ça évite les initiatives IA isolées : chaque usage est conçu avec ses
          données, ses droits, ses règles de sécurité, sa méthode
          d&apos;évaluation, son mode d&apos;exploitation, ses indicateurs de
          valeur et l&apos;adoption par les équipes.
        </Text>
      </Section>

      {/* ─────────────────────  PAS UNE PLATEFORME  ───────────────────── */}
      <Section tone="deep" width="narrow">
        <Stack gap={6}>
          <Heading level={2} size="h3" className="kit-measure-title">
            L&apos;objectif n&apos;est pas de créer une plateforme{" "}
            <Muted>de plus.</Muted>
          </Heading>
          <Text size="lead" tone="secondary">
            L&apos;objectif, c&apos;est une IA fiable, intégrée et maintenable
            dans votre environnement existant. Je ne vends pas de plateforme
            propriétaire : je construis avec vos outils, vos contraintes et vos
            équipes.
          </Text>
          <Text size="lead">
            <strong>
              Le code, les prompts, les jeux de données et les évaluations vous
              appartiennent.
            </strong>
          </Text>
        </Stack>
      </Section>

      {/* ─────────────────────  FONDATIONS  ───────────────────── */}
      <Section tone="soft" watermark="03" id="fondations">
        <Eyebrow items={["Ce que ça couvre", "Les fondations"]} />
        <div className={s.split}>
          <Heading level={2} size="h3" dot>
            Les fondations d&apos;un usage IA fiable
          </Heading>
          <Text>
            Pour fonctionner dans la durée, l&apos;IA a besoin d&apos;une base
            solide : des données maîtrisées, des intégrations propres, une
            qualité mesurée, une sécurité adaptée et un suivi continu des
            usages.
          </Text>
        </div>
        <CardGrid columns={3} className={s.cards}>
          {foundations.map((f, i) => (
            <Card as="article" padding="lg" key={f.title}>
              <Num value={i + 1} />
              <Heading level={3} size="h4">
                {f.title}
              </Heading>
              <Text size="small" tone="secondary">
                {f.body}
              </Text>
            </Card>
          ))}
        </CardGrid>
      </Section>

      {/* ─────────────────────  CE QUE CA CHANGE  ───────────────────── */}
      <Section tone="paper" watermark="04" id="ce-que-ca-change">
        <Eyebrow items={["Ce que ça change", "Pour vous"]} />
        <Heading level={2} size="h3" dot className={s.soloTitle}>
          Une IA plus sûre, plus utile, plus durable
        </Heading>
        <List items={outcomes} marker="check" columns={2} />
      </Section>

      {/* ─────────────────────  CTA  ───────────────────── */}
      <CtaSection
        title="Vous voulez déployer l'IA"
        muted="sans perdre la maîtrise ?"
        text="Parlons de vos usages, de vos outils existants et des conditions nécessaires pour une IA utile, sécurisée et adoptée."
        primary={{ label: "Planifier un échange", href: "/#contact" }}
        secondary={{ label: "Ou m'écrire un message", href: "/#contact" }}
      />

      <LogoMarquee
        title="Les technologies avec lesquelles je construis"
        rows={techLogos}
      />
    </>
  );
}
