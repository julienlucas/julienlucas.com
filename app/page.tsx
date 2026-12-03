import { Linkedin, Mail, Phone } from "lucide-react";
import {
  Badge,
  Button,
  ButtonGroup,
  Card,
  Eyebrow,
  Highlight,
  Figure,
  Heading,
  Label,
  LinkRows,
  LogoMarquee,
  LogoTile,
  MetaBar,
  Muted,
  Num,
  Panel,
  Section,
  Shot,
  Stack,
  StatRow,
  TagList,
  Text,
  Timeline,
} from "@/app/components/ui/kit";
import BrandLogo from "@/app/components/brand-logo";
import ContactForm from "@/app/components/ui/contact-form";
import ShootingproShowcase from "@/app/components/ui/shootingpro-showcase";
import YoutubeFeed from "@/app/components/ui/youtube-feed";
import { clientLogos } from "@/app/content/logos";
import { careerTimeline, certifications, pocs, products } from "@/app/content/home";
import s from "./home.module.css";

const statusLabel = { live: "En prod", beta: "Bêta", paused: "En pause" } as const;

const channels = [
  {
    href: "https://www.linkedin.com/in/julien-lucas-jl/",
    external: true,
    Icon: Linkedin,
    channel: "LinkedIn",
    value: "in/julien-lucas-jl",
    note: "13K+ abonnés. Le plus simple pour engager la conversation.",
    primary: true,
  },
  {
    href: "mailto:contact@julienlucas.com",
    Icon: Mail,
    channel: "Email",
    value: "contact@julienlucas.com",
    note: "Pour un contexte détaillé, un cahier des charges.",
  },
  {
    href: "tel:+33676095805",
    Icon: Phone,
    channel: "Téléphone pro",
    value: "06 76 09 58 05",
  },
];

