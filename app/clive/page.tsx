import type { Metadata } from "next";
import Link from "next/link";
import { CliveGuide } from "./clive-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";
import theme from "../tekken/advanced.module.css";

export const metadata: Metadata = {
  title: "Clive Rosfield Phoenix Shift combos & punishment | NinoLive",
  description:
    "Season 3 Clive guide: sword launch and counter-hit routes, Heat Burst timing, Phoenix Shift, wall splats and punish plans for all 43 opponents.",
};

export default function ClivePage() {
  return (
    <main className={ui.page + " " + styles.roger + " " + theme.feng + " " + theme.clive}>
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">← NinoLive</Link>
            <h1>Clive Rosfield</h1>
          </div>
          <div className={ui.season}><span>Tekken 8</span>Season 03</div>
        </header>
        <p className={ui.kicker}>Move and route sources checked 1 January 2027 · v3.03.06</p>
        <CliveGuide />
      </div>
    </main>
  );
}
