import type { Metadata } from "next";
import Link from "next/link";
import {
  Accent,
  Badge,
  Button,
  ButtonGroup,
  ButtonText,
  Card,
  CertLine,
  Eyebrow,
  Heading,
  LogoTile,
  Section,
  Stack,
  StatRow,
  Text,
} from "@/app/components/ui/kit";
import { caseStudies } from "./cases";
import s from "./case.module.css";

export const metadata: Metadata = {
  title: "Études de cas | Julien Lucas",
  description:
    "Des produits et systèmes IA mis en production : le contexte, l'approche, la stack et les résultats.",
};

/* Etude de cas mise en avant : pleine largeur, en tete de liste. */
const FEATURED = "agentic-search";
const ordered = [
  ...caseStudies.filter((c) => c.slug === FEATURED),
  ...caseStudies.filter((c) => c.slug !== FEATURED),
];

/* Cartes du hero : quatre projets en production ou en beta (Closechat, en pause, n'y figure pas). */
const DECK = ["agentic-search", "prospable", "cvc-assistant", "shootingpro"];
const deck = DECK.map((slug) => caseStudies.find((c) => c.slug === slug)).filter(
  (c): c is (typeof caseStudies)[number] => Boolean(c),
);

export default function CaseStudiesPage() {
  return (
    <>
      {/* ─────────────────────  HERO (meme couverture que /methode)  ───────────────────── */}
      <Section tone="paper" spacing="none" width="full" className={s.cover}>
        <div className={s.coverGrid}>
          <div className={s.stage}>
            <Stack gap={6} className={s.stageText}>
              <Eyebrow items={["Études de cas"]} className={s.heroEyebrow} />
              <Heading level={1} size="h2" className={s.heroTitle}>
                Des systèmes IA mis en <Accent>production</Accent>, racontés de bout en bout.
              </Heading>
              <Text size="lead" tone="secondary" className={s.heroLead}>
                Le contexte, le défi, l&apos;approche, la stack et les résultats,
                chiffres mesurés à l&apos;appui.
              </Text>
              <ButtonGroup>
                <Button href="#contact">Discuter de votre projet</Button>
                <Button href="#liste" variant="link">
                  Voir les études de cas
                </Button>
              </ButtonGroup>
              <CertLine />
            </Stack>
            {/* Quatre cartes inclinees, une par etude de cas, a la place d'une photo. */}
            <ul className={s.deck} aria-label="Études de cas">
              {deck.map((c) => (
                <li key={c.slug} className={s.deckItem}>
                  <Link href={`/etudes-de-cas/${c.slug}`} className={s.deckCard}>
                    <span className={s.deckHead}>
                      {c.logo && <LogoTile src={c.logo.src} text={c.logo.text} bg={c.logo.bg} size={36} />}
                      <span className={s.deckName}>{c.client}</span>
                    </span>
                    <span className={s.deckMetric}>{c.metrics[0].value}</span>
                    <span className={s.deckLabel}>{c.metrics[0].label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ─────────────────────  LISTE  ───────────────────── */}
      <Section tone="paper" id="liste" className={s.listSection}>
      <ul className={s.indexList}>
        {ordered.map((c) => (
          <li key={c.slug} className={c.slug === FEATURED ? s.featured : undefined}>
            <Card
              href={`/etudes-de-cas/${c.slug}`}
              padding="lg"
              elevation="raised"
              className={s.indexCard}
            >
              <Stack direction="row" align="center" gap={3} wrap>
                {c.logo && <LogoTile src={c.logo.src} text={c.logo.text} bg={c.logo.bg} size={36} />}
                <Heading level={2} size="h4" className={s.client}>
                  {c.client}
                </Heading>
                <Badge>{c.kind ?? "Projet personnel"}</Badge>
              </Stack>
              <Heading level={3} size="h4">
                {c.title}
              </Heading>
              <Text size="small" tone="secondary" className={s.indexSummary}>
                {c.summary}
              </Text>
              <StatRow
                items={c.metrics}
                variant="grid"
                className={c.slug === FEATURED ? `${s.indexStats} ${s.featuredStats}` : s.indexStats}
              />
              <ButtonText className={s.indexCta}>Lire l&apos;étude de cas</ButtonText>
            </Card>
          </li>
        ))}
      </ul>
      </Section>
    </>
  );
}
