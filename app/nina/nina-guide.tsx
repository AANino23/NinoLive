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
  kit: defence("nina"),
  roster: getMatchupNames("nina"),
  accent: "rose",
  stances: ["SS", "BT", "BHS"],
  key: "SS is sidestep. Hold f after SS.1 or df+1,2 for crouch dash and qcf moves. d,db,b is Sway, which auto-blocks lows. ~B, ~F and ~D mean hold that direction on the last hit. ws1 is an instant ws1 out of a Tornado juggle. T! marks the move that spends the Tornado.",
  shortcuts: [
    ["uppercut", 0, "Standard launch", "df+2 · Sway 4"],
    ["geyser", 0, "Highest total", "db+3+4"],
    ["parry", 0, "Instant Tornado", "Low parry"],
  ],
  recall,
  checked: "21 December 2026",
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
    { title: "Season 3 combo video", href: sources.field },
    { title: "Wavu combos", href: sources.wiki },
    { title: "Punish windows", href: "https://wavu.wiki/t/Nina_punishers" },
    { title: "Season 3 guide (v3.01)", href: sources.guide },
    { title: "Anti-strats", href: "https://tekkendocs.com/nina/antistrat" },
    { title: "Move data", href: sources.frames },
  ],
};
export function NinaGuide() {
  return <AdvancedGuide guide={guide} />;
}
