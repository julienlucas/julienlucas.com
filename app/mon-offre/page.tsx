import type { Metadata } from "next";
import {
  Accent,
  Button,
  ButtonGroup,
  CertLine,
  CtaSection,
  Eyebrow,
  Heading,
  LogoMarquee,
  OfferStack,
  Section,
  Stack,
  Text,
} from "@/app/components/ui/kit";
import { techLogos } from "@/app/content/logos";
import { offers } from "@/app/content/offre";
import s from "./page.module.css";

export const metadata: Metadata = {
  title: "Mon offre — Cadrage, produit IA en production, suivi | Julien Lucas",
  description:
    "Trois offres pour passer d'une idée IA à un service en production : cadrage, construction et mise en production, puis suivi et évolution.",
};

export default function MonOffrePage() {
  return (
    <>
      {/* ─────────────────────  HERO  ───────────────────── */}
      <Section tone="paper" className={s.hero}>
        <Eyebrow items={[{ label: "Accueil", href: "/" }, "Mon offre"]} />
        <Stack gap={7}>
          <Heading level={1} size="h2" dot className={s.heroTitle}>
            Trois offres pour passer de l&apos;idée IA à la <Accent>production</Accent>
          </Heading>
          <Stack gap={5} className={s.heroBody}>
            <Text size="lead" tone="secondary" className={s.heroLead}>
              Cadrer le bon cas d&apos;usage, le construire et le mettre en
              production, puis le faire durer. Vous pouvez commencer par
              n&apos;importe laquelle des trois.
            </Text>
            <ButtonGroup>
              <Button href="/#contact">Discuter de votre projet</Button>
              <Button href="/methode" variant="link">
                Voir ma méthode
              </Button>
            </ButtonGroup>
            <CertLine />
          </Stack>
        </Stack>
      </Section>

      {/* ─────────────────────  OFFRES  ───────────────────── */}
      <Section tone="soft" id="offres">
        <OfferStack offers={offers} />
        <Text size="small" tone="muted" className={s.note}>
          Prix indicatifs. Le prix ferme figure dans chaque proposition.
        </Text>
      </Section>

      <CtaSection
        title={
          <>
            Vous ne savez pas par où <Accent>commencer</Accent>&nbsp;?
          </>
        }
        muted="Parlons-en."
        text="Décrivez-moi votre contexte : je vous dis quelle offre convient et ce qu'il faut pour aller jusqu'à la production."
        primary={{ label: "Planifier un échange", href: "/#contact" }}
        secondary={{ label: "Voir les études de cas", href: "/etudes-de-cas" }}
      />

      <LogoMarquee title="Les technologies avec lesquelles je construis" rows={techLogos} />
    </>
  );
}
