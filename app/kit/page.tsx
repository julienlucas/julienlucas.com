import type { Metadata } from "next";
import {
  Badge,
  Button,
  ButtonGroup,
  ButtonText,
  Callout,
  Card,
  CardGrid,
  CtaSection,
  Eyebrow,
  FactList,
  Highlight,
  Heading,
  Label,
  List,
  LogoMarquee,
  LogoTile,
  MetricGrid,
  Muted,
  Num,
  Panel,
  Section,
  Stack,
  StatRow,
  Tag,
  TagList,
  Text,
  type Tone,
} from "@/app/components/ui/kit";
import { clientLogos, techLogos } from "@/app/content/logos";
import s from "./page.module.css";

/* Reference visuelle du UI kit : chaque composant et chaque variante.
   Page non indexee, a consulter avant d'ajouter quoi que ce soit au site. */
export const metadata: Metadata = {
  title: "UI kit | Julien Lucas",
  robots: { index: false, follow: false },
};

const swatches = [
  ["--c-ink", "Encre"],
  ["--c-ink-2", "Encre 2"],
  ["--c-muted", "Discret"],
  ["--c-line", "Filet"],
  ["--c-line-strong", "Filet fort"],
  ["--c-paper", "Paper"],
  ["--c-paper-2", "Soft"],
  ["--c-deep", "Deep"],
  ["--c-accent", "Accent"],
  ["--c-accent-soft", "Accent doux"],
  ["--c-live", "Production"],
  ["--c-beta", "Bêta"],
];

const typeScale = [
  ["display", "Titre de page", 1],
  ["h2", "Titre de section", 2],
  ["h3", "Sous-section", 3],
  ["h4", "Titre de carte", 4],
] as const;

function Showcase({ tone }: { tone: Tone }) {
  return (
    <Section tone={tone} spacing="compact">
      <Stack gap={7}>
        <Eyebrow items={["Composants", `Fond ${tone}`]} />

        <Stack gap={4}>
          <Label>Boutons</Label>
          <ButtonGroup>
            <Button href="#">Primary</Button>
            <Button href="#" variant="secondary">
              Secondary
            </Button>
            <Button href="#" variant="link">
              Link
            </Button>
            <Button href="#" variant="link" arrow="back">
              Retour
            </Button>
            <ButtonText>ButtonText (non cliquable)</ButtonText>
          </ButtonGroup>
        </Stack>

        <Stack gap={4}>
          <Label>Badges et tags (fond transparent)</Label>
          <Stack direction="row" gap={3} wrap align="center">
            <Badge status="live">En production</Badge>
            <Badge status="beta">En bêta</Badge>
            <Badge status="paused">En pause</Badge>
            <Badge>Neutre</Badge>
            <Tag>Tag sm</Tag>
            <Tag size="md">Tag md</Tag>
          </Stack>
          <TagList items={["FastAPI", "Next.js", "pgvector", "LangGraph"]} />
        </Stack>

        <Stack gap={4}>
          <Label>Titres et texte</Label>
          <Heading level={2} dot>
            Titre de section <Muted>avec suite en gris</Muted>
          </Heading>
          <Text size="lead" tone="secondary">
            Texte lead, secondaire. <strong>Mot en gras.</strong>
          </Text>
          <Text>Texte courant, ton par défaut.</Text>
          <Text size="small" tone="muted">
            Petit texte, discret.
          </Text>
        </Stack>

        <Stack gap={4}>
          <Label>Cartes</Label>
          <CardGrid columns={3}>
            {[1, 2, 3].map((n) => (
              <Card key={n} padding="lg">
                <Num value={n} />
                <Heading level={3} size="h4">
                  Carte en grille
                </Heading>
                <Text size="small" tone="secondary">
                  Cartes collées, séparées par un filet.
                </Text>
              </Card>
            ))}
          </CardGrid>
          <div className={s.cols2}>
            <Card elevation="raised">
              <Heading level={3} size="h4">
                Carte surélevée
              </Heading>
              <Text size="small" tone="secondary">
                elevation=&quot;raised&quot;
              </Text>
            </Card>
            <Card elevation="outline">
              <Heading level={3} size="h4">
                Carte contour
              </Heading>
              <Text size="small" tone="secondary">
                elevation=&quot;outline&quot; : fond transparent
              </Text>
            </Card>
            <Card href="#" elevation="raised">
              <Heading level={3} size="h4">
                Carte cliquable
              </Heading>
              <ButtonText>Lire</ButtonText>
            </Card>
          </div>
        </Stack>

        <Stack gap={4}>
          <Label>Chiffres clés</Label>
          <MetricGrid
            items={[
              { value: "88,1 %", label: "bonnes réponses" },
              { value: "300 / jour", label: "emails envoyés" },
              { value: "12 000", label: "pages indexées" },
              { value: "1", label: "personne" },
            ]}
          />
        </Stack>

        <div className={s.cols2}>
          <Stack gap={4}>
            <Label>StatRow (chiffres en ligne)</Label>
            <StatRow
              items={[
                { value: "Flux 1", label: "Fine-tuné en LoRA" },
                { value: "2025", label: "Premier produit IA" },
              ]}
            />
          </Stack>
          <Stack gap={4}>
            <Label>Highlight</Label>
            <Highlight label="Pour qui est-ce">Les fondateurs, équipes B2B et indépendants</Highlight>
          </Stack>
        </div>

        <div className={s.cols2}>
          <Stack gap={4}>
            <Label>Listes</Label>
            <List items={["Liste à tirets", "Deuxième élément"]} />
            <List marker="check" items={["Liste à coches", "Deuxième élément"]} />
          </Stack>
          <Stack gap={4}>
            <Label>Fiche</Label>
            <FactList
              items={[
                { label: "Rôle", value: "Fondateur" },
                { label: "Période", value: "2025 – en cours" },
              ]}
            />
          </Stack>
        </div>

        <div className={s.cols2}>
          <Callout label="Callout">Une phrase à retenir, dans un panneau accent.</Callout>
          <Panel tone="deep">
            <Stack gap={3}>
              <Label>Panel deep</Label>
              <Heading level={3} size="h4">
                Bloc sombre
              </Heading>
            </Stack>
          </Panel>
        </div>

        <Stack gap={4}>
          <Label>Tuiles de logo</Label>
          <Stack direction="row" gap={3} align="center">
            <LogoTile src="/prospable.png" bg="#1F21D5" />
            <LogoTile src="/logos/agentic-search.png" bg="#ED3108" />
            <LogoTile src="/shootingpro.png" fill={0.875} invert />
            <LogoTile src="/prospable.png" bg="#1F21D5" size={36} />
          </Stack>
        </Stack>
      </Stack>
    </Section>
  );
}

