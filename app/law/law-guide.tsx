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
    const video = "cVSLwAh1FAw";
    if (!starter) return [video, 346, "Wall"];
    if (route.label === "Wall carry") return [video, 397, "Carry"];
    if (
      starter.group === "Heat" ||
      route.steps.some(
        (s) =>
          s.event === "Heat Burst" ||
          s.event === "Heat only" ||
          s.event === "Heat Dash",
      )
    )
      return [video, 206, "Heat"];
    if (route.steps.length === 1) return [video, 273, "Follow-up"];
    if (starter.group === "Counter hit") return [video, 91, "Counter hit"];
    return [video, 4, "Launcher"];
  },
  kit: defence("law"),
  roster: getMatchupNames("law"),
  accent: "amber",
  stances: ["DSS", "BT", "Rising"],
  key: "DSS is Dragon Sign. Hold forward on the marked hit to enter it. For blue sparks press the attack in the first two stance frames. An outlined diagonal is a tap, a filled diagonal is a hold. The held flip and tap hopkick have different pickups.",
  shortcuts: [
    ["magic", 0, "CH magic 4", "DSS pickup"],
    ["upper", 5, "Standing launch", "Burst → Dash"],
    ["slide", 0, "Slide hit", "Ground follow-up"],
  ],
  wallReads: { 7: 2 },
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
    { title: "Punish windows", href: "https://wavu.wiki/t/Law_punishers" },
    { title: "Pressure & punishes", href: sources.guide },
    { title: "Move data", href: sources.frames },
    { title: "Frame reference", href: "https://tekkendocs.com/t8/law" },
    {
      title: "Combo video",
      href: "https://www.youtube.com/watch?v=cVSLwAh1FAw",
    },
  ],
};
export function LawGuide() {
  return <AdvancedGuide guide={guide} />;
}
