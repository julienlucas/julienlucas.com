import type { ReactNode } from "react";
import { Button, ButtonGroup } from "./button";
import { Section } from "./section";
import { Stack } from "./stack";
import { Heading, Muted, Text } from "./typography";

interface Action {
  label: string;
  href: string;
  external?: boolean;
}

interface CtaSectionProps {
  title: ReactNode;
  /** Fin du titre, en gris : « Parlons-en. » */
  muted?: ReactNode;
  text: ReactNode;
  primary: Action;
  secondary?: Action;
}

/* Typographie francaise : l'espace avant ? ! : ; est insecable, sinon la
   ponctuation peut passer seule a la ligne. */
const nbsp = (node: ReactNode) =>
  typeof node === "string" ? node.replace(/ ([?!:;])/g, "\u00a0$1") : node;

/** Section d'appel a l'action de fin de page : fond sombre, un bouton principal, un lien. */
export function CtaSection({ title, muted, text, primary, secondary }: CtaSectionProps) {
  return (
    <Section tone="deep">
      <Stack gap={6}>
        <Heading level={2} className="kit-measure-title">
          {nbsp(title)}
          {muted && (
            <>
              {" "}
              <Muted>{nbsp(muted)}</Muted>
            </>
          )}
        </Heading>
        <Text size="lead" tone="secondary" className="kit-measure-text">
          {text}
        </Text>
        <ButtonGroup>
          <Button href={primary.href} external={primary.external}>
            {primary.label}
          </Button>
          {secondary && (
            <Button href={secondary.href} external={secondary.external} variant="link">
              {secondary.label}
            </Button>
          )}
        </ButtonGroup>
      </Stack>
    </Section>
  );
}
