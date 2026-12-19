import type { Metadata } from "next";
import Link from "next/link";
import { AlisaGuide } from "./alisa-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";

import theme from "../tekken/advanced.module.css";
export const metadata: Metadata = {
  title: "Alisa combos, DES pressure & punishment | NinoLive",
  description:
    "Launch routes, Heat timing, Destructive Form and boot pressure, wall finishes and matchup punishment for Alisa in Tekken 8.",
};
export default function AlisaPage() {
  return (
    <main
      className={
        ui.page + " " + styles.roger + " " + theme.feng + " " + theme.alisa
      }
    >
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>Alisa</h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <AlisaGuide />
      </div>
    </main>
  );
}
