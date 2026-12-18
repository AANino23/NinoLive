"use client";
import { AdvancedGuide } from "../tekken/advanced-guide";
import { getMatchupNames } from "../tekken/matchup-roster";
import type { Guide } from "../tekken/advanced-data";
import { defence } from "../tekken/advanced-defence";
import { sources, starters, carry, walls } from "./routes";
import {
  positions,
  wake,
  throws,
  drills,
  tools,
  focus,
  recall,
} from "./pressure";
import moves from "./moves.json";

const guide: Guide = {
  chapter(route, starter) {
    const video = "NS1qOGeP0J8";
    if (!starter) return [video, 272, "Wall"];
    if (route.label === "Wall carry") return [video, 321, "Carry"];
    if (
      starter.group === "Heat" ||
      route.steps.some(
        (s) =>
          s.event === "Heat Burst" ||
          s.event === "Heat only" ||
          s.event === "Heat Dash",
      )
    )
      return [video, 140, "Heat"];
    if (route.steps.length === 1) return [video, 213, "Follow-up"];
    if (starter.group === "Counter hit") return [video, 89, "Counter hit"];
    return [video, 4, "Launcher"];
  },
  kit: defence("dragunov"),
  roster: getMatchupNames("dragunov"),
  accent: "sky",
  stances: ["SNK", "Roll", "Rising"],
  key: "SNK is Sneak (quarter circle forward) and PGR is Pigeon Roll (3+4). Hold df during a string to enter Sneak directly. The colon marks the powered knee timing. A gold up tap cancels the stance without adding a hit.",
  shortcuts: [
    ["assault", 0, "CH running 2", "Carry"],
    ["scimitar", 5, "Standing −15", "Burst → Dash"],
    ["parry", 2, "Low parry", "63 · spend Heat"],
  ],
  wallReads: { 3: 2 },
  recall,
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
    { title: "Punish windows", href: "https://wavu.wiki/t/Dragunov_punishers" },
    { title: "Pressure & punishes", href: sources.guide },
    { title: "Move data", href: sources.frames },
    { title: "Frame reference", href: "https://tekkendocs.com/t8/dragunov" },
    {
      title: "Combo video",
      href: "https://www.youtube.com/watch?v=NS1qOGeP0J8",
    },
  ],
};
export function DragunovGuide() {
  return <AdvancedGuide guide={guide} />;
}
