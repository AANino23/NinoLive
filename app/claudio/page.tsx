import type { Metadata } from "next";
import Link from "next/link";
import { ClaudioGuide } from "./claudio-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";
import theme from "../tekken/advanced.module.css";

export const metadata: Metadata = {
  title: "Claudio Starburst combos, wall routes & punishment | NinoLive",
  description:
    "Season 3 Claudio guide: Starburst launch routes, Heat timing, wall splats, pressure decisions and 43 opponent punish plans.",
};

export default function ClaudioPage() {
  return (
    <main className={ui.page + " " + styles.roger + " " + theme.feng + " " + theme.claudio}>
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">← NinoLive</Link>
            <h1>Claudio Serafino</h1>
          </div>
          <div className={ui.season}><span>Tekken 8</span>Season 03</div>
        </header>
        <p className={ui.kicker}>Move and route sources checked 31 December 2026 · v3.03.06</p>
        <ClaudioGuide />
      </div>
    </main>
  );
}
