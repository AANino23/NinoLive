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
    const video = "rEV_OBvENoI";
    if (!starter) return [video, 218, "Wall"];
    if (route.label === "Wall carry") return [video, 261, "Carry"];
    if (
      starter.group === "Heat" ||
      route.steps.some(
        (s) =>
          s.event === "Heat Burst" ||
          s.event === "Heat only" ||
          s.event === "Heat Dash",
      )
    )
      return [video, 107, "Heat"];
    if (route.steps.length === 1) return [video, 165, "Follow-up"];
    if (starter.group === "Counter hit") return [video, 64, "Counter hit"];
    return [video, 4, "Launcher"];
  },
  kit: defence("steve"),
  roster: getMatchupNames("steve"),
  accent: "rose",
  stances: ["FLK", "PAB", "DCK"],
  key: "FLK is Flicker (b+3+4), PAB is Peekaboo (f+3+4), DCK is Ducking (f+3) and EXD is extended duck (hold). LWV and RWV are 3 and 4. LNH is Lion Heart. A gold cancel step adds no hits.",
  shortcuts: [
    ["hook", 5, "CH hook", "Burst → Dash"],
    ["upper", 0, "Standing −17", "Weave"],
    ["crescent", 1, "CH mid", "Duck cancel"],
  ],
  wallReads: { 2: 1 },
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
    { title: "Punish windows", href: "https://wavu.wiki/t/Steve_punishers" },
    { title: "Pressure & punishes", href: sources.guide },
    { title: "Move data", href: sources.frames },
    { title: "Frame reference", href: "https://tekkendocs.com/t8/steve" },
    {
      title: "Combo video",
      href: "https://www.youtube.com/watch?v=rEV_OBvENoI",
    },
  ],
};
export function SteveGuide() {
  return <AdvancedGuide guide={guide} />;
}
