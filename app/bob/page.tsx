import type { Metadata } from "next";
import Link from "next/link";
import { BobGuide } from "./bob-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";

import theme from "../tekken/advanced.module.css";
export const metadata: Metadata = {
  title: "Bob combos, stance pressure & punishment | NinoLive",
  description:
    "United Step routes, Spinner Ball pressure, wall splats and matchup punishment for Bob in Tekken 8.",
};
export default function BobPage() {
  return (
    <main
      className={
        ui.page + " " + styles.roger + " " + theme.feng + " " + theme.bob
      }
    >
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>Bob</h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <BobGuide />
      </div>
    </main>
  );
}
