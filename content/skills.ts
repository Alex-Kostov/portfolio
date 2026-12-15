import type { SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  {
    label: "AI",
    items: [
      "LLM integrations",
      "Claude",
      "Codex",
      "Anthropic & OpenAI APIs",
      "Prompt engineering",
      "AI-assisted coding",
      "AI-powered automation",
    ],
  },
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "React Native",
      "TailwindCSS",
      "shadcn/ui",
      "Material UI",
      "Redux",
      "Zustand",
      "AG Grid",
      "TanStack Query",
      "Zod",
      "Vite",
    ],
  },
  {
    label: "Games",
    items: ["PixiJS", "2D games"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "REST APIs"],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Drizzle ORM", "Prisma", "SQL & NoSQL"],
  },
  {
    label: "DevOps & Cloud",
    items: ["Docker", "Kubernetes", "AWS", "Vercel"],
  },
  {
    label: "Testing",
    items: ["Vitest", "Playwright"],
  },
];
