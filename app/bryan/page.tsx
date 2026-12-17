import type { Metadata } from "next";
import Link from "next/link";
import { BryanGuide } from "./bryan-guide";
import ui from "./bryan.module.css";

export const metadata: Metadata = {
  title: "Bryan Fury combos, Heat routes & wall oki | NinoLive",
  description:
    "Pick a Bryan launcher or counter hit in Tekken 8. See the inputs, Heat Burst timing, wall carry, Snake Eyes finish and tech traps.",
};

export default function BryanPage() {
  return (
    <main className={ui.page}>
      <div className={ui.container}>
        <header className={ui.header}>
          <div>
            <Link className={ui.home} href="/">
              ← NinoLive
            </Link>
            <h1>
              Bryan <em>Fury</em>
            </h1>
          </div>
          <div className={ui.season}>
            <span>Tekken 8</span> Season 03
          </div>
        </header>
        <BryanGuide />
      </div>
    </main>
  );
}
