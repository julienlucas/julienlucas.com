import clsx from "clsx";
import type { ElementType, ReactNode } from "react";
import s from "./stack.module.css";

type Gap = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

interface StackProps {
  /** Espace entre enfants, sur l'echelle --sp-*. */
  gap?: Gap;
  direction?: "column" | "row";
  align?: "start" | "center" | "baseline" | "stretch";
  wrap?: boolean;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Empile des elements avec un espacement de l'echelle. */
export function Stack({
  gap = 4,
  direction = "column",
  align = "stretch",
  wrap = false,
  as: Tag = "div",
  className,
  children,
}: StackProps) {
  return (
    <Tag
      className={clsx(s.root, s[direction], s[`align-${align}`], wrap && s.wrap, className)}
      style={{ gap: `var(--sp-${gap})` }}
    >
      {children}
    </Tag>
  );
}
