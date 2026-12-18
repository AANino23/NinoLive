import type { Metadata } from "next";
import Link from "next/link";
import { DragunovGuide } from "./dragunov-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";

import theme from "../tekken/advanced.module.css";
export const metadata: Metadata = {
  title: "Sergei Dragunov combos, stance pressure & punishment | NinoLive",
  description:
    "Running 2, Sneak cancels, wall carry, Pigeon Roll oki and matchup punishment for Dragunov in Tekken 8.",
};
export default function DragunovPage() {
  return (
    <main
      className={
        ui.page + " " + styles.roger + " " + theme.feng + " " + theme.dragunov
      }
    >
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>Dragunov</h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <DragunovGuide />
      </div>
    </main>
  );
}
