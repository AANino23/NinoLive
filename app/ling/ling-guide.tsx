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
  // RyzingSol Season 3 combo guide chapters, read from the video description.
  chapter(route, starter) {
    const video = "uHgLbpdH-OY";
    if (!starter) return [video, 370, "Wall"];
    if (route.carry && route.label === "Wall carry") return [video, 410, "Carry"];
    if (
      starter.group === "Heat" ||
      route.steps.some(
        (s) =>
          s.event === "Heat Burst" ||
          s.event === "Heat only" ||
          s.event === "Heat Dash",
      )
    )
      return [video, 230, "Heat"];
    if (route.reset === "Knockdown") return [video, 308, "Follow-up"];
    if (starter.group === "Counter hit") return [video, 134, "Counter hit"];
    return [video, 4, "Launcher"];
  },
  kit: defence("ling"),
  roster: getMatchupNames("ling"),
  accent: "rose",
  stances: ["AOP", "HYP", "BT"],
  key: "AOP is Phoenix (d+1+2). HYP is Hypnotist (db+1+2 steps right, ub+1+2 steps left). BT is back turned, also called Rain Dance (b+3+4). Okizeme and Wavu write Xiaoyu's moves this way. Wavu's AOP.UF,n+4 pickup after ub+3 has no separate move entry, so it appears as the Phoenix jump.",
  shortcuts: [
    ["palms", 0, "Standing launch", "HYP ender"],
    ["palms", 3, "Burst carry", "Rain Dance"],
    ["cali", 0, "After 1,d+2", "Cali Roll"],
  ],
  recall,
  checked: "20 December 2026",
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
    { title: "Punish windows", href: "https://wavu.wiki/t/Xiaoyu_punishers" },
    { title: "Season 3 guide (v3.01)", href: sources.guide },
    { title: "Anti-strats", href: "https://tekkendocs.com/xiaoyu/antistrat" },
    { title: "Move data", href: sources.frames },
    {
      title: "Season 3 patch notes",
      href: "https://www.bandainamcoent.com/news/tekken-8-patch-notes-v3-00",
    },
    {
      title: "Patch notes v3.03.01",
      href: "https://www.bandainamcoent.com/news/tekken-8-patch-notes-v3-03-01",
    },
  ],
};
export function LingGuide() {
  return <AdvancedGuide guide={guide} />;
}
