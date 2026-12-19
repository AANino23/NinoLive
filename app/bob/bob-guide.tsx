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
    const video = "ENqBIFECoA4";
    if (!starter) return [video, 377, "Wall"];
    if (route.label === "Wall carry" || route.label === "Near wall")
      return [video, 418, "Carry"];
    if (
      starter.group === "Heat" ||
      route.steps.some((x) => x.event?.startsWith("Heat"))
    )
      return [video, 222, "Heat"];
    if (route.steps.length < 2) return [video, 322, "Follow-up"];
    if (starter.group === "Counter hit") return [video, 124, "Counter hit"];
    return [video, 17, "Launcher"];
  },
  kit: defence("bob"),
  roster: getMatchupNames("bob"),
  accent: "orange",
  stances: ["BAL", "Crouch dash", "Rising"],
  key: "BAL is Spinner Ball. Use f+3+4 or hold forward through a marked transition. US is United Step. Hold down-forward after Jumbo Pancake to reach it directly. For Zesty, tap 3 again on frames 30–33 of the follow-up. The extra input powers up the third hit without adding a fourth.",
  shortcuts: [
    ["rising", 8, "−14 low", "Burst after 8"],
    ["darne", 0, "CH mid", "Reliable pickup"],
    ["washer", 3, "Instant flip", "Burst → Dash"],
  ],
  checked: "19 December 2026",
  starters,
  walls,
  carry,
  positions,
  wake,
  throws,
  drills,
  tools,
  focus,
  recall,
  moves,
  sources,
  wallReads: { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1 },
  references: [
    { title: "Season 3 routes & stage conversions", href: sources.field },
    { title: "Staples & wall finishes", href: sources.wiki },
    { title: "Punish windows & exceptions", href: sources.punish },
    { title: "Zesty timing", href: sources.zesty },
    { title: "Spinner Ball counters", href: sources.spin },
    { title: "Move footage & frames", href: sources.frames },
    { title: "RyzingSol · Bob combo guide", href: sources.video },
  ],
};
export function BobGuide() {
  return <AdvancedGuide guide={guide} />;
}
