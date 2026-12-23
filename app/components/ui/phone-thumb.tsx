import { getCaseStudy } from "@/app/etudes-de-cas/cases";
import { ChatMock } from "@/app/etudes-de-cas/chat-mock";
import s from "./phone-thumb.module.css";

const chat = getCaseStudy("closechat")?.chat;

/* Vignette Closechat : le haut du telephone, qui sort du bas du cadre.
   Taille reglable par le parent avec --phone-zoom et --phone-top. */
export function PhoneThumb() {
  if (!chat) return null;
  return (
    <span className={s.thumb} aria-hidden="true">
      <span className={s.phone}>
        <ChatMock chat={chat} />
      </span>
    </span>
  );
}
