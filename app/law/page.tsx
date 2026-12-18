import type { Metadata } from "next";
import Link from "next/link";
import { LawGuide } from "./law-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";

import theme from "../tekken/advanced.module.css";
export const metadata: Metadata = {
  title: "Marshall Law combos, stance pressure & punishment | NinoLive",
  description:
    "Dragon Sign cancels, slide pickups, wall routes, Heat timing and matchup punishment for Marshall Law in Tekken 8.",
};
export default function LawPage() {
  return (
    <main
      className={
        ui.page + " " + styles.roger + " " + theme.feng + " " + theme.law
      }
    >
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>
              Marshall <em>Law</em>
            </h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <LawGuide />
      </div>
    </main>
  );
}