export default function Home() {
  return (
    <>
      {/* ─────────────────────  COVER  ───────────────────── */}
      <Section tone="paper" spacing="none" width="full" id="cover" className={s.cover}>
        <div className={s.coverGrid}>
          <MetaBar items={["Fullstack / AI Engineer / Forward Deployed Engineer", "Avignon, France"]} />

          <div className={s.stage}>
            <Stack gap={6} className={s.stageText}>
              <Heading level={1} size="hero" className={s.name}>
                <span>Julien</span>
                <span className={s.nameAccent}>Lucas.</span>
              </Heading>
              <span className={s.company}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logos/deepagentic.png" alt="" width={32} height={32} />
                DeepAgentic
              </span>
              <TagList size="md" items={["IA appliquée", "Fullstack", "Agents IA et RAG"]} />
              <Text size="lead" tone="secondary" className={s.tagline}>
                Cinq ans d&apos;ingénierie front/fullstack en startups/scaleups.
                Aujourd&apos;hui je construis des{" "}
                <strong>
                  systèmes IA de la R&amp;D, jusqu&apos;à la prod et à
                  l&apos;échelle
                </strong>
                . Quatre systèmes IA en production déjà.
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
              className={s.portrait}
            />
          </div>

          <MetaBar
            rule="top"
            items={[
              <Badge status="live" key="a">
                Disponible · Freelance ou CDI
              </Badge>,
              "Basé à Avignon · Sur site 2-3 j/semaine : Aix, Marseille, Montpellier, Lyon, Paris",
              "Faites défiler ↓",
            ]}
          />
        </div>
      </Section>

      {/* ─────────────────  I. AUJOURD'HUI  ───────────────── */}
      <Section tone="soft" watermark="01" id="aujourdhui">
        <Eyebrow items={["Partie I", "Aujourd'hui"]} />
        <div className={s.split}>
          {/* Deux lignes fixes : le retour a la ligne est impose, jamais automatique. */}
          <Heading level={2} dot className={s.nowrap}>
            Ce que j&apos;ai
            <br />
            construit
          </Heading>
          <Text tone="secondary">
            Quatre produits IA en production construits de bout en bout seul.
            À côté, j&apos;accompagne en freelance des équipes qui veulent
            construire un système IA en prod : agents, RAG, fine-tuning.
          </Text>
        </div>

        <Label className={s.groupLabel}>Mes produits en prod</Label>
        <ul className={s.projectRow}>
          {products.map((p) => (
            <li key={p.id}>
              <Card href={`#${p.id}`} elevation="raised" className={s.projectCard}>
                <span className={s.projectTop}>
                  <LogoTile {...p.tile} />
                  <span className={s.projectArrow} aria-hidden="true">
                    ↗
                  </span>
                </span>
                <Heading level={3} size="h4">
                  {p.name}
                </Heading>
                <Text size="small" tone="secondary">
                  {p.card.sub}
                </Text>
                <Label className={s.projectDesc}>{p.card.desc}</Label>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* ─────────────────  II. PRODUITS  ───────────────── */}
      <Section tone="paper" watermark="02" watermarkAt="top" id="mes-produits">
        <Eyebrow items={["Partie II", "Mes produits"]} />
        <Stack gap={5} className={s.productsHead}>
          <Heading level={2} dot>
            Quatre produits IA développés
          </Heading>
          <Text tone="secondary" className="kit-measure-text">
            Chacun est parti d&apos;un problème que j&apos;avais sous les yeux —
            modèle, back, front, paiement, monitoring. Construits seul, de bout
            en bout.
          </Text>
        </Stack>

        {products.map((p, i) => (
          <article key={p.id} id={p.id} className={i % 2 ? `${s.product} ${s.productReversed}` : s.product}>
            <Stack gap={5} className={s.productMeta}>
              <Stack direction="row" align="center" gap={3}>
                <Num value={i + 1} />
                <Label>{p.tag}</Label>
              </Stack>
              {p.brand && <BrandLogo brand={p.brand} />}
              <Heading level={3} size="h3">
                {p.title}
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
              <Highlight label="Pour qui">{p.audience}</Highlight>
              <StatRow items={p.stats} className={s.productStats} />
              <ButtonGroup>
                <Button href={p.site.href} external>
                  {p.site.label}
                </Button>
                {p.caseStudy && (
                  <Button href={p.caseStudy} variant="link">
                    Lire l&apos;étude de cas
                  </Button>
                )}
              </ButtonGroup>
            </Stack>

            <div className={s.productVisual}>
              {p.visual.kind === "shot" && (
                <Shot src={p.visual.src} alt={p.visual.alt} width={p.visual.width} height={p.visual.height} />
              )}
              {p.visual.kind === "showcase" && <ShootingproShowcase />}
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
      <Section tone="black" spacing="none" width="full" watermark="03" id="parcours">
        <div className={s.bleed}>
          <Figure
            src="/jaimebien/IMG_7128.jpg"
            alt="Julien, hiver"
            ratio="fill"
            caption="2025 · entre deux sessions de Claude"
            captionInside
            className={s.bleedImg}
          />
          <Stack gap={6} className={s.bleedText}>
            <Eyebrow items={["Partie III", "Mon parcours"]} className={s.flush} />
            <Heading level={2}>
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

      <LogoMarquee
        id="references"
        title="Ils m'avaient fait confiance comme développeur"
        rows={clientLogos}
        size="lg"
        duration={50}
      />

      {/* ─────────────────  IV. CERTIFICATIONS  ───────────────── */}
      <Section tone="mid" watermark="04" id="certifications">
        <div className={s.certGrid}>
          <Figure
            src="/jaimebien/IMG_7181.jpg"
            alt="Vue dégagée, fin de journée"
            ratio="16/11"
            caption="1 an de fondamentaux IA · 2 certifications"
          />
          <Stack gap={5}>
            <Eyebrow items={["Partie IV", "Mes certifications"]} className={s.flush} />
            <Heading level={2} className={s.certTitle}>
              Certifications IA
            </Heading>
            <Text size="lead" tone="secondary">
              J&apos;ai eu envie d&apos;aller plus loin que l&apos;ingénierie
              logicielle. Parce qu&apos;on ne construit pas en confiance en IA ce
              qu&apos;on ne comprend pas.
            </Text>
            <Stack gap={5}>
              {certifications.map((c) => (
                <article key={c.title} className={s.cert}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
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
                      {c.title} <span aria-hidden="true">↗</span>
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
      <Section tone="soft" watermark="05" watermarkAt="bottom" id="pocs">
        <Eyebrow items={["Partie V", "POC"]} />
        <Heading level={2} dot>
          Proof of Concept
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
      <Section tone="paper" watermark="06" id="youtube">
        <Eyebrow items={["Partie VI", "Sur YouTube"]} />
        <Stack gap={7}>
          <Heading level={2} className="kit-measure-title">
            J&apos;ai vulgarisé sur YouTube, <Muted>12 000 abonnés</Muted>
          </Heading>
          <YoutubeFeed />
          <ButtonGroup>
            <Button href="https://www.youtube.com/@JulienLucas" external variant="link">
              S&apos;abonner à la chaîne
            </Button>
          </ButtonGroup>
        </Stack>
      </Section>

      {/* ─────────────────  VII. CONTACT  ───────────────── */}
      <Section tone="deep" watermark="07" id="contact">
        <Eyebrow items={["Partie VII", "Me contacter"]} />
        <Heading level={2} className="kit-measure-title">
          Un problème à résoudre&nbsp;? <Muted>Parlons-en.</Muted>
        </Heading>

        <div className={s.contactGrid}>
          <Stack gap={5}>
            <Label>Ingénieur IA · Freelance ou CDI · Disponible</Label>
            <Text size="lead" tone="secondary">
              Donnez-moi votre contexte ou votre prototype à industrialiser, je
              gère toute la chaîne (R&amp;D et cadrage, prototypage,
              industrialisation, évaluation et mesure des coûts de l&apos;IA, et
              scaling).
            </Text>
            <ul className={s.channels}>
              {channels.map(({ Icon, ...c }) => (
                <li key={c.href}>
                  <Card
                    href={c.href}
                    external={c.external}
                    className={c.primary ? `${s.channel} ${s.channelPrimary}` : s.channel}
                  >
                    <span className={s.channelIcon}>
                      <Icon size={17} strokeWidth={1.9} />
                    </span>
                    <span className={s.channelBody}>
                      <Label>{c.channel}</Label>
                      <Heading level={3} size="h4" className={s.channelValue}>
                        {c.value}
                      </Heading>
                      {c.note && (
                        <Text size="small" tone="muted" as="span">
                          {c.note}
                        </Text>
                      )}
                    </span>
                    <span className={s.channelArrow} aria-hidden="true">
                      ↗
                    </span>
                  </Card>
                </li>
              ))}
            </ul>
          </Stack>
          <Card padding="lg">
            <Label>Ou écrivez-moi ici</Label>
            <ContactForm />
          </Card>
        </div>
      </Section>
    </>
  );
}
