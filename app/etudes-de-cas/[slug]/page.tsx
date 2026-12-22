import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import {
  Accent,
  accentize,
  Badge,
  Button,
  ButtonGroup,
  Callout,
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
import BrandLogo, { type Brand } from "@/app/components/brand-logo";
import { caseStudies, getCaseStudy, otherProjects } from "../cases";
import { offerCards } from "@/app/content/home";
import s from "../case.module.css";
import { SmartImage } from "@/app/components/ui/smart-image";
import ShootingproShowcase from "@/app/components/ui/shootingpro-showcase";
import { ChatMock } from "../chat-mock";
import { ArrowRight } from "lucide-react";

/* Section « Autres projets » en bas des etudes de cas : masquee pour l'instant. */
const SHOW_RELATED = false;

/* Une rangee de « Autres projets » : vignette facultative (image ou panneau + logo). */
type RelatedItem = {
  name: string;
  desc: string;
  href: string;
  status?: string;
  cover?: { src: string; position?: string };
  panel?: string;
  brand?: Brand;
  logo?: { src?: string; text?: string; bg?: string };
};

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
    title: `${cs.client} - Étude de cas | Julien Lucas`,
    description: cs.summary,
  };
}

const sectionsBase = [
  { id: "contexte", label: "Contexte" },
  { id: "defi", label: "Le défi" },
  { id: "approche", label: "Les actions" },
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

  const sections = sectionsBase.map((sec) =>
    sec.id === "contexte" && cs.contextLabel ? { ...sec, label: cs.contextLabel } : sec,
  );

  // Image a droite du hero : capture mobile (phone) ou capture d'ecran (visual).
  const heroShot = !cs.phone && cs.visual ? cs.visual : null;
  const heroShowcase = !cs.phone && !heroShot && cs.showcase === "shootingpro";
  const heroChat = !cs.phone && !heroShot && !heroShowcase ? cs.chat : undefined;
  const sideImage = Boolean(cs.phone || heroShot || heroShowcase || heroChat);

  const facts = (
    <FactList
      className={sideImage ? s.factsGrid : undefined}
      items={cs.facts.map((f) => ({
        label: f.label,
        value:
          f.label === "Expertises" ? (
            <ul className={s.skills}>
              {f.value.split(" · ").map((skill) => (
                <li key={skill} className={s.skill}>
                  <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                    <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {skill}
                </li>
              ))}
            </ul>
          ) : (
            <TodoText>{f.value}</TodoText>
          ),
      }))}
    />
  );

  return (
    <>
      {/* ─────────────────────  HERO  ───────────────────── */}
      <Section tone="paper" reveal={false} className={s.hero}>
        <Button href="/etudes-de-cas" variant="link" arrow="back" className={s.back}>
          Toutes les études de cas
        </Button>

        <div
          className={
            cs.phone || heroChat
              ? `${s.heroGrid} ${s.heroGridPhone}`
              : heroShot || heroShowcase
                ? `${s.heroGrid} ${s.heroGridShot}`
                : s.heroGrid
          }
        >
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
              <Badge status={cs.statusTone ?? "live"} className={s.statusBadge}>{cs.status}</Badge>
            </Stack>
            <Heading level={1} size="h3" className={s.title}>
              {accentize(cs.title, cs.titleAccent)}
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
            {sideImage && facts}
          </Stack>

          {cs.phone ? (
            <figure className={s.phone}>
              <div className={s.phoneFrame}>
                <SmartImage src={cs.phone.src} alt={cs.phone.alt} sizes="340px" quality={85} priority />
              </div>
            </figure>
          ) : heroShot ? (
            <figure className={s.heroShot}>
              <SmartImage src={heroShot.src} alt={heroShot.alt} sizes="(max-width: 960px) 100vw, 45vw" quality={85} priority />
            </figure>
          ) : heroChat ? (
            <figure className={s.phone}>
              <div className={s.phoneFrame}>
                <ChatMock chat={heroChat} />
              </div>
            </figure>
          ) : heroShowcase ? (
            <div className={s.heroShowcase}>
              <ShootingproShowcase />
            </div>
          ) : (
            facts
          )}
        </div>

        <Label as="h2" className={s.metricsLabel}>
          Chiffres clés
        </Label>
        {/* Autant de colonnes que de chiffres (3 ou 4) : pas de case vide. */}
        <MetricGrid items={cs.metrics} columns={cs.metrics.length === 3 ? 3 : 4} />

        {cs.visual && !heroShot && (
          <figure className={s.visual}>
            <SmartImage src={cs.visual.src} alt={cs.visual.alt} sizes="(max-width: 1320px) 100vw, 1200px" quality={85} />
          </figure>
        )}
      </Section>

      {/* ─────────────────────  CORPS  ───────────────────── */}
      <Section tone="soft">
        <div className={s.layout}>
          <nav className={s.toc} aria-label="Sommaire">
            <Label className={s.tocLabel}>Sommaire</Label>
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
                {cs.contextLabel ? accentize(cs.contextLabel, "État des lieux") : <Accent>Contexte</Accent>}
              </Heading>
              {cs.context.map((p, i) => (
                <Text key={p} dropcap={i === 0}>
                  <TodoText>{p}</TodoText>
                </Text>
              ))}
            </section>

            <section id="defi" className={s.block}>
              <Heading level={2} size="h3">
                Le <Accent>défi</Accent>
              </Heading>
              <List items={cs.challenges.map((c) => <TodoText key={c}>{c}</TodoText>)} />
            </section>

            <section id="approche" className={s.block}>
              <Heading level={2} size="h3">
                Les <Accent>actions</Accent>
              </Heading>
              <div className={s.prose}>
                {cs.approach.map((a, i) => (
                  <Fragment key={a.lead}>
                    {a.image && (
                      <figure className={`${s.inlineShot} ${a.image.side === "left" ? s.shotLeft : s.shotRight}`}>
                        <div className={s.shotFrame}>
                          <SmartImage src={a.image.src} alt={a.image.alt} sizes="240px" quality={85} />
                        </div>
                        {a.image.caption && <figcaption className={s.shotCaption}>{a.image.caption}</figcaption>}
                      </figure>
                    )}
                    <Text>
                      <span className={s.actionNum} aria-hidden="true">{i + 1}</span>
                      <strong>{a.lead}</strong> <TodoText>{a.body}</TodoText>
                    </Text>
                  </Fragment>
                ))}
              </div>
            </section>

            <section id="resultats" className={s.block}>
              <Heading level={2} size="h3">
                <Accent>Résultats</Accent>
              </Heading>
              <List
                className={s.resultsList}
                marker="check"
                items={cs.results.map((r) => (
                  <Fragment key={r}>
                    {r.split(/\*\*(.+?)\*\*/g).map((part, i) =>
                      i % 2 ? <strong key={i}>{part}</strong> : <TodoText key={i}>{part}</TodoText>,
                    )}
                  </Fragment>
                ))}
              />
            </section>

            <Callout label="Ce que j'en retiens">
              <TodoText>{cs.takeaway}</TodoText>
            </Callout>

            <section id="stack" className={s.block}>
              <Heading level={2} size="h3">
                Stack <Accent>technique</Accent>
              </Heading>
              <TagList className={s.stackTags} items={cs.stack.map((t) => <TodoText key={t}>{t}</TodoText>)} />
            </section>

            <div className={s.author}>
              <SmartImage src="/julienlucas.jpeg" alt="Julien Lucas" sizes="64px" />
              <Stack gap={1}>
                <Label className={s.tocLabel}>Conçu et construit par</Label>
                <Heading level={3} size="h4">
                  Julien Lucas
                </Heading>
                <span className={s.studio}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img draggable={false} src="/logos/deepagentic.jpg" alt="" width={16} height={16} />
                  DeepAgenticAI
                </span>
                <Text size="small" tone="secondary">
                  AI Engineer · Fullstack
                </Text>
              </Stack>
            </div>
          </div>
        </div>
      </Section>

      {/* ─────────────────────  CTA  ───────────────────── */}

      {/* ─────────────────────  AUTRES PROJETS  ───────────────────── */}
      {/* Desactivee pour l'instant (pas supprimee) : repasser SHOW_RELATED a true pour la reafficher. */}
      {SHOW_RELATED && (
      <Section tone="paper">
        <Label as="h2" className={s.relatedLabel}>
          Autres projets
        </Label>
        <ul className={s.related}>
          {([
            ...caseStudies
              .filter((c) => c.slug !== cs.slug)
              .map((c): RelatedItem => {
                // Vignette : le visuel de la carte d'accueil (image, ou panneau de couleur + logo).
                const v = offerCards.find((o) => o.caseHref === `/etudes-de-cas/${c.slug}`);
                return {
                  name: c.client,
                  desc: c.summary,
                  href: `/etudes-de-cas/${c.slug}`,
                  status: c.status,
                  cover: v?.cover,
                  panel: v?.panel,
                  brand: c.brand,
                  logo: c.logo,
                };
              }),
            ...otherProjects,
          ] as RelatedItem[]).map((p) => (
            <li key={p.href}>
              <Link href={p.href}>
                <span
                  className={s.relatedThumb}
                  style={p.panel ? { background: p.panel } : undefined}
                  aria-hidden="true"
                >
                  {p.cover ? (
                    <SmartImage
                      src={p.cover.src}
                      alt=""
                      sizes="240px"
                      quality={80}
                      style={p.cover.position ? { objectPosition: p.cover.position } : undefined}
                    />
                  ) : p.brand ? (
                    // Sans image : le vrai logo de la marque (Closechat : son nom en serif).
                    <BrandLogo brand={p.brand} />
                  ) : p.logo ? (
                    <LogoTile src={p.logo.src} text={p.logo.text} bg={p.logo.bg} size={48} />
                  ) : null}
                </span>
                <span className={s.relatedBody}>
                  {p.status && <span className={s.relatedStatus}>{p.status}</span>}
                  <Heading level={3} size="h4" className={s.relatedTitle}>
                    {p.name}
                  </Heading>
                  <Text size="small" tone="secondary" className={s.relatedDesc}>
                    {p.desc}
                  </Text>
                </span>
                <span className={s.relatedArrow} aria-hidden="true">
                  <ArrowRight size="1em" strokeWidth={2} className="icon-arrow" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      )}
    </>
  );
}
