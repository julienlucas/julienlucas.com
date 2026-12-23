import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Check, Focus, Gauge, Layers, Rocket } from "lucide-react";
import {
  Accent,
  CertLine,
  Accordion,
  Button,
  ButtonGroup,
  Card,
  Eyebrow,
  Figure,
  Heading,
  Highlight,
  Label,
  List,
  LogoMarquee,
  Num,
  OfferStack,
  Panel,
  Section,
  Stack,
  Steps,
  TagList,
  Text,
  TodoText,
} from "@/app/components/ui/kit";
import { SmartImage } from "@/app/components/ui/smart-image";
import { getCaseStudy } from "@/app/etudes-de-cas/cases";
import { techLogos } from "@/app/content/logos";
import { commitments, faq, layers, offer, outcomes, steps } from "@/app/content/methode";
import s from "./page.module.css";

/* Une icone par temps : cadrer (viser), architecturer (couches), mesurer (jauge), deployer (fusee). */
const stepIcons = [
  <Focus key="cadrer" strokeWidth={1.6} />,
  <Layers key="architecturer" strokeWidth={1.6} />,
  <Gauge key="mesurer" strokeWidth={1.6} />,
  <Rocket key="deployer" strokeWidth={1.6} />,
];

/* Etude de cas citee sous le socle : la mission client CVC. */
const cvc = getCaseStudy("cvc-assistant");

export const metadata: Metadata = {
  title: "Méthode & mon offre - De l'idée IA au service en production | Julien Lucas",
  description:
    "Cadrer, architecturer, mesurer, déployer : une méthode en quatre temps et un socle technique (agents, RAG, évaluation, intégration fullstack) pour faire passer un cas d'usage IA du prototype à la production.",
};

