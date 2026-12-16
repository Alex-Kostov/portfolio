import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Projects } from "./projects";

function getCard(name: RegExp) {
  const card = screen.getByRole("heading", { name }).closest("article");
  if (!card) throw new Error(`No project card found for ${name}`);
  return within(card);
}

describe("Projects", () => {
  it("renders Wick first, then Apogee", () => {
    render(<Projects />);
    const names = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(names).toEqual(["Wick", "Apogee", "WealthLens"]);
  });

  it("renders the Wick project with demo and GitHub links", () => {
    render(<Projects />);
    const card = getCard(/wick/i);
    expect(card.getByRole("link", { name: /live demo/i })).toHaveAttribute(
      "href",
      "https://wick-trading-app-demo-wt1g.vercel.app/",
    );
    expect(card.getByRole("link", { name: /github/i })).toHaveAttribute(
      "href",
      "https://github.com/Alex-Kostov/wick-trading-app",
    );
  });

  it("links the Wick screenshot to the demo", () => {
    render(<Projects />);
    const image = getCard(/wick/i).getByRole("img", { name: /wick on three phones/i });
    expect(image.closest("a")).toHaveAttribute(
      "href",
      "https://wick-trading-app-demo-wt1g.vercel.app/",
    );
  });

  it("renders the Apogee project with demo and GitHub links", () => {
    render(<Projects />);
    const card = getCard(/apogee/i);
    expect(card.getByRole("link", { name: /live demo/i })).toHaveAttribute(
      "href",
      "https://alex-crash-game.vercel.app/",
    );
    expect(card.getByRole("link", { name: /github/i })).toHaveAttribute(
      "href",
      "https://github.com/Alex-Kostov/crash-game",
    );
  });

  it("links the Apogee screenshot to the demo", () => {
    render(<Projects />);
    const image = getCard(/apogee/i).getByRole("img", { name: /apogee gameplay/i });
    expect(image.closest("a")).toHaveAttribute("href", "https://alex-crash-game.vercel.app/");
  });

  it("renders the WealthLens project with a GitHub link", () => {
    render(<Projects />);
    expect(getCard(/wealthlens/i).getByRole("link", { name: /github/i })).toHaveAttribute(
      "href",
      "https://github.com/Alex-Kostov/wealthlens",
    );
  });
});
