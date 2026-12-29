import type { Metadata } from "next";
import Link from "next/link";
import { ArmorKingGuide } from "./armor-king-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";

import theme from "../tekken/advanced.module.css";
export const metadata: Metadata = {
  title: "Armor King combos, wall routes & punishment | NinoLive",
  description:
    "Tornado combos, Heat decisions, Heat wall splats, throws and matchup punishment for Armor King in Tekken 8.",
};
export default function ArmorKingPage() {
  return (
    <main
      className={
        ui.page + " " + styles.roger + " " + theme.feng + " " + theme.armorking
      }
    >
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>Armor King</h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <ArmorKingGuide />
      </div>
    </main>
  );
}
