import type { Metadata } from "next";
import Link from "next/link";
import { LarsGuide } from "./lars-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";

import theme from "../tekken/advanced.module.css";
export const metadata: Metadata = {
  title: "Lars Alexandersson combos, stance pressure & punishment | NinoLive",
  description:
    "Convert Blue Bolt, Ark Blast and counter hits. See Dynamic, Silent and Limited Entry transitions, Heat routes and wall punishes.",
};
export default function LarsPage() {
  return (
    <main className={ui.page + " " + styles.roger + " " + theme.lars}>
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>
              Lars <em>Alexandersson</em>
            </h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <LarsGuide />
      </div>
    </main>
  );
}
