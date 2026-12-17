import type { Metadata } from "next";
import LegalPage from "@/app/components/legal-page";
import { politiqueDonnees } from "@/app/content/legal";

export const metadata: Metadata = {
  title: "Politique de protection des données | Julien Lucas",
  description: "Données collectées sur julienlucas.com, finalités, durées de conservation, destinataires et droits des utilisateurs (RGPD).",
};

export default function PolitiqueDonneesPage() {
  return <LegalPage content={politiqueDonnees} />;
}
