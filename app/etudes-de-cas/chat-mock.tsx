/* Ecran WhatsApp (HTML/CSS) affiche dans le cadre de telephone du hero.
   Les messages viennent des donnees de l'etude de cas (cases.ts). */
import type { CSSProperties } from "react";
import type { CaseChat } from "./cases";
import s from "./chat-mock.module.css";

export function ChatMock({ chat, animated = false }: { chat: CaseChat; animated?: boolean }) {
  return (
    <div className={s.screen} role="img" aria-label={chat.alt}>
      <div className={s.status} aria-hidden="true">
        <span>{chat.messages[0]?.time ?? "10:02"}</span>
        <span className={s.icons}>
          <i />
          <i />
          <i />
        </span>
      </div>
      <header className={s.header} aria-hidden="true">
        <span className={s.back}>‹</span>
        <span className={s.avatar}>{chat.contact.charAt(0)}</span>
        <span className={s.who}>
          <strong>{chat.contact}</strong>
          <small>en ligne</small>
        </span>
      </header>
      <ol className={s.thread} aria-hidden="true">
        <li className={s.day}>Aujourd&apos;hui</li>
        {chat.messages.map((m, i) => (
          <li
            key={i}
            className={m.from === "agent" ? s.out : s.in}
            style={animated ? ({ "--at": `${1.1 + i * 1.5}s` } as CSSProperties) : undefined}
          >
            {animated && m.from === "prospect" && (
              <span className={s.typing}>
                <i />
                <i />
                <i />
              </span>
            )}
            <p>
              {m.text}
              <span className={s.meta}>
                {m.time}
                {m.from === "agent" && <span className={s.ticks}>✓✓</span>}
              </span>
            </p>
          </li>
        ))}
      </ol>
      <div className={s.composer} aria-hidden="true">
        <span>Message</span>
      </div>
    </div>
  );
}
