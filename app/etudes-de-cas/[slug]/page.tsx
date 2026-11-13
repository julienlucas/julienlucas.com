import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Badge,
  Button,
  ButtonGroup,
  Callout,
  CtaSection,
  FactList,
  Heading,
  Label,
  List,
  LogoTile,
  MetricGrid,
  Section,
  Stack,
  TagList,
  Text,
  TodoText,
} from "@/app/components/ui/kit";
import BrandLogo from "@/app/components/brand-logo";
import { caseStudies, getCaseStudy, otherProjects } from "../cases";
import s from "../case.module.css";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const cs = getCaseStudy((await params).slug);
  if (!cs) return {};
  return {
    title: `${cs.client} — Étude de cas | Julien Lucas`,
    description: cs.summary,
  };
}

const sections = [
  { id: "contexte", label: "Contexte" },
  { id: "defi", label: "Le défi" },
  { id: "approche", label: "Mon approche" },
  { id: "resultats", label: "Résultats" },
  { id: "stack", label: "Stack technique" },
];

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const cs = getCaseStudy((await params).slug);
  if (!cs) notFound();

  return (
    <>
      {/* ─────────────────────  HERO  ───────────────────── */}
      <Section tone="paper" className={s.hero}>
        <Button href="/etudes-de-cas" variant="link" arrow="back" className={s.back}>
          Toutes les études de cas
        </Button>

        <div className={s.heroGrid}>
          <Stack gap={5}>
            <Stack direction="row" align="center" gap={4} wrap>
              {cs.brand ? (
                <BrandLogo brand={cs.brand} />
              ) : (
                <>
                  {cs.logo && <LogoTile src={cs.logo.src} text={cs.logo.text} bg={cs.logo.bg} size={36} />}
                  <Heading level={3} size="h4" className={s.client}>
                    {cs.client}
                  </Heading>
                </>
              )}
              <Badge status={cs.statusTone ?? "live"}>{cs.status}</Badge>
            </Stack>
            <Heading level={1} size="h3" className={s.title}>
              {cs.title}
            </Heading>
            <Text size="lead" tone="secondary" className={s.lede}>
              <TodoText>{cs.lede}</TodoText>
            </Text>
            {cs.links && (
              <ButtonGroup>
                {cs.links.map((l) => (
                  <Button key={l.href} href={l.href} external variant="link">
                    {l.label}
                  </Button>
                ))}
              </ButtonGroup>
            )}
          </Stack>

          <FactList
            items={cs.facts.map((f) => ({
              label: f.label,
              value: <TodoText>{f.value}</TodoText>,
            }))}
          />
        </div>

        <Label as="h2" className={s.metricsLabel}>
          Chiffres clés
        </Label>
        <MetricGrid items={cs.metrics} columns={4} />

        {cs.visual && (
          <figure className={s.visual}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cs.visual.src}
              alt={cs.visual.alt}
              width={cs.visual.width}
              height={cs.visual.height}
            />
          </figure>
        )}
      </Section>

      {/* ─────────────────────  CORPS  ───────────────────── */}
      <Section tone="soft">
        <div className={s.layout}>
          <nav className={s.toc} aria-label="Sommaire">
            <Label>Sommaire</Label>
            <ol>
              {sections.map((sec, i) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {sec.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className={s.content}>
            <section id="contexte" className={s.block}>
              <Heading level={2} size="h3">
                Contexte
              </Heading>
              {cs.context.map((p, i) => (
                <Text key={p} dropcap={i === 0}>
                  <TodoText>{p}</TodoText>
                </Text>
              ))}
            </section>

            <section id="defi" className={s.block}>
              <Heading level={2} size="h3">
                Le défi
              </Heading>
              <List items={cs.challenges.map((c) => <TodoText key={c}>{c}</TodoText>)} />
            </section>

            <section id="approche" className={s.block}>
              <Heading level={2} size="h3">
                Mon approche
              </Heading>
              {cs.approach.map((a) => (
                <Text key={a.lead}>
                  <strong>{a.lead}</strong> <TodoText>{a.body}</TodoText>
                </Text>
              ))}
            </section>

            <section id="resultats" className={s.block}>
              <Heading level={2} size="h3">
                Résultats
              </Heading>
              <List
                marker="check"
                items={cs.results.map((r) => <TodoText key={r}>{r}</TodoText>)}
              />
            </section>

            <Callout label="Ce que j'en retiens">
              <TodoText>{cs.takeaway}</TodoText>
            </Callout>

            <section id="stack" className={s.block}>
              <Heading level={2} size="h3">
                Stack technique
              </Heading>
              <TagList items={cs.stack.map((t) => <TodoText key={t}>{t}</TodoText>)} />
            </section>

            <div className={s.author}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/julienlucas.jpeg" alt="Julien Lucas" width={64} height={64} />
              <Stack gap={1}>
                <Label>Conçu et construit par</Label>
                <Heading level={3} size="h4">
                  Julien Lucas
                </Heading>
                <Text size="small" tone="secondary">
                  AI Engineer · Fullstack
                </Text>
              </Stack>
            </div>
          </div>
        </div>
      </Section>

      {/* ─────────────────────  CTA  ───────────────────── */}
      <CtaSection
        title="Un besoin similaire ?"
        muted="Parlons-en."
        text="Agents, RAG, automatisation ou produit IA complet : je peux cadrer, construire et mettre en production le vôtre."
        primary={{ label: "Planifier un échange", href: "/#contact" }}
        secondary={{ label: "Voir mon approche", href: "/mon-approche" }}
      />

      {/* ─────────────────────  AUTRES PROJETS  ───────────────────── */}
      <Section tone="paper">
        <Label as="h2" className={s.relatedLabel}>
          Autres projets
        </Label>
        <ul className={s.related}>
          {[
            ...caseStudies
              .filter((c) => c.slug !== cs.slug)
              .map((c) => ({
                name: c.client,
                desc: c.summary,
                href: `/etudes-de-cas/${c.slug}`,
              })),
            ...otherProjects,
          ].map((p) => (
            <li key={p.href}>
              <Link href={p.href}>
                <Heading level={3} size="h4">
                  {p.name}
                </Heading>
                <Text size="small" tone="secondary">
                  {p.desc}
                </Text>
                <span className={s.relatedArrow} aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
