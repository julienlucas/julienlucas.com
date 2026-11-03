import { NextResponse } from "next/server";

/* Envoi du formulaire de contact via l'API Resend (https://resend.com).
   Variables d'environnement :
   - RESEND_API_KEY (obligatoire)
   - CONTACT_FROM : expediteur, sur un domaine verifie dans Resend
                    (par defaut l'adresse de test onboarding@resend.dev) */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }

  // Pot de miel rempli : on fait semblant que tout va bien.
  if (body.website) return NextResponse.json({ ok: true });

  const name = String(body.name ?? "").trim().slice(0, 200);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const message = String(body.message ?? "").trim().slice(0, 5000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Champs manquants" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY manquante");
    return NextResponse.json({ error: "Envoi indisponible" }, { status: 500 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Site julienlucas <onboarding@resend.dev>",
      to: ["contact@julienlucas.com"],
      reply_to: email,
      subject: `Nouveau message de ${name}`,
      text: `Nom : ${name}\nEmail : ${email}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend", res.status, await res.text());
    return NextResponse.json({ error: "Envoi échoué" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
