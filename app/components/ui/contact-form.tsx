"use client";

import { useState } from "react";
import { Button } from "./button";
import { Field } from "./field";
import s from "./contact-form.module.css";

type Status = "idle" | "sending" | "sent" | "error";

/* Formulaire de la section contact : poste sur /api/contact, qui envoie
   l'email via Resend. Le champ « website » est un pot de miel anti-spam :
   invisible pour un humain, rempli par les robots. */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className={s.form} onSubmit={onSubmit}>
      <Field id="ct-name" name="name" label="Nom" autoComplete="name" required />
      <Field id="ct-email" name="email" label="Email" type="email" autoComplete="email" required />
      <Field id="ct-message" name="message" label="Message" type="textarea" required />
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className={s.honeypot}
        aria-hidden="true"
      />
      <div>
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Envoi…" : "Envoyer le message"}
        </Button>
      </div>
      <p className={s.status} role="status" aria-live="polite">
        {status === "sent" && "Message envoyé, je vous réponds rapidement."}
        {status === "error" &&
          "L'envoi a échoué. Écrivez-moi directement à contact@julienlucas.com."}
      </p>
    </form>
  );
}
