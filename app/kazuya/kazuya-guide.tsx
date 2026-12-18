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
    const video = "lcR2xrTmPqQ";
    if (!starter) return [video, 282, "Wall"];
    if (route.label === "Wall carry" || route.label === "Burst to wall")
      return [video, 334, "Carry"];
    if (
      starter.group === "Heat" ||
      route.steps.some(
        (s) =>
          s.event === "Heat Burst" ||
          s.event === "Heat only" ||
          s.event === "Heat Dash",
      )
    )
      return [video, 155, "Heat"];
    if (route.steps.length === 1) return [video, 234, "Follow-up"];
    if (starter.group === "Counter hit") return [video, 99, "Counter hit"];
    return [video, 4, "Launcher"];
  },
  kit: defence("kazuya"),
  roster: getMatchupNames("kazuya"),
  accent: "indigo",
  stances: ["DVK", "Crouch dash", "While rising"],
  key: "CD means crouch dash, DVK means Devil form and n means neutral. A colon marks a just frame. Hold the capital direction after ~.",
  shortcuts: [
    ["electric", 4, "Electric", "Burst to wall"],
    ["twin", 3, "Rising −13", "77 · spend Heat"],
    ["abolish", 0, "CH mid", "81 · no electric"],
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
    { title: "Punish windows", href: "https://wavu.wiki/t/Kazuya_punishers" },
    { title: "Pressure & punishes", href: sources.guide },
    { title: "Move data", href: sources.frames },
    { title: "Frame reference", href: "https://tekkendocs.com/t8/kazuya" },
    {
      title: "Combo video",
      href: "https://www.youtube.com/watch?v=lcR2xrTmPqQ",
    },
  ],
};
export function KazuyaGuide() {
  return <AdvancedGuide guide={guide} />;
}
