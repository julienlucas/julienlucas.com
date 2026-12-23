import type { Metadata } from "next";
import {
  Accent,
  Button,
  ButtonGroup,
  ButtonText,
  Card,
  CertLine,
  Eyebrow,
  Heading,
  OfferCard,
  Pill,
  LogoTile,
  Section,
  Stack,
  StatRow,
  Text,
} from "@/app/components/ui/kit";
import { offerCards } from "@/app/content/home";
import { caseStudies } from "./cases";
import s from "./case.module.css";
import { SmartImage } from "@/app/components/ui/smart-image";
import { PhoneThumb } from "@/app/components/ui/phone-thumb";
import BrandLogo from "@/app/components/brand-logo";

export const metadata: Metadata = {
  title: "Études de cas | Julien Lucas",
  description:
    "Des produits et systèmes IA mis en production : le contexte, l'approche, la stack et les résultats.",
};

/* Essai : la mission client seule sur sa rangee, en tete ; les projets personnels
   en dessous, deux par rangee. */
const isClient = (c: (typeof caseStudies)[number]) => c.kind === "Mission client";
const ordered = [...caseStudies.filter(isClient), ...caseStudies.filter((c) => !isClient(c))];

/* Le nom est deja dans la vignette : le titre perd son prefixe « Nom : ». */
const headline = (title: string, client: string) => {
  const rest = title.startsWith(`${client} : `) ? title.slice(client.length + 3) : title;
  return rest.charAt(0).toUpperCase() + rest.slice(1);
};

/* Visuel de chaque etude : celui de sa carte sur l'accueil (image ou panneau de couleur). */
const visualOf = (slug: string) => offerCards.find((o) => o.caseHref === `/etudes-de-cas/${slug}`);

export default function CaseStudiesPage() {
  return (
    <>
      {/* ─────────────────────  HERO (meme couverture que /methode)  ───────────────────── */}
      <Section tone="paper" spacing="none" width="full" reveal={false} className={s.cover}>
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
                <Button href="#contact">Prendre un rendez-vous</Button>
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
          <li key={c.slug} className={isClient(c) ? s.client : s.featured}>
            <Card
              href={`/etudes-de-cas/${c.slug}`}
              padding="lg"
              elevation="raised"
              className={s.indexCard}
            >
              {/* Vignette : image du projet (celle de sa carte d'accueil), nom et type dedans. */}
              {(() => {
                const v = visualOf(c.slug);
                return (
                  <div className={v?.chat ? `${s.thumb} ${s.thumbPhone}` : s.thumb} style={v?.panel ? { background: v.panel } : undefined}>
                    {v?.cover && (
                      <SmartImage
                        src={v.cover.src}
                        alt=""
                        sizes="(max-width: 960px) 100vw, 50vw"
                        quality={85}
                        style={v.cover.position ? { objectPosition: v.cover.position } : undefined}
                      />
                    )}
                    {v?.chat && <PhoneThumb />}
                    <span className={s.thumbKind}>
                      <Pill>{c.status}</Pill>
                    </span>
                    <span className={s.thumbName}>
                      {c.brand === "closechat" ? (
                        // Closechat : son logo, le nom sur fond vert.
                        <span role="img" aria-label={c.client}>
                          <BrandLogo brand="closechat" />
                        </span>
                      ) : (
                        <>
                          {c.logo && <LogoTile src={c.logo.src} text={c.logo.text} bg={c.logo.bg} size={36} />}
                          <Heading level={2} size="h4" className={s.thumbTitle}>
                            {c.client}
                          </Heading>
                        </>
                      )}
                    </span>
                  </div>
                );
              })()}
              <Heading level={3} size="h4" className={s.indexTitle}>
                {headline(c.title, c.client)}
              </Heading>
              <Text size="small" tone="secondary" className={s.indexSummary}>
                {c.summary}
              </Text>
              <StatRow
                items={c.metrics}
                variant="grid"
                className={s.indexStats}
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
