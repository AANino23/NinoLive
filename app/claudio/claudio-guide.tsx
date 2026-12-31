"use client";

import { AdvancedGuide } from "../tekken/advanced-guide";
import type { Guide } from "../tekken/advanced-data";
import { defence } from "../tekken/advanced-defence";
import { getMatchupNames } from "../tekken/matchup-roster";
import { sources, starters, walls, carry } from "./routes";
import { positions, wake, throws, tools, drills, focus, recall } from "./pressure";
import moves from "./moves.json";

const video = "3tqdHjcWUnE";
const heatVideo = "x8r6a-WFbhA";
const guide: Guide = {
  chapter(route, starter) {
    // The creator publishes category chapter starts, not timestamps for each input.
    if (!starter) return [video, 334, "Wall examples"];
    if (route.label === "Burst → Dash")
      return [heatVideo, 269, "Heat Burst examples"];
    if (starter.id === "heatDash")
      return [heatVideo, 374, "Heat Dash examples"];
    if (starter.group === "Heat") return [video, 183, "Heat examples"];
    if (starter.group === "Counter hit")
      return [video, 125, "Counter-hit examples"];
    if (starter.id === "starGround")
      return [video, 279, "Follow-up examples"];
    if (starter.id === "parry" || starter.id === "long") return ["", 0, ""];
    return [video, 4, "Normal-launch examples"];
  },
  kit: defence("claudio"),
  roster: getMatchupNames("claudio"),
  accent: "sky",
  stances: ["STB", "Heat", "Full crouch"],
  key: "STB means Starburst. Its powered strikes have their own commands and recovery. Heat grants the powered state while Heat lasts; in Season 3 that Heat-granted state ends with Heat. Checked against v3.03.06. A dash in the route cue is movement, and a single jab before Burst must make contact.",
  shortcuts: [
    ["hop", 0, "−15 launch", "Early-spin practical"],
    ["counter", 0, "CH uppercut", "Confirm before route"],
    ["double", 3, "Burst → Dash", "Dash jab first"],
  ],
  wallReads: { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  checked: "31 December 2026",
  sources,
  starters,
  walls,
  carry,
  positions,
  wake,
  throws,
  tools,
  drills,
  focus,
  recall,
  moves,
  references: [
    { title: "Season 3 Heat and Starburst rule · Bandai Namco", href: sources.patch },
    { title: "Latest update v3.03.06 · Bandai Namco", href: sources.latest },
    { title: "Current Claudio move feed · Okizeme", href: sources.frames },
    { title: "Claudio combos · Wavu", href: sources.wiki },
    { title: "Current v3.03.06 routes · Fyba", href: sources.current },
    { title: "Claudio punish windows · Wavu", href: "https://wavu.wiki/t/Claudio_punishers" },
    { title: "Season 3 Claudio guide · TekkenDocs", href: sources.guide },
    { title: "Season 3 combo chapters · RyzingSol", href: sources.video },
    { title: "Season 3 Burst and Dash chapters · The Sandwich", href: sources.heatVideo },
  ],
};

export function ClaudioGuide() {
  return <AdvancedGuide guide={guide} />;
}
