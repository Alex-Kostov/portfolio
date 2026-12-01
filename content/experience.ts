import type { Role } from "./types";

export const experience: Role[] = [
  {
    company: "90K Capital",
    title: "Software Engineer",
    start: "Sep 2025",
    end: "Present",
    location: "Sofia, Bulgaria",
    arrangement: "Hybrid",
    bullets: [
      "Sole developer of the user interfaces for 90K Capital's trading and internal platforms, with full-stack work across frontend, backend, and database.",
      "Internal trading platform: React and Node.js application with advanced real-time dashboards and custom AG Grid Enterprise data tables; supporting colleagues on the Java backend using LLM-assisted development.",
      "User-facing trading execution portal (Next.js) enabling institutional clients to execute orders directly.",
      "Back-office platform (Next.js, Python backend).",
      "Private component library (Storybook) shared across all projects.",
      "Company public website.",
      "Cross-team collaboration with quantitative engineers and backend developers in an Agile workflow.",
      "Using Claude, Codex, and other LLMs throughout the workflow, from coding and debugging to refactoring.",
    ],
  },
  {
    company: "Nexo",
    title: "Software Engineer",
    start: "Mar 2024",
    end: "Aug 2025",
    location: "Sofia, Bulgaria",
    arrangement: "Hybrid",
    bullets: [
      "Built complex UIs with React, Next.js, TypeScript, TailwindCSS, shadcn/ui, and Redux, ensuring scalability and maintainability.",
      "Developed Node.js/Express API gateways connecting front-end applications to backend services.",
      "Designed reusable UI components, data-heavy dashboards, and complex AG Grid enterprise tables and charts to improve user workflows.",
      "Collaborated with quantitative engineers and backend developers to translate requirements into reliable user-facing solutions in an Agile workflow.",
    ],
  },
  {
    company: "Pateplay",
    title: "Back-end Node.js / TypeScript Developer",
    start: "Nov 2022",
    end: "Nov 2023",
    location: "Sofia, Bulgaria",
    arrangement: "On-site",
    bullets: [
      "Developed internal platforms, iGaming products, and features.",
      "Built and maintained server-side APIs with TypeScript, Node.js, and MySQL.",
      "Assisted with React.js front-end development, wrote unit tests with Jest, and fixed bugs reported in Jira.",
      "Followed the release and deployment process using AWS CodeCommit, WebStorm, Jira, Confluence, and Slack.",
    ],
  },
  {
    company: "DevriX",
    title: "Back-end Developer",
    start: "Jun 2021",
    end: "Oct 2022",
    location: "Sofia, Bulgaria",
    arrangement: "Full-time",
    bullets: [
      "PHP and WordPress development: themes, plugins, and WordPress Core contribution.",
      "Built deployment pipelines (Buddy); worked with Linux, Git, WooCommerce, Gutenberg, and MySQL.",
    ],
  },
];