export default function MethodePage() {
  return (
    <>
      {/* ─────────────────────  HERO (meme cover que l'accueil)  ───────────────────── */}
      <Section tone="paper" spacing="none" width="full" reveal={false} className={s.cover}>
        <div className={s.coverGrid}>
          <div className={s.stage}>
            <Stack gap={6} className={s.stageText}>
              <span className={s.company}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img draggable={false} src="/logos/deepagentic.jpg" alt="" width={32} height={32} />
                DeepAgenticAI
              </span>
              <Eyebrow items={["Ma méthode en IA"]} className={s.heroEyebrow} />
              <Heading level={1} size="h2" className={s.heroTitle}>
                D&apos;une idée IA à un service dont vos utilisateurs{" "}
                <Accent>se servent vraiment.</Accent>
              </Heading>
              <Text size="lead" tone="secondary" className={s.heroLead}>
                La plupart des projets IA meurent entre la démo et l&apos;usage
                réel. Voici comment je les fais passer de l&apos;un à
                l&apos;autre.
              </Text>
              <ButtonGroup>
                <Button href="#contact">Prendre un rendez-vous conseil</Button>
                <Button href="#offre" variant="link">
                  Voir mon offre
                </Button>
              </ButtonGroup>
              <CertLine />
            </Stack>
            {/* Carte « premier echange », calquee sur le hero de the-intelligence-partners.com. */}
            <aside className={s.callCard}>
              <span className={s.callIcon} aria-hidden="true">
                <CalendarCheck size={20} strokeWidth={1.8} />
              </span>
              <h2 className={s.callTitle}>Diagnostic IA gratuit</h2>
              <p className={s.callText}>
                Un appel pour comprendre votre besoin, vos données et vos outils, et voir
                ce qu&apos;un système IA en production peut changer chez vous.
              </p>
              <ul className={s.callList}>
                <li>
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                  En visio, avec la personne qui construira
                </li>
                <li>
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                  Sans engagement
                </li>
                <li>
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                  Une première piste d&apos;architecture dès l&apos;échange
                </li>
              </ul>
              <a href="#contact" className={s.callButton}>
                Réserver un échange <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
            </aside>
          </div>
        </div>
      </Section>

      {/* ─────────────────────  01. LA METHODE  ───────────────────── */}
      <Section tone="soft" watermark="01" watermarkAt="top" id="methode">
        <Eyebrow items={["Ma méthode", "Quatre temps"]} />
        <div className={s.withMedia}>
          <div className={s.split}>
            <Heading level={2} size="h3" dot>
              Cadrer, architecturer, mesurer, <Accent>déployer</Accent>
            </Heading>
            <Text tone="secondary">
              Choisir le bon problème, construire la solution la plus simple qui
              le résout, prouver qu&apos;elle marche, puis la déployer en continu.
            </Text>
          </div>
          <Figure
            src="/jaimebien/IMG_7128.jpg"
            alt="Julien Lucas, hiver"
            ratio="16/11"
            caption="Julien Lucas · hiver 2025"
            colorOnHover
          />
        </div>
        <Steps
          className={s.steps}
          loop={{ from: 4, to: 2, label: "Amélioration continue" }}
          items={steps.map((st, i) => ({ ...st, icon: stepIcons[i] }))}
        />
      </Section>

      {/* ─────────────────────  02. LE SOCLE  ───────────────────── */}
      <Section tone="paper" watermark="02" id="socle">
        <Eyebrow items={["Le socle", "Du cloud à l'usage"]} />
        <div className={s.split}>
          <Heading level={2} size="h3" dot>
            Cinq couches pour rendre l&apos;IA fonctionnelle et <Accent>maîtrisée en production</Accent>
          </Heading>
          <Text tone="secondary">
            Un modèle seul ne fait pas un service. Chaque usage repose sur
            cinq couches, que je traite toutes.
          </Text>
        </div>

        <div className={s.stack}>
          <ol className={s.layers}>
            {layers.map((l) => (
              <Card as="li" elevation="outline" key={l.num} className={s.layer}>
                <Num value={Number(l.num)} size="lg" />
                <Stack gap={1}>
                  <Heading level={3} size="h4" className={s.layerTitle}>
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
                Évaluation en continu, sécurité &amp; gouvernance
              </Heading>
              <Text size="small" tone="secondary">
                Aucune mise en production sans mesure. Droits d&apos;accès,
                traçabilité, RGPD et contrôle humain sur chaque couche.
              </Text>
            </Stack>
          </Panel>
        </div>

        {cvc && (
          <Link href={`/etudes-de-cas/${cvc.slug}`} className={s.caseLink}>
            <span className={s.caseThumb}>
              <SmartImage src="/cvc.jpg" alt="" sizes="(max-width: 760px) 96px, 180px" />
            </span>
            <span className={s.caseHead}>
              <span className={s.caseLabel}>Exemple mission client</span>
              <span className={s.caseTitle}>{cvc.client}</span>
            </span>
            <span className={s.caseSummary}>{cvc.summary}</span>
            <span className={s.caseArrow} aria-hidden="true">
              <ArrowRight size="1em" strokeWidth={2} className="icon-arrow" />
            </span>
          </Link>
        )}
      </Section>

      {/* ─────────────────────  CITATION  ───────────────────── */}
      <Section tone="deep">
        <figure className={s.quote} data-reveal-group="curtain">
          <Figure src="/julienlucas-c.jpg" alt="Julien Lucas" ratio="4/5" className={s.quotePhoto} />
          <Stack gap={6}>
            <Text as="blockquote" size="lead" className={s.quoteText}>
              « Une IA ne crée de la valeur que le jour où elle tourne vraiment en production,
              avec un harnais développé autour de vos outils, vos
              données, vos règles métier, et avec vos garde-fous. Elle devient
              votre IA, taillée pour vous. Mon rôle :
              combler l&apos;écart entre le prototype et la production, et en
              assumer la responsabilité de bout en bout. »
            </Text>
            <Label as="figcaption">Julien Lucas · AI Engineer · Fondateur DeepAgenticAI</Label>
          </Stack>
        </figure>
      </Section>

      {/* ─────────────────────  03. ENGAGEMENTS  ───────────────────── */}
      <Section tone="mid" watermark="03" id="engagements">
        <Eyebrow items={["Mes engagements", "Le cadre"]} />
        <Heading level={2} size="h3" dot className={s.soloTitle}>
          <Accent>Un cadre clair</Accent>, avant même la première ligne de code
        </Heading>
        <div className={s.commitments}>
          {commitments.map((c, i) => (
            <Highlight
              key={c.title}
              label={`Engagement ${String(i + 1).padStart(2, "0")}`}
              className={s.commitment}
            >
              {c.title}
              <span className={s.commitmentBody}>
                <TodoText>{c.body}</TodoText>
              </span>
            </Highlight>
          ))}
        </div>
      </Section>

      {/* ─────────────────────  04. CE QUE CA CHANGE  ───────────────────── */}
      <Section tone="paper" watermark="04" id="ce-que-ca-change">
        <Eyebrow items={["Ce que ça change", "Pour vous"]} />
        <Heading level={2} size="h3" dot className={s.soloTitle}>
          Une IA sous contrôle, utile, et <Accent>durable</Accent>
        </Heading>
        <div className={s.withMedia}>
          <List items={outcomes} marker="check" className={s.outcomes} />
          <Figure
            src="/jaimebien/IMG_7164.jpg"
            alt="Lever de soleil sur une vallée dans la brume"
            ratio="16/11"
            caption="Avignon · lever du jour"
            colorOnHover
          />
        </div>
      </Section>

      {/* ─────────────────────  05. MON OFFRE  ───────────────────── */}
      <Section tone="soft" watermark="05" id="offre">
        <Eyebrow items={["Mon offre"]} />
        <div className={s.split}>
          <Heading level={2} size="h3" dot>
            De la stratégie à la plateforme en <Accent>production</Accent>
          </Heading>
          <Text tone="secondary">
            Conseil et développement dans une même mission, avec un seul
            interlocuteur du cadrage à la mise en production.
          </Text>
        </div>
        <OfferStack offers={[offer]} numbered={false} className={s.offer} />
        <Text size="small" tone="secondary" className={s.offerNote}>
          Prix indicatif. Le prix ferme figure dans chaque proposition.
        </Text>
      </Section>

      {/* ─────────────────────  06. FAQ  ───────────────────── */}
      <Section tone="paper" watermark="06" watermarkAt="top" width="narrow" id="faq">
        <Eyebrow items={["Questions fréquentes", "Avant d'échanger"]} />
        <Stack gap={5} className={s.faqHead}>
          <Heading level={2} size="h3" dot>
            Ce qu&apos;on me demande <Accent>avant</Accent> de commencer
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

      <LogoMarquee title="Les technologies avec lesquelles je construis" rows={techLogos} />
    </>
  );
}
