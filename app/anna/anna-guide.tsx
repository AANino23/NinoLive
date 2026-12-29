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
  kit: defence("anna"),
  roster: getMatchupNames("anna"),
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
  key: "HAM is Hammer. TOM.3 transfers to Chaos Judgement without adding a hit. Hold down-back after b+4 to leave Hammer low.",
  stances: ["CJM", "HAM", "TOM"],
  checked: "29 December 2026",
  accent: "rose",
  references: [
    {
      title: "Season 3 routes · alriw",
      href: "https://note.com/alriw/n/nde20d62435cb",
    },
    { title: "Wavu conversions", href: "https://wavu.wiki/t/Anna_combos" },
    { title: "Block punishment", href: "https://wavu.wiki/t/Anna_punishers" },
    { title: "Move data and clips", href: "https://okizeme.gg/database/anna" },
  ],
  shortcuts: [
    ["upper", 0, "Standard", "−15"],
    ["sweep", 1, "Burst", "Early flip"],
    ["slide", 0, "Float", "Blocked slide"],
  ],
};
export function AnnaGuide() {
  return <AdvancedGuide guide={guide} />;
}
