"use client";

import { AdvancedGuide } from "../tekken/advanced-guide";
import type { Guide } from "../tekken/advanced-data";
import { defence } from "../tekken/advanced-defence";
import { getMatchupNames } from "../tekken/matchup-roster";
import { sources, starters, walls, carry } from "./routes";
import { positions, wake, throws, tools, drills, focus, recall } from "./pressure";
import moves from "./moves.json";

const guide: Guide = {
  kit: defence("devil-jin"),
  roster: getMatchupNames("devil-jin"),
  accent: "rose",
  stances: ["MCR", "FLY", "Crouch dash"],
  key: "MCR is Mourning Crow. The electric is a high; distinguish the precise electric from the slower regular Wind God Fist. Hellsweep's second hit already spends Tornado. Hold forward on a Heat Engager's contact for Dash, not during a blocked string. No unverified per-input video timestamps or damage claims are attached to these routes.",
  shortcuts: [
    ["electric", 0, "Electric launch", "Stable spin and oki"],
    ["rising", 0, "Blocked low", "Instant Tornado"],
    ["sweep", 0, "Hellsweep", "Tornado already used"],
  ],
  wallReads: { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4 },
  checked: "2 January 2027",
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
    { title: "Season 3 system changes · Bandai Namco", href: sources.patch },
    { title: "Devil Jin current move feed · Okizeme", href: sources.frames },
    { title: "Devil Jin frame data · TekkenDocs", href: sources.docs },
    { title: "Devil Jin punishers · Wavu", href: sources.punish },
    { title: "Season 3 combo notation and conditions · Wavu", href: sources.combos },
    { title: "Season 3 normal launch chapter · RyzingSol 0:04", href: sources.video + "&t=4s" },
    { title: "Season 3 CH chapter · RyzingSol 2:13", href: sources.video + "&t=133s" },
    { title: "Season 3 Heat chapter · RyzingSol 3:11", href: sources.video + "&t=191s" },
    { title: "Season 3 wall chapter · RyzingSol 6:15", href: sources.video + "&t=375s" },
    { title: "B+4 wall chapter · specialist 3:26", href: sources.wallVideo },
    { title: "Devil Jin specialist guide · Vermilion", href: sources.guide },
  ],
};

export function DevilJinGuide() { return <AdvancedGuide guide={guide} />; }
