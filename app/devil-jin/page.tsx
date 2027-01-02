import type { Metadata } from "next";
import Link from "next/link";
import { DevilJinGuide } from "./devil-jin-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";
import theme from "../tekken/advanced.module.css";

export const metadata: Metadata = {
  title: "Devil Jin combos, Mourning Crow & punishment | NinoLive",
  description: "Season 3 Devil Jin guide: electric and hellsweep routes, Heat timing, wall decisions, Mourning Crow pressure and 43 matchup plans.",
};

export default function DevilJinPage() {
  return <main className={ui.page + " " + styles.roger + " " + theme.feng + " " + theme.deviljin}>
    <div className={ui.container}>
      <header className={ui.header}>
        <div><Link className={ui.home} href="/">← NinoLive</Link><h1>Devil Jin</h1></div>
        <div className={ui.season}><span>Tekken 8</span>Season 03</div>
      </header>
      <p className={ui.kicker}>Move feed and route references checked 2 January 2027</p>
      <DevilJinGuide />
    </div>
  </main>;
}
