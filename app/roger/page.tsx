import type { Metadata } from "next";
import Link from "next/link";
import { RogerGuide } from "./roger-guide";
import ui from "../bryan/bryan.module.css";
import styles from "./roger.module.css";

export const metadata: Metadata = {
  title: "Roger Jr. combos, stance pressure & punishment | NinoLive",
  description:
    "Choose a Roger Jr. launcher, counter hit or Heat entry in Tekken 8. See the inputs, wall carry, wake-up reads, stance options and matchup defence.",
};
export default function RogerPage() {
  return (
    <main className={ui.page + " " + styles.roger}>
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>
              Roger <em>Jr.</em>
            </h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <RogerGuide />
      </div>
    </main>
  );
}
