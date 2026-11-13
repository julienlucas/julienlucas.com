import { Fragment } from "react";
import s from "./todo-text.module.css";

const TODO = /(\[À compléter[^\]]*\])/g;

/* Rend un texte en surlignant les passages « [À compléter : …] » :
   une information manquante doit sauter aux yeux avant la mise en ligne. */
export function TodoText({ children }: { children: string }) {
  return (
    <>
      {children.split(TODO).map((part, i) =>
        part.startsWith("[À compléter") ? (
          <mark key={i} className={s.todo}>
            {part}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
