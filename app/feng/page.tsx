import type { Metadata } from "next";
import Link from "next/link";
import { FengGuide } from "./feng-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";

import theme from "../tekken/advanced.module.css";
export const metadata: Metadata = {
  title: "Feng Wei combos, stance pressure & punishment | NinoLive",
  description:
    "Pick Feng’s launch, counter hit or sweep. See when to spend Tornado, use the Heat wall spike or bait a whiff with Kenpo.",
};
export default function FengPage() {
  return (
    <main className={ui.page + " " + styles.roger + " " + theme.feng}>
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>
              Feng <em>Wei</em>
            </h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <FengGuide />
      </div>
    </main>
  );
}
