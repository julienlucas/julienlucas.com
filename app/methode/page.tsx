import type { Metadata } from "next";
import { Focus, Gauge, Layers } from "lucide-react";
import {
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
  MetaBar,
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
import { techLogos } from "@/app/content/logos";
import { commitments, faq, layers, offer, outcomes, steps } from "@/app/content/methode";
import s from "./page.module.css";

/* Une icone par temps : cadrer (viser), architecturer (couches), mesurer (jauge). */
const stepIcons = [
  <Focus key="cadrer" strokeWidth={1.6} />,
  <Layers key="architecturer" strokeWidth={1.6} />,
  <Gauge key="mesurer" strokeWidth={1.6} />,
];

export const metadata: Metadata = {
  title: "Méthode & mon offre — De l'idée IA au service en production | Julien Lucas",
  description:
    "Cadrer, architecturer, mesurer : une méthode en trois temps et un socle technique (agents, RAG, évaluation, intégration fullstack) pour faire passer un cas d'usage IA du prototype à la production.",
};

export default function MethodePage() {
  return (
    <>
      {/* ─────────────────────  HERO (meme cover que l'accueil)  ───────────────────── */}
      <Section tone="paper" spacing="none" width="full" className={s.cover}>
        <div className={s.coverGrid}>
          <MetaBar items={["Méthode IA & mon offre", "Julien Lucas · DeepAgenticAI"]} />

          <div className={s.stage}>
            <Stack gap={6} className={s.stageText}>
              <Heading level={1} size="h2" className={s.heroTitle}>
                D&apos;une idée IA à un service dont{" "}
                <span className={s.heroAccent}>vos utilisateurs se servent vraiment.</span>
              </Heading>
              <TagList size="md" items={["Cadrer", "Architecturer", "Mesurer"]} />
              <Text size="lead" tone="secondary" className={s.heroLead}>
                La plupart des projets IA meurent entre la démo et l&apos;usage
                réel. Voici comment je les fais passer de l&apos;un à
                l&apos;autre.
              </Text>
              <ButtonGroup>
                <Button href="#contact">Discuter de votre projet</Button>
                <Button href="#offre" variant="link">
                  Voir mon offre
                </Button>
              </ButtonGroup>
              <CertLine />
            </Stack>
            <Figure
              src="/jaimebien/IMG_7128.jpg"
              alt="Julien Lucas, hiver"
              ratio="4/5"
              caption="Julien Lucas · hiver 2025"
              captionInside
              captionAt="bottom-right"
              className={s.portrait}
            />
          </div>

          <MetaBar
            rule="top"
            items={[
              <a href="#methode" key="m">Ma méthode</a>,
              <a href="#socle" key="s">Le socle</a>,
              <a href="#engagements" key="e">Engagements</a>,
              <a href="#offre" key="o">Mon offre</a>,
              <a href="#faq" key="f">FAQ</a>,
            ]}
          />
        </div>
      </Section>

      {/* ─────────────────────  01. LA METHODE  ───────────────────── */}
      <Section tone="soft" watermark="01" watermarkAt="top" id="methode">
        <Eyebrow items={["Ma méthode", "Trois temps"]} />
        <div className={s.withMedia}>
          <div className={s.split}>
            <Heading level={2} size="h3" dot>
              Cadrer, architecturer, mesurer
            </Heading>
            <Text tone="secondary">
              Choisir le bon problème, construire la solution la plus simple qui
              le résout, puis prouver qu&apos;elle marche.
            </Text>
          </div>
          <Figure
            src="/jaimebien/IMG_7104.jpg"
            alt="Un doigt pointé vers l'horizon, au coucher du soleil"
            ratio="16/11"
            caption="Vaucluse · garder le cap"
            colorOnHover
          />
        </div>
        <Steps
          className={s.steps}
          items={steps.map((st, i) => ({ ...st, icon: stepIcons[i] }))}
        />
      </Section>

      {/* ─────────────────────  02. LE SOCLE  ───────────────────── */}
      <Section tone="paper" watermark="02" id="socle">
        <Eyebrow items={["Le socle", "Du cloud à l'usage"]} />
        <div className={s.split}>
          <Heading level={2} size="h3" dot>
            Cinq couches pour rendre l&apos;IA fonctionnelle et maîtrisée en production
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
                  <Heading level={3} size="h4">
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
      </Section>

      {/* ─────────────────────  CITATION  ───────────────────── */}
      <Section tone="deep">
        <figure className={s.quote}>
          <Figure src="/julienlucas-c.jpg" alt="Julien Lucas" ratio="4/5" className={s.quotePhoto} />
          <Stack gap={6}>
            <Text as="blockquote" size="lead" className={s.quoteText}>
              « Une IA ne crée de la valeur que le jour où elle tourne vraiment,
              avec un harnais développé autour de vos outils, vos
              données, vos règles métier et vos garde-fous. Elle devient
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

      {/* ─────────────────────  04. CE QUE CA CHANGE  ───────────────────── */}
      <Section tone="paper" watermark="04" id="ce-que-ca-change">
        <Eyebrow items={["Ce que ça change", "Pour vous"]} />
        <Heading level={2} size="h3" dot className={s.soloTitle}>
          Une IA sous contrôle, utile, durable
        </Heading>
        <div className={s.withMedia}>
          <List items={outcomes} marker="check" />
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
        <Eyebrow items={["Mon offre", "Une seule mission"]} />
        <div className={s.split}>
          <Heading level={2} size="h3" dot>
            De la stratégie à la plateforme en production
          </Heading>
          <Text tone="secondary">
            Conseil et développement dans une même mission, avec un seul
            interlocuteur du cadrage à la mise en production.
          </Text>
        </div>
        <OfferStack offers={[offer]} numbered={false} className={s.offer} />
        <Text size="small" tone="muted" className={s.offerNote}>
          Prix indicatif. Le prix ferme figure dans chaque proposition.
        </Text>
      </Section>

      {/* ─────────────────────  06. FAQ  ───────────────────── */}
      <Section tone="paper" watermark="06" watermarkAt="top" width="narrow" id="faq">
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

      <LogoMarquee title="Les technologies avec lesquelles je construis" rows={techLogos} />
    </>
  );
}
