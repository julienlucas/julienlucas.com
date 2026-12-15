import type { Metadata } from "next";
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
  OfferCard,
  LogoTile,
  Section,
  Stack,
  StatRow,
  Text,
} from "@/app/components/ui/kit";
import { offerCards } from "@/app/content/home";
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
            {/* Les cinq cartes de l'accueil, compactes et inclinees, vers chaque etude de cas. */}
            <ul className={s.deck} aria-label="Études de cas">
              {offerCards.map((c) => (
                <li key={c.key} className={s.deckItem}>
                  <OfferCard card={c} compact />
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