export default function KitPage() {
  return (
    <>
      <Section tone="paper" reveal={false}>
        <Eyebrow items={["UI kit", "Référence"]} />
        <Stack gap={7}>
          <Heading level={1} dot>
            UI kit
          </Heading>
          <Text size="lead" tone="secondary" className="kit-measure-text">
            Tous les composants du site et leurs variantes. Une page compose ces
            composants : elle n&apos;écrit pas de style visuel, seulement sa mise
            en page. Source : <code>app/components/ui/</code>.
          </Text>

          <Stack gap={4}>
            <Label>Couleurs</Label>
            <div className={s.swatches}>
              {swatches.map(([v, name]) => (
                <div key={v} className={s.swatch}>
                  <span style={{ background: `var(${v})` }} />
                  <Text size="small">{name}</Text>
                  <code>{v}</code>
                </div>
              ))}
            </div>
          </Stack>

          <Stack gap={4}>
            <Label>Échelle typographique</Label>
            {typeScale.map(([size, name, level]) => (
              <div key={size} className={s.typeRow}>
                <code>{size}</code>
                <Heading level={level} size={size}>
                  {name}
                </Heading>
              </div>
            ))}
            {(["lead", "body", "small"] as const).map((size) => (
              <div key={size} className={s.typeRow}>
                <code>{size}</code>
                <Text size={size}>Texte {size} : le socle qui rend l&apos;IA industrialisable.</Text>
              </div>
            ))}
            <div className={s.typeRow}>
              <code>label</code>
              <Label>Libellé mono en petites capitales</Label>
            </div>
          </Stack>
        </Stack>
      </Section>

      <Showcase tone="paper" />
      <Showcase tone="soft" />
      <Showcase tone="deep" />

      <CtaSection
        title="CtaSection :"
        muted="fin de page."
        text="Section d'appel à l'action réutilisable : un titre, un texte, un bouton principal et un lien."
        primary={{ label: "Action principale", href: "#" }}
        secondary={{ label: "Lien secondaire", href: "#" }}
      />

      <LogoMarquee title="LogoMarquee · size sm (technos, 40px)" rows={techLogos} />
      <LogoMarquee title="LogoMarquee · size lg (références, 56px)" rows={clientLogos} size="lg" duration={50} />
    </>
  );
}
