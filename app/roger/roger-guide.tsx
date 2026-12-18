"use client";
import { useState } from "react";
import {
  GuideClipSection,
  type GuideActiveClip,
} from "../tekken/guide-clip-layout";
import { MoveNotation } from "../tekken/guide-ui";
import { getMatchupNames, getMatchupDataName } from "../tekken/matchup-roster";
import { getOkizemeDatabaseUrl } from "../tekken/opponent-clips";
import { MatchupOpponentProfileSection } from "../tekken/matchup-opponent-sections";
import { Punishment } from "../bryan/punishment";
import { rogerKit } from "./defence";
import { positions, wake, type Choice } from "./pressure";
import {
  sources,
  walls,
  carry,
  groups,
  starters,
  related,
  type Route,
  type Step,
  type Starter,
} from "./routes";
import {
  ROGER_MOVES,
  ROGER_TOOLS,
  ROGER_SOURCES,
  ROGER_THROWS,
  ROGER_MATCHUP_FOCUS,
  ROGER_CHECKED,
  ROGER_DRILLS,
  rogerMove,
} from "./roger-data";
import ui from "../bryan/bryan.module.css";
import css from "./roger.module.css";

const roster = getMatchupNames("roger");
const tabs = [
  "Combos",
  "Wall & oki",
  "Pressure",
  "Punishment",
  "Matchups",
  "Moves",
  "Practice",
] as const;
type Tab = (typeof tabs)[number];
type Choose = (id: string, index?: number) => void;
type Watch = (command: string) => void;
const commands = new Set(ROGER_MOVES.map((m) => m.command));
const display = (input: string) => input.replace(/^hFC\./, "FC.");
function Icon({ input, small = false }: { input: string; small?: boolean }) {
  return (
    <span className={ui.input} role="img" aria-label={input} title={input}>
      <span aria-hidden>
        <MoveNotation
          notation={display(input)}
          size={small ? "sm" : "md"}
          accent="amber"
        />
      </span>
    </span>
  );
}
function Clip({ input, watch }: { input: string; watch: Watch }) {
  const search = input.replace(/~F$/, "");
  if (!commands.has(search)) return <Icon input={input} />;
  return (
    <button
      className={css.clip}
      onClick={() => watch(search)}
      aria-label={"Watch Roger · " + input}
    >
      <Icon input={input} />
      <span aria-hidden>▶</span>
    </button>
  );
}
function Options({
  label,
  names,
  active,
  choose,
}: {
  label: string;
  names: readonly string[];
  active: number;
  choose: (index: number) => void;
}) {
  return (
    <div className={ui.options} role="group" aria-label={label}>
      {names.map((n, i) => (
        <button key={n} aria-pressed={i === active} onClick={() => choose(i)}>
          {n}
        </button>
      ))}
    </div>
  );
}
function contacts(step: Step) {
  return (
    step.count ?? step.input.split(",").filter((x) => /[1-4]/.test(x)).length
  );
}
function Trail({
  steps,
  numbered = false,
  watch,
}: {
  steps: Step[];
  numbered?: boolean;
  watch: Watch;
}) {
  return (
    <ol className={ui.trail} aria-label="Input sequence">
      {steps.map((step, i) => {
        const count = contacts(step);
        const end = steps.slice(0, i + 1).reduce((a, b) => a + contacts(b), 0);
        const number = count > 1 ? end - count + 1 + "–" + end : end;
        return (
          <li
            key={i}
            className={ui.step}
            data-kind={step.event?.startsWith("Heat") ? "heat" : step.event}
          >
            <div className={ui.cue}>
              {numbered && count > 0 && <b>{number}</b>}
              {step.cue}
            </div>
            <Clip input={step.input} watch={watch} />
            {step.event && (
              <div className={ui.tags}>
                <span>
                  {step.event === "T!"
                    ? "T! Tornado"
                    : step.event === "W!"
                      ? "W! Splat"
                      : step.event}
                </span>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
function Evidence({ route, steps }: { route: Route; steps: Step[] }) {
  const [open, setOpen] = useState(false);
  const url =
    typeof route.ref === "number"
      ? "https://tekken8combo.kagewebsite.com/combo/" + route.ref
      : sources[route.ref];
  return (
    <div className={ui.demo}>
      <div className={ui.row}>
        {route.video && (
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "Close video" : "▶ Watch timing"}
          </button>
        )}
        <a href={url} target="_blank" rel="noreferrer">
          {typeof route.ref === "number"
            ? "Route #" + route.ref
            : "Route reference"}{" "}
          ↗
        </a>
        <details className={ui.notation}>
          <summary>Notation</summary>
          <code>
            {steps
              .map((x) => [x.cue, x.input, x.event].filter(Boolean).join(" "))
              .join(" → ")}
          </code>
        </details>
      </div>
      {open && route.video && (
        <>
          <iframe
            className={ui.video}
            title={"Timing · " + route.label}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            src={
              "https://www.youtube-nocookie.com/embed/" +
              route.video +
              "?autoplay=1&playsinline=1&rel=0"
            }
          />
          <a
            href={"https://www.youtube.com/watch?v=" + route.video}
            target="_blank"
            rel="noreferrer"
          >
            Newkyu · open timing example on YouTube ↗
          </a>
        </>
      )}
    </div>
  );
}
function WallResult({ index, watch }: { index: number; watch: Watch }) {
  const r = walls[index];
  return (
    <div>
      <h3>{r.label}</h3>
      <Trail steps={r.steps} watch={watch} />
      <p>{r.why}</p>
      <Evidence key={index} route={r} steps={r.steps} />
    </div>
  );
}
function CarryPicker({ watch }: { watch: Watch }) {
  const [distance, setDistance] = useState(2);
  const selected = carry[distance];
  return (
    <div className={ui.guide}>
      <div className={ui.kicker}>Wall distance after the flip</div>
      <div
        className={ui.distance}
        role="group"
        aria-label="Remaining wall distance"
      >
        {carry.map((c, i) => (
          <button
            key={c.name}
            aria-pressed={i === distance}
            onClick={() => setDistance(i)}
          >
            <svg viewBox="0 0 108 44" aria-hidden>
              <path
                d="M3 38H102V6"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                opacity=".7"
              />
              <path
                d="M96 6v32"
                stroke="#e39a31"
                strokeWidth="6"
                strokeDasharray="4 2"
              />
              <circle
                cx={84 - i * 18}
                cy="20"
                r="7"
                fill={i === 4 ? "#17b4b1" : "#df7824"}
              />
              {i > 0 && (
                <path
                  d={"M" + (94 - i * 18) + " 20H88m-4 -4 4 4-4 4"}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
              )}
            </svg>
            {c.name}
            <small>{c.tip}</small>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {selected.steps.length > 0 && (
          <Trail watch={watch} steps={selected.steps} />
        )}
        <p>{selected.why}</p>
      </div>
      <details className={ui.details} key={distance}>
        <summary>Show the finish on a clean splat</summary>
        <WallResult watch={watch} index={selected.wall} />
      </details>
    </div>
  );
}
function Conversion({
  starter,
  index,
  choose,
  watch,
  wall,
}: {
  starter: Starter;
  index: number;
  choose: Choose;
  watch: Watch;
  wall: (i: number) => void;
}) {
  const route = starter.routes[index];
  const steps = [starter.opener, ...route.steps];
  const shared = related(starter, route);
  const burst = steps.findIndex((x) => x.event === "Heat Burst");
  const dash = steps.findIndex((x) => x.event === "Heat Dash");
  const spin = steps.findIndex((x) => x.event === "T!");
  const through = (n: number) =>
    steps.slice(0, n).reduce((sum, x) => sum + contacts(x), 0);
  const heat =
    burst >= 0
      ? dash >= 0
        ? "Burst → Dash"
        : "Burst ready"
      : starter.group === "Heat" ||
          steps.some((x) => x.event === "Heat only" || x.input.startsWith("H."))
        ? "Start in Heat"
        : route.label === "Engage Heat"
          ? "Engager ready"
          : route.label === "Rage Art"
            ? "Rage required"
            : "No Heat needed";
  return (
    <div className={ui.layout}>
      <aside className={ui.picker}>
        <div className={ui.kicker}>01 / Starter</div>
        <Options
          label="Hit type"
          names={groups}
          active={groups.indexOf(starter.group)}
          choose={(i) =>
            choose(starters.find((x) => x.group === groups[i])!.id)
          }
        />
        <div className={ui.list} role="group" aria-label="Starter">
          {starters
            .filter((x) => x.group === starter.group)
            .map((x) => (
              <button
                key={x.id}
                aria-pressed={x === starter}
                onClick={() => choose(x.id)}
                aria-label={x.name + " · " + x.opener.input}
              >
                <Icon input={x.opener.input} small />
                <span>{x.name}</span>
              </button>
            ))}
        </div>
        <div className={ui.shortcuts}>
          <div className={ui.kicker}>Quick routes</div>
          <button onClick={() => choose("tail", 2)}>
            Tail Launcher <span>105 · Burst to wall →</span>
          </button>
          <button onClick={() => choose("chdf")}>
            CH df+2 <span>Double Rocket →</span>
          </button>
          <button onClick={() => choose("parry", 1)}>
            Low parry <span>Spend Burst →</span>
          </button>
        </div>
      </aside>
      <section className={ui.panel} id="roger-route">
        <div className={ui.kicker}>02 / Conversion</div>
        <div className={ui.title} aria-live="polite">
          <h2>
            {starter.group === "Counter hit" && <em>CH </em>}
            {starter.name}
          </h2>
          <span>{starter.read}</span>
        </div>
        {starter.routes.length > 1 && (
          <Options
            label="Combo route"
            names={starter.routes.map((x) => x.label)}
            active={index}
            choose={(i) => choose(starter.id, i)}
          />
        )}
        <div key={starter.id + ":" + index} className={ui.sequence}>
          <div className={ui.meta}>
            <b>{heat}</b>
            {spin >= 0 && (
              <b>
                {spin === 0
                  ? "T! spent on entry"
                  : route.numbered
                    ? "T! on hit " + through(spin + 1)
                    : "T! · " + steps[spin].cue}
              </b>
            )}
            {burst !== -1 && (
              <b>
                {route.numbered
                  ? "Burst after " + through(burst) + " hits"
                  : "Burst after " + steps[burst - 1].input}
              </b>
            )}
            {route.damage && (
              <b>
                {route.damage} dmg <small>· listed</small>
              </b>
            )}
          </div>
          <Trail watch={watch} steps={steps} numbered={route.numbered} />
          <p className={ui.advice}>{route.why}</p>
          <Evidence route={route} steps={steps} />
          {shared.length > 0 && (
            <div className={ui.shared}>
              <div className={ui.kicker}>Same inputs after</div>
              {shared.map(({ other, index: i }) => (
                <button key={other.id} onClick={() => choose(other.id, i)}>
                  {other.group === "Counter hit"
                    ? "CH "
                    : other.group === "Heat"
                      ? "Heat "
                      : ""}
                  <Icon small input={other.opener.input} />
                </button>
              ))}
            </div>
          )}
          {route.carry ? (
            <CarryPicker watch={watch} />
          ) : (
            route.wall !== undefined &&
            route.wall !== 6 && (
              <div className={ui.next}>
                <div className={ui.kicker}>If the ender splats</div>
                <WallResult watch={watch} index={route.wall} />
              </div>
            )
          )}
          {route.wall === 6 && (
            <div className={ui.next}>
              <div className={ui.kicker}>Read the wake-up</div>
              <Responses
                rows={wake["Rocket reset"]}
                watch={watch}
                choose={choose}
              />
            </div>
          )}
          <button className={ui.link} onClick={() => wall(route.wall ?? 0)}>
            Wall decisions & wake-up reads →
          </button>
          <details className={ui.details}>
            <summary>Input key & damage notes</summary>
            <div className={ui.inline}>
              <Icon input="f" /> Tap <Icon input="F" /> Hold <Icon input="n" />{" "}
              Neutral <Icon input="2+3" /> Burst
            </div>
            <p>
              ROC is Rocket, AST is Astronauts and BOB is Bobbin Dance. The
              numbers above the main routes count contacts. A dash in the label
              is movement before the shown input. Select ▶ for the individual
              move.
            </p>
            <p>
              Listed damage comes from the linked route. Axis, opponent size,
              stage and scaling can change it. Use the wall sketches to judge
              distance visually. They are not measured stage units.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}
function Responses({
  rows,
  watch,
  choose,
}: {
  rows: Choice[];
  watch: Watch;
  choose: Choose;
}) {
  return (
    <div className={css.responses}>
      {rows.map(([read, input, note, id]) => (
        <article key={read} className={css.answer}>
          <div>
            <b>{read}</b>
            <div className={ui.inline}>
              <Clip watch={watch} input={input} />
              {id && (
                <button className={ui.link} onClick={() => choose(id)}>
                  Combo →
                </button>
              )}
            </div>
          </div>
          <p>{note}</p>
        </article>
      ))}
    </div>
  );
}
function Wall({
  start,
  watch,
  choose,
}: {
  start: number;
  watch: Watch;
  choose: Choose;
}) {
  const [selected, set] = useState(start);
  const [oki, pick] = useState(start === 6 ? 0 : 1);
  return (
    <div className={ui.columns}>
      <section className={ui.panel}>
        <div className={ui.kicker}>01 / Wall contact</div>
        <h2>How did they splat?</h2>
        <Options
          label="Wall situation"
          names={walls.map((x) => x.label)}
          active={selected}
          choose={(i) => {
            set(i);
            pick(i === 6 ? 0 : 1);
          }}
        />
        <WallResult watch={watch} index={selected} />
        <details className={ui.details}>
          <summary>Change carry before the wall</summary>
          <CarryPicker watch={watch} />
        </details>
      </section>
      <section className={ui.panel}>
        <div className={ui.kicker}>02 / Wake-up</div>
        <h2>Read their recovery</h2>
        <Options
          label="Knockdown"
          names={Object.keys(wake)}
          active={oki}
          choose={pick}
        />
        <Responses
          rows={Object.values(wake)[oki]}
          watch={watch}
          choose={choose}
        />
        <p>
          These are reads. Record both tech directions, a delayed rise and a
          spring kick from the same knockdown before relying on the timing.
        </p>
      </section>
    </div>
  );
}
function Pressure({ watch, choose }: { watch: Watch; choose: Choose }) {
  const [selected, set] = useState(0);
  const p = positions[selected];
  const [type, change] = useState(0);
  const throws = ROGER_THROWS.filter((x) =>
    [["1"], ["2"], ["1+2"], ["Unbreakable"], ["1 or 2"]][type].includes(
      x.break,
    ),
  );
  return (
    <div className={ui.layout}>
      <aside className={ui.picker}>
        <div className={ui.kicker}>01 / Position</div>
        <div className={css.modes}>
          {positions.map((x, i) => (
            <button
              aria-pressed={i === selected}
              key={x.name}
              onClick={() => set(i)}
            >
              {x.name}
            </button>
          ))}
        </div>
      </aside>
      <section className={ui.panel}>
        <div className={ui.kicker}>02 / {p.state}</div>
        <h2>{p.name}</h2>
        <div className={ui.inline}>
          {p.entries.map((x) => (
            <Clip input={x} watch={watch} key={x} />
          ))}
        </div>
        <p>{p.rule}</p>
        <Responses rows={p.choices} choose={choose} watch={watch} />
        <div className={ui.next}>
          <div className={ui.kicker}>03 / Throw game</div>
          <h3>Which break are they covering?</h3>
          <Options
            label="Throw break"
            names={[
              "1 break",
              "2 break",
              "1+2 break",
              "Unbreakable",
              "Generic",
            ]}
            active={type}
            choose={change}
          />
          <Responses
            rows={throws.map((t) => [
              rogerMove(t.move).name || t.move,
              t.move,
              t.use,
              t.move === "f+2+3"
                ? "throw"
                : t.move === "1+3"
                  ? "throw1"
                  : undefined,
            ])}
            watch={watch}
            choose={choose}
          />
        </div>
      </section>
    </div>
  );
}

function MoveList({ watch, choose }: { watch: Watch; choose: Choose }) {
  const [query, search] = useState("");
  const [role, pick] = useState(0);
  const roles = [
    "All moves",
    "Key moves",
    "ROC",
    "AST",
    "BOB",
    "Heat",
    "Throws",
    "Launchers",
  ];
  const clean = (s: string) => s.toLowerCase().replace(/[ .,\+]/g, "");
  const results = ROGER_MOVES.filter((m) => {
    const key = ROGER_TOOLS.find((t) => t.move === m.command);
    if (
      !clean(
        [m.command, m.name, m.notes, m.startup, m.block, key?.role].join(" "),
      ).includes(clean(query))
    )
      return false;
    if (role === 1) return !!key;
    if (role >= 2 && role <= 4) return m.command.startsWith(roles[role] + ".");
    if (role === 5)
      return /^(BOB|H)\./.test(m.command) || m.notes?.includes("Heat Engager");
    if (role === 6) return m.hitLevel === "t";
    if (role === 7) return starters.some((x) => x.opener.input === m.command);
    return true;
  }).sort(
    (a, b) =>
      Number(clean(b.command) === clean(query)) -
      Number(clean(a.command) === clean(query)),
  );
  return (
    <section className={ui.panel}>
      <div className={ui.kicker}>Reference / {results.length} moves</div>
      <div className={ui.row}>
        <h2>Roger’s movelist</h2>
        <input
          className={css.search}
          type="search"
          aria-label="Search Roger’s moves"
          value={query}
          onChange={(e) => search(e.target.value)}
          placeholder="Command, name, role or frames"
        />
      </div>
      <Options label="Move type" names={roles} active={role} choose={pick} />
      {results.length === 0 && (
        <p>Clear the search or choose another move type.</p>
      )}
      <div className={css.catalogue}>
        {results.map((m) => {
          const tip = ROGER_TOOLS.find((t) => t.move === m.command);
          const route = starters.find((x) => x.opener.input === m.command);
          return (
            <article key={m.command}>
              <div className={ui.row}>
                <b>{m.name || m.command}</b>
                <code>{m.command}</code>
              </div>
              <div className={ui.inline}>
                {m.hitLevel && /\d/.test(m.command) ? (
                  <Clip input={m.command} watch={watch} />
                ) : (
                  <Icon input={m.command} />
                )}
                {route && (
                  <button className={ui.link} onClick={() => choose(route.id)}>
                    {route.group === "Counter hit" ? "CH combo" : "Combo"} →
                  </button>
                )}
              </div>
              <dl className={css.stats}>
                {[
                  ["Startup", m.startup?.replace(/,\s*$/, "")],
                  ["Block", m.hitLevel === "t" ? "Grab" : m.block],
                  ["Hit", m.hit],
                  ["CH", m.counter],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v || "—"}</dd>
                  </div>
                ))}
              </dl>
              {tip && <p>{tip.use}</p>}
              {(tip || m.notes || m.hitLevel) && (
                <details className={ui.notation}>
                  <summary>{m.hitLevel || "Details"} · properties</summary>
                  <p>{tip?.risk}</p>
                  {m.notes && <p>{m.notes}</p>}
                </details>
              )}
            </article>
          );
        })}
      </div>
      <p>
        Reference snapshot from {ROGER_CHECKED}.{" "}
        <a
          className={ui.link}
          href={sources.frames}
          target="_blank"
          rel="noreferrer"
        >
          Current frame data ↗
        </a>
      </p>
    </section>
  );
}
const noteKey = "ninolive.roger.practice-note.v1";
function Practice({ watch }: { watch: Watch }) {
  const [completed, tick] = useState<string[]>([]);
  const [note, edit] = useState("");
  const [status, say] = useState("");
  const [selected, set] = useState(0);
  const drill = ROGER_DRILLS[selected];
  function save(load: boolean) {
    try {
      if (load) {
        const stored = localStorage.getItem(noteKey);
        if (stored === null) {
          say("No saved note on this browser.");
          return;
        }
        edit(stored);
        say("Saved note loaded.");
      } else {
        localStorage.setItem(noteKey, note);
        say("Saved on this browser.");
      }
    } catch {
      say("Local storage is unavailable. Copy your note before closing.");
    }
  }
  return (
    <div className={ui.layout}>
      <aside className={ui.picker}>
        <div className={ui.kicker}>
          {completed.length} / {ROGER_DRILLS.length} complete
        </div>
        <div className={css.modes}>
          {ROGER_DRILLS.map((x, i) => (
            <button
              key={x.title}
              aria-pressed={i === selected}
              onClick={() => set(i)}
            >
              {completed.includes(x.title) ? "✓ " : ""}
              {x.title}
            </button>
          ))}
        </div>
      </aside>
      <section className={ui.panel}>
        <div className={ui.kicker}>Practice / {drill.minutes}</div>
        <h2>{drill.title}</h2>
        <p>{drill.task}</p>
        <div className={ui.inline}>
          {drill.moves.map((m) => (
            <Clip input={m} watch={watch} key={m} />
          ))}
        </div>
        <p>
          <b>Target</b> · {drill.pass}
        </p>
        <label className={ui.inline}>
          <input
            type="checkbox"
            checked={completed.includes(drill.title)}
            onChange={(e) =>
              tick(
                e.target.checked
                  ? [...completed, drill.title]
                  : completed.filter((t) => t !== drill.title),
              )
            }
          />
          Completed this session
        </label>
        <div className={ui.next}>
          <h3>Next-session note</h3>
          <textarea
            rows={5}
            className={css.search}
            aria-label="Next-session note"
            value={note}
            onChange={(e) => {
              edit(e.target.value);
              say("");
            }}
            placeholder="Which recording caught you? What will you change?"
          />
          <div className={ui.actions}>
            <button onClick={() => save(false)}>Save note</button>
            <button onClick={() => save(true)}>Load saved note</button>
            <span role="status">{status}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
export function RogerGuide() {
  const [tab, setTab] = useState<Tab>("Combos");
  const [starter, start] = useState(starters[0]);
  const [variant, setVariant] = useState(0);
  const [finish, setFinish] = useState(0);
  const [opponent, change] = useState("Dragunov");
  const [clip, setClip] = useState<GuideActiveClip | null>(null);
  const [practised, setPractised] = useState(false);
  const clear = () => setClip(null);
  const play = (
    clipKey: string,
    move: { label: string; search: string },
    characterSlug = "roger-jr",
  ) =>
    setClip((old) =>
      old?.clipKey === clipKey ? null : { clipKey, clip: move, characterSlug },
    );
  const watch: Watch = (input) =>
    play("roger-" + input, { label: input, search: input });
  function navigate(next: Tab) {
    clear();
    setTab(next);
    if (next === "Practice") setPractised(true);
    const nav = document.getElementById("roger-tabs");
    if (nav && nav.getBoundingClientRect().top < 0)
      nav.scrollIntoView({ block: "start" });
  }
  function choose(id: string, i = 0) {
    const next = starters.find((x) => x.id === id);
    if (!next?.routes[i]) return;
    start(next);
    setVariant(i);
    clear();
    if (tab !== "Combos") navigate("Combos");
    else {
      const panel = document.getElementById("roger-route");
      if (panel && panel.getBoundingClientRect().top < 0)
        panel.scrollIntoView({ block: "start" });
    }
  }
  function opponentChange(name: string) {
    change(name);
    clear();
  }
  const focus = ROGER_MATCHUP_FOCUS[getMatchupDataName(opponent)];
  return (
    <>
      <nav
        id="roger-tabs"
        className={ui.nav + " " + css.nav}
        aria-label="Roger guide"
      >
        {tabs.map((t) => (
          <button key={t} onClick={() => navigate(t)} aria-pressed={tab === t}>
            {t}
          </button>
        ))}
      </nav>
      <GuideClipSection
        characterSlug="roger-jr"
        activeClip={clip}
        onDismiss={clear}
        getHref={(search, slug) => getOkizemeDatabaseUrl(slug, search)}
        accent="amber"
        contentClassName="grid-cols-1"
      >
        {tab === "Combos" && (
          <Conversion
            starter={starter}
            index={variant}
            choose={choose}
            watch={watch}
            wall={(i) => {
              setFinish(i);
              navigate("Wall & oki");
            }}
          />
        )}
        {tab === "Wall & oki" && (
          <Wall start={finish} choose={choose} watch={watch} />
        )}
        {tab === "Pressure" && <Pressure watch={watch} choose={choose} />}
        {tab === "Moves" && <MoveList watch={watch} choose={choose} />}
        {tab === "Punishment" && (
          <section className={ui.panel}>
            <Punishment
              kit={rogerKit}
              opponent={opponent}
              change={opponentChange}
              roster={roster}
              choose={choose}
              clear={clear}
              play={play}
              active={clip?.clipKey}
              profile={() => navigate("Matchups")}
            />
          </section>
        )}
        {tab === "Matchups" && (
          <section className={ui.panel}>
            <div className={ui.kicker}>
              Matchups / {roster.length} opponents
            </div>
            <div className={ui.inline}>
              <h2>Roger vs</h2>
              <select
                aria-label="Opponent"
                value={opponent}
                onChange={(e) => opponentChange(e.target.value)}
              >
                {roster.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </div>
            <button className={ui.link} onClick={() => navigate("Punishment")}>
              Defend against {opponent} · movement, strings & punishes →
            </button>
            {focus && <p>{focus}</p>}
            <MatchupOpponentProfileSection
              opponentName={opponent}
              activeClipKey={clip?.clipKey}
              onPlayClip={play}
            />
          </section>
        )}
        {practised && (
          <div hidden={tab !== "Practice"}>
            <Practice watch={watch} />
          </div>
        )}
      </GuideClipSection>
      <footer className={ui.footer}>
        <b>References</b>
        {Object.entries(sources).map(([key, url], i) => (
          <a href={url} key={key} target="_blank" rel="noreferrer">
            {
              [
                "Carry & oki",
                "Wavu combos",
                "Newkyu routes",
                "Heat",
                "Rocket",
                "Astronauts",
                "Punishers",
                "Move data",
              ][i]
            }{" "}
            ↗
          </a>
        ))}
        {ROGER_SOURCES.slice(0, 2).map((x) => (
          <a key={x.href} href={x.href} target="_blank" rel="noreferrer">
            {x.title} ↗
          </a>
        ))}
      </footer>
    </>
  );
}
