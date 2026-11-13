import type { MarqueeItem } from "@/app/components/ui/kit";

/* Technologies : deux rangees, IA et modeles d'un cote, stack produit et
   infra de l'autre. */
export const techLogos: MarqueeItem[][] = [
  [
    { src: "/logos/tech/claude.svg", name: "Claude" },
    { src: "/logos/tech/openai.svg", name: "OpenAI" },
    { src: "/mistral.svg", name: "Mistral AI" },
    { src: "/logos/tech/gemini.svg", name: "Gemini" },
    { src: "/logos/tech/huggingface.svg", name: "Hugging Face" },
    { src: "/logos/tech/langchain.svg", name: "LangChain · LangGraph" },
    { src: "/logos/tech/langsmith.svg", name: "LangSmith" },
    { src: "/logos/tech/langfuse.svg", name: "Langfuse" },
    { src: "/logos/tech/pytorch.svg", name: "PyTorch" },
    { src: "/logos/tech/python.svg", name: "Python" },
    { src: "/logos/tech/fastapi.svg", name: "FastAPI" },
  ],
  [
    { src: "/logos/tech/typescript.svg", name: "TypeScript" },
    { src: "/logos/tech/nextdotjs.svg", name: "Next.js" },
    { src: "/logos/tech/react.svg", name: "React" },
    { src: "/logos/tech/postgresql.svg", name: "PostgreSQL · pgvector" },
    { src: "/logos/tech/supabase.svg", name: "Supabase" },
    { src: "/logos/tech/docker.svg", name: "Docker" },
    { src: "/logos/tech/amazonwebservices.svg", name: "AWS" },
    { src: "/logos/tech/railway.svg", name: "Railway" },
    { src: "/logos/tech/vercel.svg", name: "Vercel" },
  ],
];

/* References clients de la periode developpeur front/fullstack. */
export const clientLogos: MarqueeItem[][] = [
  [
    { src: "/iziwork.jpg", name: "iziwork" },
    { src: "/reezocar.png", name: "Reezocar", tile: true },
    { src: "/sewan.png", name: "Sewan Groupe", tile: true },
    { src: "/corum.svg", name: "CORUM l'Épargne", tile: true },
    { src: "/smartch.jpeg", name: "Smartch" },
  ],
];
