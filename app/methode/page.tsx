import type { Metadata } from "next";
import {
  CertLine,
  PageSummary,
  Accordion,
  Button,
  ButtonGroup,
  Card,
  CtaSection,
  Eyebrow,
  Figure,
  Heading,
  Highlight,
  Label,
  List,
  LogoMarquee,
  Num,
  Section,
  Stack,
  Steps,
  TagList,
  Text,
  TodoText,
} from "@/app/components/ui/kit";
import { techLogos } from "@/app/content/logos";
import { automationCriteria, commitments, entryPoints, faq, obstacles, steps } from "@/app/content/methode";
import s from "./page.module.css";

export const metadata: Metadata = {
  title: "Ma méthode — De l'idée IA au service en production | Julien Lucas",
  description:
    "Équiper, observer, automatiser : une méthode en trois temps pour transformer un cas d'usage IA en service que les équipes utilisent vraiment.",
};

export default function MethodePage() {
  return (
    <>
      {/* ─────────────────────  HERO  ───────────────────── */}
      <Section tone="paper" className={s.hero}>
        <div className={s.heroGrid}>
          <div>
            <Eyebrow items={[{ label: "Accueil", href: "/" }, "Ma méthode"]} />
            <Stack gap={7}>
              <Heading level={1} size="h2" dot className={s.heroTitle}>
                D&apos;une idée IA à un service que vos utilisateurs utilisent vraiment
              </Heading>
              <Stack gap={5} className={s.heroBody}>
                <Text size="lead" tone="secondary" className={s.heroLead}>
                  La plupart des projets IA meurent entre la démo et l&apos;usage
                  réel. Voici comment je les fais passer de l&apos;un à
                  l&apos;autre : le constat, une méthode en trois temps, un
                  accompagnement de bout en bout et des engagements clairs.
                </Text>
                <ButtonGroup>
                  <Button href="/#contact">Discuter de votre projet</Button>
                  <Button href="/mon-approche" variant="link">
                    Voir mon approche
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
                { label: "Le constat", title: "Ce qui manque, c'est l'intégration", href: "#constat" },
                { label: "Ma méthode", title: "Équiper, observer, automatiser", href: "#methode" },
                { label: "Accompagnement", title: "De bout en bout, en trois étapes", href: "#accompagnement" },
                { label: "Mes engagements", title: "Un cadre clair avant la première ligne de code", href: "#engagements" },
                { label: "Questions fréquentes", title: "Ce qu'on me demande avant de commencer", href: "#faq" },
              ]}
            />
          </div>
        </div>
      </Section>

      {/* ─────────────────────  01. LE CONSTAT  ───────────────────── */}
      <Section tone="soft" watermark="01" id="constat">
        <Eyebrow items={["Le constat", "Ce qui bloque"]} />
        <Heading level={2} size="h3" dot className={s.sectionTitle}>
          Ce qui manque, ce n&apos;est pas l&apos;idée. C&apos;est
          l&apos;intégration
        </Heading>
        <div className={s.withMedia}>
          <Stack gap={6}>
            <Text tone="secondary">
              Un cas d&apos;usage IA ne crée de la valeur que s&apos;il est
              choisi avec les équipes, branché sur les bons outils, sécurisé,
              adopté et mesuré dans la durée. Trois freins reviennent presque
              toujours.
            </Text>
            <ol className={s.cards3}>
              {obstacles.map((o, i) => (
                <Card as="li" elevation="outline" key={o.title}>
                  <Num value={i + 1} />
                  <Heading level={3} size="h4">
                    {o.title}
                  </Heading>
                  <Text size="small" tone="secondary">
                    {o.body}
                  </Text>
                </Card>
              ))}
            </ol>
          </Stack>
          <Figure
            src="/jaimebien/IMG_7104.jpg"
            alt="Un doigt pointé vers l'horizon, au coucher du soleil"
            ratio="3/4"
            caption="Vaucluse · garder le cap"
            colorOnHover
          />
        </div>
      </Section>

      {/* ─────────────────────  02. LA METHODE  ───────────────────── */}
      <Section tone="paper" watermark="02" watermarkAt="top" id="methode">
        <Eyebrow items={["Ma méthode", "Trois temps"]} />
        <div className={s.split}>
          <Heading level={2} size="h3" dot>
            Équiper, observer, automatiser
          </Heading>
          <Text tone="secondary">
            Tout part du métier et des données, pas de la technologie.
            D&apos;abord comprendre ce qui compte pour les équipes, puis
            automatiser uniquement ce qu&apos;elles ont validé dans la pratique.
          </Text>
        </div>
        <Steps
          className={s.steps}
          items={steps.map((st, i) => ({
            ...st,
            extra:
              i === steps.length - 1 ? (
                <Stack gap={3}>
                  <Label>Les 5 critères pour automatiser</Label>
                  <TagList items={automationCriteria} />
                </Stack>
              ) : undefined,
          }))}
        />
      </Section>

      {/* ─────────────────────  03. ACCOMPAGNEMENT  ───────────────────── */}
      <Section tone="soft" watermark="03" id="accompagnement">
        <Eyebrow items={["Accompagnement", "De bout en bout"]} />
        <Heading level={2} size="h3" dot className={s.sectionTitle}>
          Un accompagnement de bout en bout, en trois étapes
        </Heading>
        <div className={s.withMedia}>
          <Stack gap={5}>
            <Text tone="secondary">
              Une trajectoire adaptée à votre maturité : vous entrez à
              l&apos;étape la plus utile, cadrer, construire ou étendre.
            </Text>
          </Stack>
          <Figure
            src="/jaimebien/IMG_7164.jpg"
            alt="Lever de soleil sur une vallée dans la brume"
            ratio="16/11"
            caption="Avignon · lever du jour"
            colorOnHover
          />
        </div>

        <ol className={s.entries}>
          {entryPoints.map((e, i) => (
            <Card as="li" elevation="outline" padding="lg" key={e.stage}>
              <Label>
                Point d&apos;entrée {i + 1} · {e.stage}
              </Label>
              <Heading level={3} size="h4">
                {e.title}
              </Heading>
              <Text size="small" tone="secondary">
                {e.body}
              </Text>
              <Label className={s.includesLabel}>Inclut</Label>
              <List items={e.includes} />
            </Card>
          ))}
        </ol>

        <Text size="lead" className={s.closing}>
          <strong>Un seul interlocuteur, du cadrage à la production :</strong>{" "}
          celui qui cadre est celui qui construit.
        </Text>
      </Section>

      {/* ─────────────────────  04. ENGAGEMENTS  ───────────────────── */}
      <Section tone="mid" watermark="04" id="engagements">
        <Eyebrow items={["Mes engagements", "Le cadre"]} />
        <Heading level={2} size="h3" dot className={s.soloTitle}>
          Un cadre clair, avant même la première ligne de code
        </Heading>
        <div className={s.commitments}>
          {commitments.map((c, i) => (
            <Highlight key={c.title} label={`Engagement ${String(i + 1).padStart(2, "0")}`}>
              {c.title}
              <span className={s.commitmentBody}>
                <TodoText>{c.body}</TodoText>
              </span>
            </Highlight>
          ))}
        </div>
      </Section>

      {/* ─────────────────────  05. FAQ  ───────────────────── */}
      <Section tone="soft" watermark="05" watermarkAt="top" width="narrow" id="faq">
        <Eyebrow items={["Questions fréquentes", "Avant d'échanger"]} />
        <Stack gap={5} className={s.faqHead}>
          <Heading level={2} size="h3" dot>
            Ce qu&apos;on me demande avant de commencer
          </Heading>
          <Text tone="secondary">
            Quelques réponses pour cadrer un premier échange.
          </Text>
        </Stack>
        <Accordion
          items={faq.map((q) => ({
            question: q.question,
            answer: <TodoText>{q.answer}</TodoText>,
          }))}
        />
      </Section>

      <CtaSection
        title="Un cas d'usage à transformer en service ?"
        muted="Parlons-en."
        text="Décrivez-moi votre contexte : je vous dis à quelle étape commencer et ce qu'il faut pour aller jusqu'à la production."
        primary={{ label: "Planifier un échange", href: "/#contact" }}
        secondary={{ label: "Voir les études de cas", href: "/etudes-de-cas" }}
      />

      <LogoMarquee title="Les technologies avec lesquelles je construis" rows={techLogos} />
    </>
  );
}
