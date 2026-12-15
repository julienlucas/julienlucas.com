import type { Metadata } from "next";
import {
  Badge,
  ButtonText,
  Card,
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

export default function CaseStudiesPage() {
  return (
    <Section tone="paper">
      <Eyebrow items={["Études de cas", "En production"]} />
      <Stack gap={5}>
        <Heading level={1} dot className={s.indexTitle}>
          Études de cas
        </Heading>
        <Text size="lead" tone="secondary" className={`${s.lede} ${s.indexLede}`}>
          Des systèmes IA mis en production, racontés de bout en bout : le
          contexte, le défi, l&apos;approche, la stack et les résultats.
        </Text>
      </Stack>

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
                <Badge status={c.statusTone ?? "live"}>{c.status}</Badge>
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
  );
}
