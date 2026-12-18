import type { Metadata } from "next";
import Link from "next/link";
import { KazuyaGuide } from "./kazuya-guide";
import ui from "../bryan/bryan.module.css";
import styles from "../roger/roger.module.css";

import theme from "../tekken/advanced.module.css";
export const metadata: Metadata = {
  title:
    "Kazuya Mishima combos, electric punishes & wavedash pressure | NinoLive",
  description:
    "Kazuya’s electric punish windows, Twin Pistons routes, wall carry, wavedash setups and matchup defence in Tekken 8.",
};
export default function KazuyaPage() {
  return (
    <main
      className={
        ui.page + " " + styles.roger + " " + theme.lars + " " + theme.kazuya
      }
    >
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>
              Kazuya <em>Mishima</em>
            </h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span>Season 03
          </div>
        </header>
        <KazuyaGuide />
      </div>
    </main>
  );
}
