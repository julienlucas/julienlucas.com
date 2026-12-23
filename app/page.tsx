import {
  Accent,
  accentize,
  Badge,
  Button,
  ButtonGroup,
  Eyebrow,
  Highlight,
  Figure,
  Heading,
  Label,
  LinkRows,
  MetaBar,
  Muted,
  Num,
  OfferCard,
  Panel,
  PillList,
  Section,
  Shot,
  Stack,
  StatRow,
  Text,
  Timeline,
} from "@/app/components/ui/kit";
import BrandLogo from "@/app/components/brand-logo";
import ShootingproShowcase from "@/app/components/ui/shootingpro-showcase";
import PhoneChat from "@/app/components/ui/phone-chat";
import YoutubeFeed from "@/app/components/ui/youtube-feed";
import { careerTimeline, certifications, offerCards, pocs, products } from "@/app/content/home";
import { getCaseStudy } from "@/app/etudes-de-cas/cases";
import s from "./home.module.css";
import { ArrowUpRight } from "lucide-react";

const statusLabel = { live: "En prod", beta: "Bêta", paused: "En pause" } as const;
/* Conversation WhatsApp partagee avec le hero de l'etude de cas. */
const closechat = getCaseStudy("closechat");

export default function Home() {
  return (
    <>
      {/* ─────────────────────  COVER  ───────────────────── */}
      <Section tone="paper" spacing="none" width="full" reveal={false} id="cover" className={s.cover}>
        <div className={s.coverGrid}>
          <MetaBar items={["Fullstack / AI Engineer", "Avignon, France"]} />

          <div className={s.stage}>
            <Stack gap={6} className={s.stageText}>
              <Heading level={1} size="hero" className={s.name}>
                <span>Julien</span>
                <span className={s.nameAccent}>
                  <em>Lucas.</em>
                </span>
              </Heading>
              <span className={s.company}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img draggable={false} src="/logos/deepagentic.jpg" alt="" width={32} height={32} />
                DeepAgentic
              </span>
              <PillList variant="outline" items={["IA appliquée", "Fullstack", "Spécialisé agents IA et RAG"]} />
              <Text size="lead" tone="secondary" className={s.tagline}>
                Cinq ans d&apos;ingénierie front/fullstack en startups et scaleups.
                Aujourd&apos;hui je construis des systèmes IA de la R&amp;D,
                jusqu&apos;à la prod et à l&apos;échelle. Cinq systèmes IA en production déjà.
              </Text>
              <ButtonGroup>
                <Button href="#contact">Discuter d&apos;un projet</Button>
              </ButtonGroup>
            </Stack>
            <Figure
              src="/julienlucas-c.jpg"
              alt="Julien Lucas, Avignon, 2026"
              ratio="4/5"
              caption="Julien Lucas · salut maman"
              captionInside
              captionAt="bottom-right"
              priority
              sizes="(max-width: 960px) 100vw, 40vw"
              className={s.portrait}
            />
          </div>

          <MetaBar
            rule="top"
            items={[
              "Basé à Avignon · Aix-en-Provence, Marseille, Montpellier, Lyon, Paris",
              "Faites défiler ↓",
            ]}
          />
        </div>
      </Section>

      {/* ─────────────────  I. MES PRODUITS IA  ───────────────── */}
      <Section tone="soft" spacing="none" id="aujourdhui" className={s.offers}>
        <ul className={s.offerGrid} data-reveal-group>
          {offerCards.map((c) => (
            <li key={c.key}>
              <OfferCard card={c} />
            </li>
          ))}
        </ul>
      </Section>

      {/* ─────────────────  II. PRODUITS  ───────────────── */}
      <Section tone="paper" watermark="01" watermarkAt="top" id="mes-produits">
        <Eyebrow items={["Partie I", "Mes produits"]} />
        <Stack gap={5} className={s.productsHead}>
          <Heading level={2} dot>
            Cinq produits IA <Accent>développés</Accent>
          </Heading>
          <Text tone="secondary" className="kit-measure-text">
            Mes projets personnels et missions clients — système IA, back, front, paiement, évaluation de confiance IA aux points
            clés. Construits seul, de bout en bout.
          </Text>
        </Stack>

        {products.map((p, i) => (
          <article key={p.id} id={p.id} data-reveal-group className={i % 2 ? `${s.product} ${s.productReversed}` : s.product}>
            <Stack gap={5} className={s.productMeta} data-reveal-group>
              <Stack direction="row" align="center" gap={3} className={s.productTag}>
                <Num value={i + 1} />
                <Label>{p.tag}</Label>
              </Stack>
              {p.brand && <span className={s.productLogo}><BrandLogo brand={p.brand} /></span>}
              <Heading level={3} size="h3" className={s.productTitle}>
                {accentize(p.title, p.titleAccent)}
              </Heading>
              <Text tone="secondary" className={s.productTagline}>
                {p.taglineStrong ? (
                  <>
                    {p.taglineStrong[0]}
                    <strong>{p.taglineStrong[1]}</strong>
                    {p.taglineStrong[2]}
                  </>
                ) : (
                  p.tagline
                )}
              </Text>
              <Highlight label="Pour qui est-ce" className={s.audience}>
                {p.audience}
              </Highlight>
              <StatRow items={p.stats} className={s.productStats} />
              <ButtonGroup>
                <Button href={p.caseStudy}>Voir l&apos;étude de cas</Button>
                {p.site && (
                  <Button href={p.site.href} external variant="link">
                    {p.site.label}
                  </Button>
                )}
              </ButtonGroup>
            </Stack>

            <div className={s.productVisual} data-reveal-skip={p.visual.kind === "chat" ? "" : undefined}>
              {p.visual.kind === "shot" && (
                <Shot
                  src={p.visual.src}
                  alt={p.visual.alt}
                  width={p.visual.width}
                  height={p.visual.height}
                  ratio={p.visual.ratio}
                />
              )}
              {p.visual.kind === "showcase" && <ShootingproShowcase />}
              {/* Le telephone gere sa propre apparition (PhoneChat). */}
              {p.visual.kind === "chat" && closechat?.chat && <PhoneChat chat={closechat.chat} />}
              {p.visual.kind === "panel" && (
                <Panel tone="accent" className={s.productPanel}>
                  <Label>
                    Produit {String(i + 1).padStart(2, "0")} · {p.visual.year}
                  </Label>
                  <Heading level={4} size="h3">
                    {p.name}.co
                  </Heading>
                  <Badge status={p.card.status}>{statusLabel[p.card.status]}</Badge>
                </Panel>
              )}
            </div>
          </article>
        ))}
      </Section>

      {/* ─────────────────  III. PARCOURS  ───────────────── */}
      <Section tone="black" spacing="none" width="full" watermark="02" id="parcours">
        <div className={s.bleed}>
          <Figure
            src="/jaimebien/IMG_7128-nb.jpg"
            monochrome
            alt="Julien, hiver"
            ratio="fill"
            caption="2025 · entre deux sessions de Claude"
            captionInside
            className={s.bleedImg}
          />
          <Stack gap={6} className={s.bleedText}>
            <Eyebrow items={["Partie II", "Mon parcours"]} className={s.flush} />
            <Heading level={2} className={s.parcoursTitle}>
              Cinq startups et scaleups.{" "}
              <Muted>Intérim disruptée, telecom, épargne, e-learning</Muted>
            </Heading>
            <Text tone="secondary">
              Avant de passer à l&apos;IA j&apos;ai été développeur
              front/fullstack dont cinq ans en startups et scaleups.
            </Text>
            <Timeline groups={careerTimeline} />
          </Stack>
        </div>
      </Section>

      {/* ─────────────────  IV. CERTIFICATIONS  ───────────────── */}
      <Section tone="mid" watermark="03" id="certifications">
        <div className={s.certGrid}>
          <Figure
            src="/julienlucas-c.jpg"
            alt="Julien Lucas"
            ratio="16/11"
            caption="1 an de fondamentaux IA · 2 certifications"
          />
          <Stack gap={5}>
            <Eyebrow items={["Partie III", "Mes certifications"]} className={s.flush} />
            <Heading level={2} className={`${s.certTitle} ${s.parcoursTitle}`}>
              Certifications <Accent>IA</Accent>
            </Heading>
            <Text tone="secondary">
              En 2025, j&apos;ai eu envie d&apos;aller plus loin que l&apos;ingénierie
              logicielle. Parce qu&apos;on ne construit pas en confiance en IA ce
              qu&apos;on ne comprend pas.
            </Text>
            <Stack gap={5}>
              {certifications.map((c) => (
                <article key={c.title} className={s.cert}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img draggable={false}
                    src={c.logo.src}
                    alt={c.logo.alt}
                    className={s.certLogo}
                    style={c.logo.width ? { width: c.logo.width } : { height: c.logo.height }}
                  />
                  <div className={s.certHead}>
                    <Label>{c.org}</Label>
                    <Text size="small" tone="muted" as="span">
                      {c.date}
                    </Text>
                  </div>
                  <Heading level={3} size="h4">
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className={s.certLink}>
                      {c.title} <ArrowUpRight size="1em" strokeWidth={2} className="icon-arrow" aria-hidden="true" />
                    </a>
                  </Heading>
                  <Text size="small" tone="secondary">
                    {c.body}
                  </Text>
                </article>
              ))}
            </Stack>
          </Stack>
        </div>
      </Section>

      {/* ─────────────────  V. POC  ───────────────── */}
      <Section tone="soft" watermark="04" watermarkAt="bottom" id="pocs">
        <Eyebrow items={["Partie IV", "POC"]} />
        <Heading level={2} dot>
          Proof of <Accent>Concept</Accent>
        </Heading>
        <div className={s.pocGrid}>
          <LinkRows
            items={pocs.map((p) => ({
              href: p.href,
              external: true,
              label: p.label,
              title: p.title,
              meta: p.meta,
              aside: {
                label: "Voir sur GitHub",
                href: p.github,
                ariaLabel: `Voir sur GitHub — ${p.title}`,
              },
            }))}
          />
          <Figure
            src="/jaimebien/IMG_7160.jpg"
            alt="Coucher de soleil dans le Vaucluse"
            ratio="3/4"
            caption="Vaucluse · fin 2024"
            colorOnHover
            className={s.pocMedia}
          />
        </div>
      </Section>

      {/* ─────────────────  VI. YOUTUBE  ───────────────── */}
      <Section tone="paper" watermark="05" id="youtube">
        <Eyebrow items={["Partie V", "Sur YouTube (en pause)"]} />
        <Stack gap={7}>
          <Heading level={2} className={`kit-measure-title ${s.parcoursTitle}`}>
            J&apos;ai vulgarisé sur YouTube, <Muted>12 000 abonnés</Muted>
          </Heading>
          <YoutubeFeed />
          <ButtonGroup>
            <Button href="https://www.youtube.com/@JulienLucas" external variant="link">
              Voir la chaîne
            </Button>
          </ButtonGroup>
        </Stack>
      </Section>
    </>
  );
}
