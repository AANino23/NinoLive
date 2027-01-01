"use client";

import { AdvancedGuide } from "../tekken/advanced-guide";
import type { Guide } from "../tekken/advanced-data";
import { defence } from "../tekken/advanced-defence";
import { getMatchupNames } from "../tekken/matchup-roster";
import { sources, starters, walls, carry } from "./routes";
import { positions, wake, throws, tools, drills, focus, recall } from "./pressure";
import moves from "./moves.json";

const video = "y9a4nq-m4nw";
const guide: Guide = {
  chapter(route, starter) {
    // The creator labels category starts, not exact individual inputs.
    if (!starter) return [video, 363, "Wall examples"];
    if (starter.group === "Heat") return [video, 173, "Heat Burst and Dash examples"];
    if (route.carry) return [video, 404, "Carry examples"];
    if (starter.group === "Counter hit") return [video, 99, "Counter-hit examples"];
    if (starter.group === "Special") return [video, 283, "Small follow-up examples"];
    return [video, 7, "Normal-launch examples"];
  },
  kit: defence("clive"),
  roster: getMatchupNames("clive"),
  accent: "orange",
  stances: ["PHX", "GAR", "WOL"],
  key: "PHX means Phoenix Shift (f+4); hold forward on b+2 or selected strings to enter it. GAR is Updraft (up-forward). WOL is Wings of Light. The normal route dashes after GAR.2,2 Tornado; the Heat extension Bursts after GAR.3, before its Tornado. Heat-only rekka is unavailable once Heat ends. Move feed and routes checked against v3.03.06.",
  shortcuts: [
    ["upper", 0, "−15 launch", "All-body-size practical"],
    ["counter", 0, "CH sword", "Confirm the stun"],
    ["burst", 0, "Burst → Phoenix", "Before Tornado"],
  ],
  wallReads: { 0: 0, 1: 1, 2: 1, 3: 3, 4: 4 },
  checked: "1 January 2027",
  sources, starters, walls, carry, positions, wake, throws, tools, drills, focus, recall, moves,
  references: [
    { title: "Latest update v3.03.06 · Bandai Namco", href: sources.patch },
    { title: "Season 3 system direction · Bandai Namco", href: sources.season },
    { title: "Clive move feed · Okizeme", href: sources.frames },
    { title: "Clive routes · Wavu", href: sources.wiki },
    { title: "Current v3.03.06 routes · Fyba", href: sources.current },
    { title: "Clive punish windows · Wavu", href: sources.punish },
    { title: "Season 3 Clive guide · TekkenDocs", href: sources.guide },
    { title: "Season 3 combo chapters · RyzingSol", href: sources.video },
    { title: "Clive fighter portrait · Bandai Namco", href: sources.official },
  ],
};

export function CliveGuide() {
  return <AdvancedGuide guide={guide} />;
}
