"use client";

import { useState } from "react";
import { Trail, type ProTechProps } from "../tekken/advanced-guide";
import { starters } from "./routes";
import { techniques, type Technique } from "./pro-tech";
import ui from "../bryan/bryan.module.css";
import css from "./pro-tech.module.css";

const number = (i: number) => String(i + 1).padStart(2, "0");

function WallSwap() {
  return (
    <figure
      className={css.swap}
      aria-label="Roger starts at the wall. After the 2 break, the rival has their back to the wall."
    >
      {["Before", "After break"].map((stage) => (
        <div key={stage}>
          <span>{stage}</span>
          <div>
            <b>Wall</b>
            <strong>Roger</strong>
            <span>Rival</span>
          </div>
        </div>
      ))}
    </figure>
  );
}

function Play({
  technique,
  watch,
  choose,
  clear,
}: Pick<ProTechProps, "watch" | "choose" | "clear"> & {
  technique: Technique;
}) {
  const [active, setActive] = useState(0);
  const example = technique.options[active];
  const route = starters.find((entry) => entry.id === example.route);
  return (
    <>
      <h2>{technique.title}</h2>
      <p>{technique.cue}</p>
      <h3>{technique.question}</h3>
      <div className={ui.options} role="group" aria-label={technique.question}>
        {technique.options.map(({ when }, i) => (
          <button
            key={when}
            aria-pressed={i === active}
            onClick={() => {
              clear();
              setActive(i);
            }}
          >
            {when}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div className={ui.meta}>
          <b>{example.result}</b>
          {technique.id === "wall-swap" && active === 0 && <WallSwap />}
        </div>
        <Trail steps={example.steps} watch={watch} />
        <p>{example.play}</p>
        <p className={css.caution}>
          <b>Risk</b> {example.risk}
        </p>
        {route && (
          <button className={ui.link} onClick={() => choose(route.id)}>
            {route.name} combo →
          </button>
        )}
      </div>
      <div className={ui.details}>
        <div className={ui.kicker}>Practice mode</div>
        <p>{technique.drill}</p>
        <div className={css.links}>
          {technique.sources.map(([label, href]) => (
            <a key={href} href={href} target="_blank" rel="noreferrer">
              {label} ↗
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

export function RogerProTech({ topic, select, ...tools }: ProTechProps) {
  const index = Math.max(
    0,
    techniques.findIndex((t) => t.id === topic),
  );
  const selected = techniques[index];
  const count = techniques.length;
  return (
    <div className={ui.layout}>
      <aside className={ui.picker + " " + css.picker}>
        <div className={ui.kicker}>Pro tech / {count} setups</div>
        <div className={css.menu} role="group" aria-label="Techniques">
          {techniques.map((t, i) => (
            <button
              key={t.id}
              onClick={() => select(t.id)}
              aria-pressed={t === selected}
            >
              <span>{number(i)}</span>
              {t.name}
            </button>
          ))}
        </div>
        <select
          className={css.mobile}
          aria-label="Choose a technique"
          value={selected.id}
          onChange={(e) => select(e.target.value)}
        >
          {techniques.map((t, i) => (
            <option key={t.id} value={t.id}>
              {number(i)} · {t.name}
            </option>
          ))}
        </select>
      </aside>
      <section
        className={ui.panel + " " + css.panel}
        aria-label="Roger Jr. pro tech"
      >
        <div className={ui.row}>
          <div className={ui.kicker}>
            {number(index)} / {count} · {selected.name}
          </div>
          <div className={css.arrows}>
            <button
              aria-label="Previous technique"
              onClick={() => select(techniques[(index + count - 1) % count].id)}
            >
              ←
            </button>
            <button
              aria-label="Next technique"
              onClick={() => select(techniques[(index + 1) % count].id)}
            >
              →
            </button>
          </div>
        </div>
        <Play key={selected.id} technique={selected} {...tools} />
      </section>
    </div>
  );
}
