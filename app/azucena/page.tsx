import type { Metadata } from "next";
import Link from "next/link";
import { AzucenaGuide } from "./azucena-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";

import theme from "../tekken/advanced.module.css";
export const metadata: Metadata = {
  title: "Azucena combos, wall routes & punishment | NinoLive",
  description:
    "Tornado combos, Heat decisions, Heat wall splats, throws and matchup punishment for Azucena in Tekken 8.",
};
export default function AzucenaPage() {
  return (
    <main
      className={
        ui.page + " " + styles.roger + " " + theme.feng + " " + theme.azucena
      }
    >
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>Azucena</h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <AzucenaGuide />
      </div>
    </main>
  );
}
