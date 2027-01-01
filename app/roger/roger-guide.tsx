"use client";
import { getMatchupNames } from "../tekken/matchup-roster";
import { AdvancedGuide } from "../tekken/advanced-guide";
import type { Guide } from "../tekken/advanced-data";
import { RogerProTech } from "./roger-pro-tech";
import { rogerKit } from "./defence";
import { positions, wake } from "./pressure";
import { sources, walls, carry, starters } from "./routes";
import {
  ROGER_MOVES,
  ROGER_TOOLS,
  ROGER_THROWS,
  ROGER_SOURCES,
  ROGER_MATCHUP_FOCUS,
  ROGER_CHECKED,
  ROGER_DRILLS,
} from "./roger-data";

const guide: Guide = {
  kit: rogerKit,
  roster: getMatchupNames("roger"),
  accent: "amber",
  stances: ["ROC", "AST", "BOB"],
  key: "ROC is Rocket, AST is Astronauts and BOB is Bobbin Dance.",
  moves: ROGER_MOVES,
  tools: ROGER_TOOLS,
  checked: ROGER_CHECKED,
  drills: ROGER_DRILLS,
  focus: ROGER_MATCHUP_FOCUS,
  positions,
  wake,
  walls,
  carry,
  sources,
  shortcuts: [
    ["tail", 2, "Tail Launcher", "105 · Burst to wall"],
    ["chdf", 0, "CH df+2", "Double Rocket"],
    ["parry", 1, "Low parry", "Spend Burst"],
  ],
  starters: starters.map((x) => ({
    ...x,
    routes: x.routes.map((r) =>
      r.wall === 6 ? { ...r, reset: "Rocket reset" } : r,
    ),
  })),
  wallReads: { 6: 0 },
  throws: ROGER_THROWS.map((x) => ({
    ...x,
    route:
      x.move === "f+2+3" ? "throw" : x.move === "1+3" ? "throw1" : undefined,
  })),
  references: [
    ...Object.values(sources).map((href, i) => ({
      href,
      title: [
        "Carry & oki",
        "Wavu combos",
        "Newkyu routes",
        "Heat",
        "Rocket",
        "Astronauts",
        "Punishers",
        "Move data",
      ][i],
    })),
    ...ROGER_SOURCES.slice(0, 2),
  ],
};
export function RogerGuide() {
  return <AdvancedGuide guide={guide} proTech={RogerProTech} />;
}
