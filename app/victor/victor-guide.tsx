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
    const video = "cYCZWV95zKg";
    if (!starter) return [video, 313, "Wall"];
    if (route.carry && route.label === "Wall carry") return [video, 384, "Carry"];
    if (
      starter.group === "Heat" ||
      route.steps.some(
        (s) =>
          s.event === "Heat Burst" ||
          s.event === "Heat only" ||
          s.event === "Heat Dash",
      )
    )
      return [video, 176, "Heat"];
    if (route.label !== "Damage" && route.steps.length <= 1)
      return [video, 259, "Follow-up"];
    if (starter.group === "Counter hit") return [video, 94, "Counter hit"];
    return [video, 6, "Launcher"];
  },
  kit: defence("victor"),
  roster: getMatchupNames("victor"),
  accent: "indigo",
  stances: ["IAI", "PRF", "CH"],
  key: "IAI is Iai stance (3+4, or d / 3+4 after several strings). PRF is Perfumer (f+3, or hold f after 2,1, ws1+2, b+1 and db+1,1). He cannot block in either stance. ~F means hold forward on the last hit, ~D hold down. CH lists his counter-hit-only throws.",
  shortcuts: [
    ["arcadia", 0, "Standard launch", "IAI.2 Tornado"],
    ["arcadia", 5, "Burst → Dash", "After IAI.2"],
    ["parry", 0, "Instant Tornado", "Parry · db+3"],
  ],
  wallReads: { 6: 2 },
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
    { title: "Punish windows", href: "https://wavu.wiki/t/Victor_punishers" },
    { title: "Season 3 guide (v3.00.02)", href: sources.guide },
    { title: "Anti-strats", href: "https://tekkendocs.com/victor/antistrat" },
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
export function VictorGuide() {
  return <AdvancedGuide guide={guide} />;
}
