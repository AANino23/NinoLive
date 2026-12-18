"use client";
import { AdvancedGuide } from "../tekken/advanced-guide";
import { getMatchupNames } from "../tekken/matchup-roster";
import type { Guide } from "../tekken/advanced-data";
import { defence } from "../tekken/advanced-defence";
import { sources, starters, carry, walls } from "./routes";
import { positions, wake, throws, drills, tools, focus } from "./pressure";
import moves from "./moves.json";

const guide: Guide = {
  chapter(route, starter) {
    const video = "Cbg9moAVwmc";
    if (!starter) return [video, 514, "Wall"];
    if (starter.id === "shadow") return ["dmL_u2BsLGg", 72, "Shadow Cutter"];
    if (route.steps.some((s) => s.event === "Heat Burst"))
      return [
        video,
        route.steps.some((s) => s.event === "Heat Dash") ? 409 : 330,
        "Heat",
      ];
    if (route.label === "Wall carry") return [video, 459, "Carry"];
    if (starter.id === "len") return ["dmL_u2BsLGg", 87, "Limited Entry"];
    if (starter.group === "Heat") return [video, 314, "Heat"];
    if (starter.id === "rising" || starter.id === "surge")
      return [video, 138, "Rising launch"];
    if (starter.id === "screw") return [video, 198, "Lightning Screw"];
    if (starter.id === "tower") return [video, 169, "Tower Cannon"];
    if (starter.group === "Counter hit") return [video, 238, "Counter hit"];
    if (starter.opener.event === "T!") return [video, 82, "Instant Tornado"];
    return [video, 0, "Launcher"];
  },
  kit: defence("lars"),
  roster: getMatchupNames("lars"),
  accent: "indigo",
  stances: ["DEN", "SEN", "LEN"],
  key: "DEN is Dynamic Entry, SEN is Silent Entry and LEN is Limited Entry. A tilde marks a direction to hold during the move. Auto means the stance begins without an extra input.",
  shortcuts: [
    ["shadow", 1, "CH Shadow Cutter", "101 · Wall"],
    ["blue", 0, "Blue Bolt", "i14 launch"],
    ["parry", 2, "Low parry", "59 · Heat"],
  ],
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
    { title: "Pressure & punishes", href: sources.memo },
    { title: "Move data", href: sources.frames },
    { title: "Frame reference", href: "https://tekkendocs.com/t8/lars" },
    {
      title: "Combo video",
      href: "https://www.youtube.com/watch?v=Cbg9moAVwmc",
    },
  ],
};
export function LarsGuide() {
  return <AdvancedGuide guide={guide} />;
}
