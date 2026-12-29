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
  kit: defence("azucena"),
  roster: getMatchupNames("azucena"),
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
  key: "LIB is Libertador. BT is back turned. Slide from 1 to 2 in d+4,1~2. Count the launcher and every hit through Tornado before choosing a wall ender.",
  stances: ["LIB", "BT", "Rising"],
  checked: "29 December 2026",
  accent: "teal",
  references: [
    {
      title: "Season 3 routes · alriw",
      href: "https://note.com/alriw/n/nb33ec650a7e2",
    },
    { title: "Wavu conversions", href: "https://wavu.wiki/t/Azucena_combos" },
    {
      title: "Block punishment",
      href: "https://wavu.wiki/t/Azucena_punishers",
    },
    {
      title: "Move data and clips",
      href: "https://okizeme.gg/database/azucena",
    },
  ],
  shortcuts: [
    ["upper", 3, "Burst carry", "Before flip"],
    ["rise", 0, "High launch", "Rising"],
    ["float", 0, "Slide", "Deep block"],
  ],
};
export function AzucenaGuide() {
  return <AdvancedGuide guide={guide} />;
}
