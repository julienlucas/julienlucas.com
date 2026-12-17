import type { Metadata } from "next";
import LegalPage from "@/app/components/legal-page";
import { mentionsLegales } from "@/app/content/legal";

export const metadata: Metadata = {
  title: "Mentions légales | Julien Lucas",
  description: "Mentions légales du site julienlucas.com : éditeur, hébergeur, propriété intellectuelle et conditions d'utilisation.",
};

export default function MentionsLegalesPage() {
  return <LegalPage content={mentionsLegales} />;
}
