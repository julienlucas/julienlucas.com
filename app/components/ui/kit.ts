/* Point d'entree du UI kit. Les pages importent d'ici :
     import { Section, Heading, Button } from "@/app/components/ui/kit";
   Regle : une page n'ecrit pas de style visuel (couleur, taille de texte,
   bordure, fond). Elle compose ces composants et ne garde en CSS que sa
   mise en page (grilles, colonnes), en utilisant les tokens. */
export { Section, type Tone } from "./section";
export { Stack } from "./stack";
export { Accent, accentize, Eyebrow, Heading, Muted, Text, Label, Num, MetaBar } from "./typography";
export { Button, ButtonGroup, ButtonText } from "./button";
export { Badge, Pill, PillList, Tag, TagList } from "./badge";
export { OfferCard } from "./offer-card";
export { Card, CardGrid } from "./card";
export { Metric, MetricGrid, StatRow, Highlight, List, FactList, Panel, Callout } from "./data";
export { LogoTile, LogoMarquee, type MarqueeItem } from "./logo";
export { CtaSection } from "./cta-section";
export { Figure, Shot, LinkRows, type LinkRowItem } from "./media";
export { Timeline, type TimelineItem } from "./timeline";
export { Field } from "./field";
export { TodoText } from "./todo-text";
export { Steps } from "./steps";
export { Accordion } from "./accordion";
export { PageSummary, type SummaryItem } from "./page-summary";
export { CertLine } from "./cert-line";
export { OfferStack, type Offer } from "./offer-stack";
