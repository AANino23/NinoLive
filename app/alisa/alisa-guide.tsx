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
  // RyzingSol Season 3 guide chapters, read from the video description.
  chapter(route, starter) {
    const video = "A51M5wxLOiI";
    if (!starter) return [video, 414, "Wall"];
    if (route.carry) return [video, 473, "Carry"];
    if (starter.group === "Heat") return [video, 263, "Heat"];
    if (route.reset === "Mini-combo") return [video, 332, "Follow-up"];
    if (starter.group === "Counter hit") return [video, 180, "Counter hit"];
    return [video, 5, "Launcher"];
  },
  kit: defence("alisa"),
  roster: getMatchupNames("alisa"),
  accent: "fuchsia",
  stances: ["DES", "DBT", "SBT"],
  key: "DES is Destructive Form (d+1+2 or 1+2 after a marked move). DBT is Dual Boot and SBT is Boot. On the standard ender, hold f+3 as Brute Force Attack connects to enter Dual Boot. This guide uses Okizeme notation, so Wavu's u+1 and u+4,4 appear as uf+1 and uf+4,4. No verified Heat Burst juggle is listed, so Heat routes use Heat Dash.",
  shortcuts: [
    ["inbound", 0, "Standard launch", "Brute Force ender"],
    ["session", 0, "Heat Engager", "Heat Dash"],
    ["kicks", 0, "Long whiff", "Boot follow-up"],
  ],
  recall,
  checked: "19 December 2026",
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
    { title: "Punish windows", href: "https://wavu.wiki/t/Alisa_punishers" },
    { title: "Pressure & punishes", href: sources.guide },
    { title: "Move data", href: sources.frames },
    { title: "Anti-strats", href: "https://tekkendocs.com/alisa/antistrat" },
    {
      title: "Season 3 patch notes",
      href: "https://www.bandainamcoent.com/news/tekken-8-patch-notes-v3-00",
    },
  ],
};
export function AlisaGuide() {
  return <AdvancedGuide guide={guide} />;
}
