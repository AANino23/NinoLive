import type { Metadata } from "next";
import Link from "next/link";
import { FahkumramGuide } from "./fahkumram-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";

import theme from "../tekken/advanced.module.css";
export const metadata: Metadata = {
  title: "Fahkumram combos, stance pressure & punishment | NinoLive",
  description:
    "Fahkumram’s launch routes, just-frame kicks, Garuda Force, Rama pressure and matchup punishes in Tekken 8.",
};
export default function FahkumramPage() {
  return (
    <main
      className={
        ui.page + " " + styles.roger + " " + theme.feng + " " + theme.fahkumram
      }
    >
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>Fahkumram</h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <FahkumramGuide />
      </div>
    </main>
  );
}
