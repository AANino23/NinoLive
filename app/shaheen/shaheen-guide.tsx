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
    const video = "yHeSPqlRRsI";
    if (!starter) return [video, 445, "Wall"];
    if (route.label === "Wall carry") return [video, 483, "Carry"];
    if (
      starter.group === "Heat" ||
      route.steps.some(
        (s) =>
          s.event === "Heat Burst" ||
          s.event === "Heat only" ||
          s.event === "Heat Dash",
      )
    )
      return [video, 288, "Heat"];
    if (route.steps.length === 1) return [video, 373, "Follow-up"];
    if (starter.group === "Counter hit") return [video, 172, "Counter hit"];
    return [video, 6, "Launcher"];
  },
  kit: defence("shaheen"),
  roster: getMatchupNames("shaheen"),
  accent: "teal",
  stances: ["SNK", "Rising", "Charged"],
  key: "SNK is Stealth Step. Hold down-forward on a marked hit, or use down-forward with both kicks from neutral. To cancel, tap down-back then release for a rising move. The gold steps add no hits. For the scoop press down-forward with 2 from stance.",
  shortcuts: [
    ["magic", 0, "CH magic 4", "Rising pair"],
    ["upper", 4, "Standing launch", "Burst → Dash"],
    ["guard", 0, "Charge blocked", "Wall splat"],
  ],
  wallReads: { 1: 1, 2: 1, 3: 1 },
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
    { title: "Punish windows", href: "https://wavu.wiki/t/Shaheen_punishers" },
    { title: "Pressure & punishes", href: sources.guide },
    { title: "Move data", href: sources.frames },
    { title: "Frame reference", href: "https://tekkendocs.com/t8/shaheen" },
    {
      title: "Combo video",
      href: "https://www.youtube.com/watch?v=yHeSPqlRRsI",
    },
  ],
};
export function ShaheenGuide() {
  return <AdvancedGuide guide={guide} />;
}
