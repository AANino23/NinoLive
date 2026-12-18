import type { Metadata } from "next";
import Link from "next/link";
import { SteveGuide } from "./steve-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";

import theme from "../tekken/advanced.module.css";
export const metadata: Metadata = {
  title: "Steve Fox combos, stance pressure & punishment | NinoLive",
  description:
    "Quick Hook conversions, Ducking cancels, Lion Heart pressure, wall finishes and matchup punishment for Steve Fox in Tekken 8.",
};
export default function StevePage() {
  return (
    <main
      className={
        ui.page + " " + styles.roger + " " + theme.feng + " " + theme.steve
      }
    >
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>
              Steve <em>Fox</em>
            </h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <SteveGuide />
      </div>
    </main>
  );
}
