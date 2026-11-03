"use client";

import { useState } from "react";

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
    <form className="ct-form" onSubmit={onSubmit}>
      <div className="ct-field">
        <label htmlFor="ct-name">Nom</label>
        <input id="ct-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="ct-field">
        <label htmlFor="ct-email">Email</label>
        <input
          id="ct-email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </div>
      <div className="ct-field">
        <label htmlFor="ct-message">Message</label>
        <textarea id="ct-message" name="message" rows={6} required />
      </div>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="ct-hp"
        aria-hidden="true"
      />
      <button type="submit" className="ct-submit" disabled={status === "sending"}>
        {status === "sending" ? "Envoi…" : "Envoyer le message"}{" "}
        <span aria-hidden="true">→</span>
      </button>
      <p className="ct-status" role="status" aria-live="polite">
        {status === "sent" && "Message envoyé, je vous réponds rapidement."}
        {status === "error" &&
          "L'envoi a échoué. Écrivez-moi directement à contact@julienlucas.com."}
      </p>
    </form>
  );
}
