"use client";

import * as RadixAccordion from "@radix-ui/react-accordion";
import clsx from "clsx";
import type { ReactNode } from "react";
import s from "./accordion.module.css";

/* Questions / reponses repliables (Radix : clavier et lecteurs d'ecran).
   Chaque question est numerotee ; plusieurs peuvent etre ouvertes. */
export interface AccordionItem {
  question: ReactNode;
  answer: ReactNode;
}

export function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  return (
    <RadixAccordion.Root type="multiple" className={clsx(s.root, className)}>
      {items.map((it, i) => (
        <RadixAccordion.Item key={i} value={`q${i}`} className={s.item}>
          <RadixAccordion.Header asChild>
            <h3 className={s.header}>
              <RadixAccordion.Trigger className={s.trigger}>
                <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={s.question}>{it.question}</span>
                <span className={s.icon} aria-hidden="true" />
              </RadixAccordion.Trigger>
            </h3>
          </RadixAccordion.Header>
          <RadixAccordion.Content className={s.content}>
            <div className={s.answer}>{it.answer}</div>
          </RadixAccordion.Content>
        </RadixAccordion.Item>
      ))}
    </RadixAccordion.Root>
  );
}
