"use client";

/* Telephone du hero de l'etude de cas : il monte en fondu a l'arrivee a
   l'ecran, puis la conversation se joue message par message. Sans JS ou en mouvement reduit, la
   conversation complete est affichee d'emblee. */
import { useLayoutEffect, useRef } from "react";
import type { CaseChat } from "@/app/etudes-de-cas/cases";
import { ChatMock } from "@/app/etudes-de-cas/chat-mock";
import s from "./phone-chat.module.css";

export default function PhoneChat({ chat }: { chat: CaseChat }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.chat = "armed";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.25) return;
        el.dataset.chat = "play";
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      delete el.dataset.chat;
    };
  }, []);

  return (
    <div ref={ref} className={s.phone}>
      <ChatMock chat={chat} animated />
    </div>
  );
}
