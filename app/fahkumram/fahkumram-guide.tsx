"use client";
import { AdvancedGuide } from "../tekken/advanced-guide";
import { getMatchupNames } from "../tekken/matchup-roster";
import type { Guide } from "../tekken/advanced-data";
import { defence } from "../tekken/advanced-defence";
import { sources, starters, carry, walls } from "./routes";
import { positions, wake, throws, drills, tools, focus } from "./pressure";
import moves from "./moves.json";

const guide: Guide = {
  chapter(route, starter) {
    const video = "j-KckCppYz8";
    if (!starter) return [video, 247, "Wall"];
    if (route.label === "Wall carry" || route.label === "Burst to wall")
      return [video, 280, "Carry"];
    if (
      starter.group === "Heat" ||
      route.steps.some(
        (s) =>
          s.event === "Heat Burst" ||
          s.event === "Heat only" ||
          s.event === "Heat Dash",
      )
    )
      return [video, 128, "Heat"];
    if (route.steps.length === 1) return [video, 187, "Follow-up"];
    if (starter.group === "Counter hit") return [video, 93, "Counter hit"];
    return [video, 8, "Launcher"];
  },
  kit: defence("fahkumram"),
  roster: getMatchupNames("fahkumram"),
  accent: "amber",
  stances: ["RAM", "GRF", "Charged"],
  key: "GRF is Garuda Force. RAM is Rama. Slide between buttons marked ~ and hold a starred button to charge. A capital direction means hold.",
  shortcuts: [
    ["switch", 4, "Standing −15", "Burst → Dash"],
    ["knee", 0, "Rising −15", "Garuda"],
    ["parry", 4, "Low parry", "63 · spend Heat"],
  ],
  checked: "18 December 2026",
  wallReads: { 4: 3 },
  positions,
  wake,
  throws,
  tools,
  drills,
  focus,
  sources,
  starters,
  walls,
  carry,
  moves,
  references: [
    { title: "Season 3 routes", href: sources.field },
    { title: "Wavu combos", href: sources.wiki },
    {
      title: "Punish windows",
      href: "https://wavu.wiki/t/Fahkumram_punishers",
    },
    { title: "Pressure & punishes", href: sources.guide },
    { title: "Heat Dash changes", href: sources.changes },
    { title: "Move data", href: sources.frames },
    { title: "Frame reference", href: "https://tekkendocs.com/t8/fahkumram" },
    {
      title: "Combo video",
      href: "https://www.youtube.com/watch?v=j-KckCppYz8",
    },
  ],
};
export function FahkumramGuide() {
  return <AdvancedGuide guide={guide} />;
}
