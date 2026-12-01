import type { Profile } from "./types";

export const profile: Profile = {
  name: "Aleksandar Kostov",
  shortName: "Alex Kostov",
  title:
    "Full-Stack Engineer | TypeScript, React, Next.js, Node.js, React Native | AI-Assisted Development & LLM Integration for Fintech",
  pitch:
    "I build products end to end — typed, maintainable, and production-ready — using Claude and AI-assisted workflows to ship faster without cutting corners.",
  location: "Sofia, Bulgaria",
  email: "alex89773@gmail.com",
  // Drop a headshot at public/profile.jpg and set this to "/profile.jpg".
  // While empty, the hero shows a monogram placeholder.
  photo: "/profile.jpg",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aleksandar-kostov-5754121bb/" },
    { label: "GitHub", href: "https://github.com/Alex-Kostov" },
  ],
  bio: [
    "I'm a full-stack engineer based in Sofia, Bulgaria, with over six years of experience building products end to end, from TypeScript-heavy React/Next.js frontends to Node.js services and PostgreSQL-backed systems. I've worked across fintech, crypto, and iGaming, shipping real-time trading dashboards, enterprise data tables, and API gateways used by quantitative and engineering teams.",
    "These days I'm especially energized by AI-assisted engineering. I use Claude, Codex, and other LLMs throughout my workflow, from coding and debugging to refactoring, and I'm focused on LLM integration for fintech. I care about typed, maintainable code and software that holds up in production.",
  ],
};
