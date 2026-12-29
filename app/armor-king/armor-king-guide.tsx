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
  kit: defence("armor-king"),
  roster: getMatchupNames("armor-king"),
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
  key: "After f+3,2 hold down-forward to enter crouch dash. Press just 1 there for the upper. Hold forward on the running shoulder to enter Bad Jaguar.",
  stances: ["BAD", "Crouch dash", "Rising"],
  checked: "29 December 2026",
  accent: "indigo",
  references: [
    {
      title: "Season 3 routes · alriw",
      href: "https://note.com/alriw/n/n2bc0b8066b95",
    },
    {
      title: "Wavu conversions",
      href: "https://wavu.wiki/t/Armor_King_combos",
    },
    {
      title: "Block punishment",
      href: "https://wavu.wiki/t/Armor_King_punishers",
    },
    {
      title: "Move data and clips",
      href: "https://okizeme.gg/database/armor-king",
    },
  ],
  shortcuts: [
    ["hop", 0, "Staple", "Hopkick"],
    ["dark", 2, "Heat spend", "Shoulder"],
    ["parry", 1, "Air swing", "Flip spent"],
  ],
};
export function ArmorKingGuide() {
  return <AdvancedGuide guide={guide} />;
}
