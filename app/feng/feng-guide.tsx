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
    const video = "TBk8s7dcRGY";
    if (!starter) return [video, 355, "Wall"];
    if (route.label === "Wall carry") return [video, 399, "Carry"];
    if (
      starter.group === "Heat" ||
      route.steps.some((s) => s.event === "Heat Burst")
    )
      return [video, 183, "Heat"];
    if (route.steps.length === 1) return [video, 267, "Follow-up"];
    if (starter.group === "Counter hit") return [video, 143, "Counter hit"];
    return [video, 3, "Launcher"];
  },
  kit: defence("feng"),
  roster: getMatchupNames("feng"),
  accent: "teal",
  stances: ["KNP", "BT", "CD"],
  key: "KNP is Kenpo, BT is back turn, STC is Shifting Clouds and CD is Lingering Shadow. A tilde joins a move to the direction you hold during it.",
  shortcuts: [
    ["climb", 1, "Climbing Dragon", "92 · Burst → Dash"],
    ["palm", 0, "CH palm", "Shoulder"],
    ["parry", 1, "Low parry", "Oki"],
  ],
  checked: "18 December 2026",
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
    { title: "Pressure & punishes", href: sources.guide },
    { title: "Move data", href: sources.frames },
    { title: "Frame reference", href: "https://tekkendocs.com/t8/feng" },
    {
      title: "Combo video",
      href: "https://www.youtube.com/watch?v=TBk8s7dcRGY",
    },
  ],
};
export function FengGuide() {
  return <AdvancedGuide guide={guide} />;
}
