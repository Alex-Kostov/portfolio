import type { Project } from "./types";

export const projects: Project[] = [
  {
    name: "Wick",
    description:
      "A practice stock trading app built with React Native. One codebase for Android, iOS, and the web, with live Skia candlestick charts, a crosshair that follows your finger, and market and limit orders that fill as prices move. Cash, positions, and P&L are derived from the order history. Invented companies and mock prices, with no real money.",
    tech: ["React Native", "Expo", "TypeScript", "Skia", "Reanimated", "Zustand", "Jest"],
    links: [
      { label: "Live demo", href: "https://wick-trading-app-demo-wt1g.vercel.app/" },
      { label: "GitHub", href: "https://github.com/Alex-Kostov/wick-trading-app" },
    ],
    image: {
      src: "/wick.png",
      alt: "Wick on three phones: the markets list, a stock's candlestick chart, and the portfolio",
      width: 1920,
      height: 1200,
    },
  },
  {
    name: "Apogee",
    description:
      "A 2D crash game demo: bet, watch the rocket climb, and cash out before it blows up. The canvas is drawn with PixiJS (WebGL), with pooled particles and GSAP animation. An XState state machine runs the rounds, bets, and balance independently of rendering. Play money only, with simulated players.",
    tech: ["PixiJS", "WebGL", "TypeScript", "React", "XState", "GSAP", "Vite", "Vitest"],
    links: [
      { label: "Live demo", href: "https://alex-crash-game.vercel.app/" },
      { label: "GitHub", href: "https://github.com/Alex-Kostov/crash-game" },
    ],
    image: {
      src: "/apogee.png",
      alt: "Apogee gameplay: a rocket climbing the multiplier curve at 2.13x",
      width: 1280,
      height: 800,
    },
  },
  {
    name: "WealthLens",
    description:
      "A personal investment portfolio tracker for ETFs, stocks, options, gold, and multi-currency cash, with holdings and P&L derived from an immutable transaction ledger.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "AG Grid"],
    links: [{ label: "GitHub", href: "https://github.com/Alex-Kostov/wealthlens" }],
  },
];
