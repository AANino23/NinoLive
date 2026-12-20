import type { Metadata } from "next";
import Link from "next/link";
import { LingGuide } from "./ling-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";

import theme from "../tekken/advanced.module.css";
export const metadata: Metadata = {
  title: "Ling Xiaoyu combos, Hypnotist pressure & punishment | NinoLive",
  description:
    "Launch routes, Heat Burst timing, Phoenix and Hypnotist pressure, wall finishes and matchup punishment for Ling Xiaoyu in Tekken 8.",
};
export default function LingPage() {
  return (
    <main
      className={
        ui.page + " " + styles.roger + " " + theme.feng + " " + theme.ling
      }
    >
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>Ling Xiaoyu</h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <LingGuide />
      </div>
    </main>
  );
}
