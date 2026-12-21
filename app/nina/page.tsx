import type { Metadata } from "next";
import Link from "next/link";
import { NinaGuide } from "./nina-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";

import theme from "../tekken/advanced.module.css";
export const metadata: Metadata = {
  title: "Nina Williams combos, Sidestep pressure & punishment | NinoLive",
  description:
    "Tornado combos, Sidestep and Sway pressure, Heat wall splats, throws and matchup punishment for Nina Williams in Tekken 8.",
};
export default function NinaPage() {
  return (
    <main
      className={
        ui.page + " " + styles.roger + " " + theme.feng + " " + theme.nina
      }
    >
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>Nina Williams</h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <NinaGuide />
      </div>
    </main>
  );
}
