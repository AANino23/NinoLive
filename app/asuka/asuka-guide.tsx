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
  kit: defence("asuka"),
  roster: getMatchupNames("asuka"),
  moves,
  recall,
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
  key: "NWG is Naniwa Gusto. A star means hold the last button. When the jab must miss, start the string high and count only the kick and second punch.",
  stances: ["NWG", "Charged", "Rising"],
  checked: "29 December 2026",
  accent: "sky",
  references: [
    {
      title: "Season 3 routes · alriw",
      href: "https://note.com/alriw/n/n5abc72cb5291",
    },
    { title: "Wavu conversions", href: "https://wavu.wiki/t/Asuka_combos" },
    { title: "Block punishment", href: "https://wavu.wiki/t/Asuka_punishers" },
    { title: "Move data and clips", href: "https://okizeme.gg/database/asuka" },
  ],
  shortcuts: [
    ["upper", 0, "Staple", "Standing"],
    ["rising", 0, "Short punish", "−14 low"],
    ["parry", 1, "Burst", "Parry"],
  ],
};
export function AsukaGuide() {
  return <AdvancedGuide guide={guide} />;
}
