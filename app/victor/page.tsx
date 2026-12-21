import type { Metadata } from "next";
import Link from "next/link";
import { VictorGuide } from "./victor-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";

import theme from "../tekken/advanced.module.css";
export const metadata: Metadata = {
  title: "Victor Chevalier combos, Iai pressure & punishment | NinoLive",
  description:
    "Iai and Perfumer loops, Heat Burst timing, wall Tornado finishes, stance mix-ups and matchup punishment for Victor Chevalier in Tekken 8.",
};
export default function VictorPage() {
  return (
    <main
      className={
        ui.page + " " + styles.roger + " " + theme.feng + " " + theme.victor
      }
    >
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>Victor Chevalier</h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <VictorGuide />
      </div>
    </main>
  );
}
