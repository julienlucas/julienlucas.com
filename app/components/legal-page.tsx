import { accentize, Heading, List, Section, Text, TodoText } from "@/app/components/ui/kit";
import type { LegalBlock, LegalPageContent } from "@/app/content/legal";
import s from "./legal-page.module.css";

/* Gabarit des pages juridiques : titre, date de mise a jour, articles. */
function Block({ block }: { block: LegalBlock }) {
  if (Array.isArray(block)) return <List items={block.map((b) => <TodoText key={b}>{b}</TodoText>)} />;
  // Sous-titre numerote (« 1.1 Formulaire de contact ») ou intitule seul (« Responsable du traitement »).
  if (/^\d+\.\d+ /.test(block) || block === "Responsable du traitement") {
    return (
      <Text className={s.subtitle}>
        <strong>{block}</strong>
      </Text>
    );
  }
  return (
    <Text>
      <TodoText>{block}</TodoText>
    </Text>
  );
}

export default function LegalPage({ content }: { content: LegalPageContent }) {
  return (
    <Section tone="paper" width="narrow" reveal={false}>
      <div className={s.page}>
        <Heading level={1} size="h2" className={s.title}>
          {accentize(content.title, content.titleAccent)}
        </Heading>
        <Text size="small" tone="muted">
          Dernière mise à jour : {content.updated}
        </Text>
        <div className={s.blocks}>
          {content.intro.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </div>
        {content.sections.map((sec) => (
          <section key={sec.title} className={s.section} data-reveal>
            <Heading level={2} size="h4">
              {sec.title}
            </Heading>
            <div className={s.blocks}>
              {sec.blocks.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </Section>
  );
}
