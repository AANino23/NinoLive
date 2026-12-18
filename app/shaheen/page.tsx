import type { Metadata } from "next";
import Link from "next/link";
import { ShaheenGuide } from "./shaheen-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";

import theme from "../tekken/advanced.module.css";
export const metadata: Metadata = {
  title: "Shaheen combos, stance pressure & punishment | NinoLive",
  description:
    "Stealth Step loops, slide pressure, guard breaks, wall routes and matchup punishment for Shaheen in Tekken 8.",
};
export default function ShaheenPage() {
  return (
    <main
      className={
        ui.page + " " + styles.roger + " " + theme.feng + " " + theme.shaheen
      }
    >
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>Shaheen</h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <ShaheenGuide />
      </div>
    </main>
  );
}
