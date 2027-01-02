"use client";

import { useEffect, useState } from "react";
import { clipCommand } from "../tekken/advanced-data";
import { MoveNotation } from "../tekken/guide-ui";
import {
  getOpponentSlug,
  getOkizemeDatabaseUrl,
} from "../tekken/opponent-clips";
import { CHARACTER_PROFILES } from "../tekken/punishment-data";
import {
  plans,
  type Fighter,
  type Action,
  type Read as BryanRead,
} from "./defence-plans";
import {
  hits,
  levels,
  filters,
  findMoves,
  findCommand,
  videoInput,
  outcome,
  branches,
  blockLabel,
  punish,
  type Move,
  type Filter,
} from "./defence";
import css from "./punishment.module.css";

type Read = Omit<BryanRead, "reply" | "alternative"> & {
  reply: string;
  alternative?: string;
};
export type DefenceKit = {
  id: "bryan" | "roger" | "feng" | "lars" | "fahkumram" | "kazuya" | "steve" | "dragunov" | "law" | "shaheen" | "alisa" | "bob" | "ling" | "victor" | "nina" | "anna" | "armor-king" | "asuka" | "azucena" | "claudio" | "clive" | "devil-jin";
  slug: string;
  player: string;
  punish: typeof punish;
  launch: Record<string, string>;
  followUp?: Record<string, [starter: string, label: string]>;
  plans: Record<Fighter, Read[]>;
  whiff: [string, string];
  extra: Utility[];
  source: string;
};
type Controls = {
  choose: (id: string) => void;
  play: (
    key: string,
    clip: { label: string; search: string },
    slug?: string,
  ) => void;
  active?: string;
};
type Context = Controls & {
  kit: DefenceKit;
  slug: string;
  name: Fighter;
  moves: Move[];
  p2: boolean;
  inspect?: (m: Move) => void;
};
type Props = Controls & {
  kit?: DefenceKit;
  opponent: string;
  roster: string[];
  change: (name: string) => void;
  clear: () => void;
  profile: () => void;
};
const launch: Record<string, string> = {
  "f,n,b+2": "jet",
  ws1: "ws1",
  "f+4,1": "long",
  parry: "parry",
};
const directions = {
  SSL: "Step left",
  SSR: "Step right",
  SWL: "Walk left",
  SWR: "Walk right",
};
const firstView = "Match situations";
const loaded = new Map<string, Move[]>();

function groupLabel(m: Move) {
  return m.name || m.command;
}
function Command({ input }: { input: string }) {
  return (
    <span className={css.command} role="img" aria-label={input} title={input}>
      <span aria-hidden>
        <MoveNotation
          notation={input
            .replace("hcf", "b,db,d,df,f")
            .replace("hcb", "f,df,d,db,b")}
          size="sm"
          accent="rose"
        />
      </span>
    </span>
  );
}
function Heights({ move }: { move: Pick<Move, "hitLevel"> }) {
  const seq = hits(move.hitLevel);
  return (
    <span className={css.heights} title={move.hitLevel}>
      {seq.map((h, i) => (
        <span key={i} data-level={h}>
          {levels[h]}
        </span>
      ))}
    </span>
  );
}

function Clip({
  input,
  ctx,
  own = false,
  label,
}: {
  input: string;
  ctx: Context;
  own?: boolean;
  label?: string;
}) {
  const slug = own ? ctx.kit.slug : ctx.slug;
  const text = label ?? (own ? ctx.kit.player : ctx.name) + " · " + input;
  const id = "defence-" + slug + "-" + input;
  // Generic crouch jabs are not listed as standalone character clips.
  if (own && (["d+1", "FC.d+1"].includes(input) || (input==="db+1" && (slug==="dragunov" || slug==="shaheen"))))
    return <Command input={input} />;
  return (
    <button
      type="button"
      aria-label={"Watch " + text}
      className={css.clip}
      aria-pressed={ctx.active === id}
      onClick={() =>
        ctx.play(id, { label: text, search: videoInput(slug, own ? clipCommand(input) : input) }, slug)
      }
    >
      <Command input={input} />
      <span aria-hidden>▶</span>
    </button>
  );
}
function Answer({
  input,
  ctx,
  breaker = false,
}: {
  input: string;
  ctx: Context;
  breaker?: boolean;
}) {
  const followUp = ctx.kit.followUp?.[input];
  if (breaker)
    return (
      <span className={css.breaker}>
        Break <Command input={input} />
      </span>
    );
  if (input === "guard" || input === "whiff")
    return (
      <span className={css.textAnswer}>
        {input === "guard" ? "Hold guard" : "Confirm the miss"}
      </span>
    );
  return (
    <div className={css.wrap}>
      {input === "parry" ? (
        <Command input="df" />
      ) : (
        <Clip input={input} own ctx={ctx} />
      )}
      {ctx.kit.launch[input] && (
        <button
          className={css.link}
          onClick={() => ctx.choose(ctx.kit.launch[input])}
        >
          Combo →
        </button>
      )}
      {followUp && (
        <button className={css.link} onClick={() => ctx.choose(followUp[0])}>
          {followUp[1]} →
        </button>
      )}
    </div>
  );
}
function Response({ action, ctx }: { action: Action; ctx: Context }) {
  const dir = action in directions ? (action as keyof typeof directions) : null;
  const key = dir ? (dir.endsWith("L") !== ctx.p2 ? "u" : "d") : "";
  const input = dir
    ? dir.startsWith("SW")
      ? key + "," + key.toUpperCase()
      : key
    : (
        {
          Backdash: "bb",
          "Block low": "db",
          Duck: "D",
          "Stand guard": "B",
          "Low parry": "df",
          Wait: "B",
        } as Partial<Record<Action, string>>
      )[action];
  return (
    <span className={css.response}>
      {input && <Command input={input} />} {dir ? directions[dir] : action}
    </span>
  );
}
function lookup(ctx: Context, command: string) {
  return findCommand(ctx.moves, command);
}

function MoveFace({ input, ctx }: { input: string; ctx: Context }) {
  const m = lookup(ctx, input);
  return (
    <div className={css.face}>
      <Clip input={input} ctx={ctx} />
      <div className={css.wrap}>
        <code>{input}</code>
        {m && <Heights move={m} />}
      </div>
      {m && ctx.inspect && (
        <button
          className={css.check}
          onClick={() => ctx.inspect?.(m)}
          title="Check frames and alternative endings"
          aria-label={"Check " + input + " in Find a move"}
        >
          {hits(m.hitLevel).at(-1) === "t"
            ? "Throw details"
            : m.block && !m.hitLevel.includes("!")
              ? m.block + " on block"
              : "Move details"}{" "}
          ›
        </button>
      )}
    </div>
  );
}
function Choice({
  read,
  ctx,
  show = true,
}: {
  read: Read;
  ctx: Context;
  show?: boolean;
}) {
  return (
    <div className={css.choice}>
      <div className={css.flow}>
        <div>
          <small>{ctx.name}</small>
          <MoveFace input={read.move} ctx={ctx} />
        </div>
        {show && (
          <>
            <div>
              <small>Defend</small>
              <Response action={read.action} ctx={ctx} />
            </div>
            <div>
              <small>
                {read.action === "Break" ? "Throw break" : ctx.kit.player}
              </small>
              <Answer
                input={read.reply}
                ctx={ctx}
                breaker={read.action === "Break"}
              />
            </div>
          </>
        )}
      </div>
      {show && (
        <>
          <p className={css.lesson}>{read.timing}</p>
          {read.reply === "whiff" && (
            <div className={css.follow}>
              <span>Close standing whiff</span>
              <Answer input={ctx.kit.whiff[0]} ctx={ctx} />
              <span>Long recovery</span>
              <Answer input={ctx.kit.whiff[1]} ctx={ctx} />
            </div>
          )}
          <div className={css.mix}>
            <div>
              <small>Watch for</small>
              <MoveFace input={read.other} ctx={ctx} />
            </div>
            <div>
              <p>{read.change}</p>
              {read.alternative && (
                <Answer
                  input={read.alternative}
                  ctx={ctx}
                  breaker={read.action === "Break"}
                />
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Menu({
  items,
  value,
  set,
  label,
}: {
  items: readonly string[];
  value: string;
  set: (x: string) => void;
  label: string;
}) {
  return (
    <div className={css.menu} role="group" aria-label={label}>
      {items.map((item) => (
        <button
          key={item}
          aria-pressed={value === item}
          onClick={() => set(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

function Practice({
  ctx,
  reads,
  clear,
}: {
  ctx: Context;
  reads: Read[];
  clear: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [reveal, setReveal] = useState(false);
  const read = reads[index];
  return (
    <div className={css.practice}>
      <div className={css.row}>
        <h3>Call the response</h3>
        <b>
          {index + 1} / {reads.length}
        </b>
      </div>
      <p>
        Play the move. Name the escape or punish before revealing it. Then
        record both branches in Practice and randomise playback.
      </p>
      <Choice read={read} ctx={ctx} show={reveal} />
      <div className={css.wrap}>
        <button className={css.primary} onClick={() => setReveal(!reveal)}>
          {reveal ? "Hide answer" : "Reveal answer"}
        </button>
        <button
          className={css.link}
          onClick={() => {
            setIndex((index + 1) % reads.length);
            setReveal(false);
            clear();
          }}
        >
          Next situation →
        </button>
      </div>
    </div>
  );
}

function Patterns({
  ctx,
  reads,
  selected,
  pick,
}: {
  ctx: Context;
  reads: Read[];
  selected: number;
  pick: (n: number) => void;
}) {
  const read = reads[selected];
  return (
    <div className={css.board}>
      <div
        className={css.list}
        role="group"
        aria-label="Recognise the sequence"
      >
        {reads.map((item, i) => (
          <button
            key={item.move}
            aria-pressed={selected === i}
            onClick={() => pick(i)}
          >
            <b>{item.cue}</b>
            <span className={css.wrap}>
              <Command input={item.move} />
              <code>{item.move}</code>
            </span>
          </button>
        ))}
      </div>
      <div className={css.detail}>
        <div className={css.row}>
          <h3>{read.cue}</h3>
          <span className={css.badge}>
            {read.action in directions
              ? read.action
              : read.action === "Break"
                ? "Throw"
                : "On defence"}
          </span>
        </div>
        <Choice read={read} ctx={ctx} />
        <details className={css.tip}>
          <summary>Practise these two recordings</summary>
          <p>
            Record each branch at the same distance. Start with ten random
            repetitions on guard. Use the answer only when you spot the cue.
            Next, delay the second recording and repeat near a wall. Stop trying
            to step if the wall cuts off that side.
          </p>
        </details>
      </div>
    </div>
  );
}

type Utility = [string, string, string];
const extra: Utility[] = [
  [
    "2,3",
    "i10 · point blank",
    "Extra damage and +6 on hit. Use 1,4 if the kick would fall short.",
  ],
  [
    "uf+2,2,2,3",
    "i13 · close",
    "Bloody War for damage when all hits reach. Commit only on a punish.",
  ],
  [
    "uf+2,2,2,2,2,3",
    "i13 · Snake Eyes or Heat",
    "Add the two punches before the kick. The extended wall finish needs the stock or active Heat.",
  ],
  [
    "f+2,1,4",
    "i15 · crouching target",
    "Use the mid string when their recovery goes under Jet Upper.",
  ],
  [
    "f+4,1",
    "i18 · long recovery",
    "Take the reach on a long whiff. Test pushback separately on a block.",
  ],
  [
    "FC.df+2,1",
    "i13 · wall behind them",
    "Stay crouched. Convert the splat while you still have Tornado.",
  ],
  [
    "qcb+2,4",
    "Whiff · at range",
    "Start the sway as they miss, then confirm the second hit. Allow time for the motion.",
  ],
];
const bryanKit: DefenceKit = {
  id: "bryan",
  slug: "bryan",
  player: "Bryan",
  punish,
  launch,
  plans,
  whiff: ["f,n,b+2", "f+4,1"],
  extra,
  source: "https://tekkendocs.com/bryan/meta",
};
function Tools({ ctx }: { ctx: Context }) {
  const [mode, setMode] = useState("Standing");
  const source = CHARACTER_PROFILES[ctx.kit.id];
  const rows: Utility[] =
    mode === "Situational"
      ? ctx.kit.extra
      : (mode === "Standing" ? source.ladder : source.crouchLadder).map((x) => [
          x.move,
          x.frames,
          x.note ?? "",
        ]);
  if (mode === "From crouch")
    rows.unshift([
      ctx.kit.id === "anna"
        ? "d+1"
        : ctx.kit.id === "armor-king"
          ? "FC.1"
          : ctx.kit.id === "asuka" ||
              ctx.kit.id === "roger" ||
              ctx.kit.id === "bob"
            ? "hFC.1"
            : ctx.kit.id === "ling"
              ? "FC.1"
              : "FC.d+1",
      "i10",
      "Take a crouching jab on the smallest low-block window.",
    ]);
  return (
    <>
      <Menu
        items={["Standing", "From crouch", "Situational"]}
        value={mode}
        set={setMode}
        label={ctx.kit.player + " punish type"}
      />
      <div className={css.tools}>
        {rows.map(([input, window, note]) => (
          <article key={input}>
            <small>{window}</small>
            <div className={css.wrap}>
              <Answer ctx={ctx} input={input} />
              {input === "FC.df+2,1" && (
                <button className={css.link} onClick={() => ctx.choose("fc")}>
                  Wall combo →
                </button>
              )}
            </div>
            <p>{note}</p>
          </article>
        ))}
      </div>
    </>
  );
}

function Gap({ m }: { m: Move }) {
  const gap = m.interrupt;
  if (!gap && !m.jails) return null;
  return (
    <div className={css.gap}>
      <small>Inside the string</small>
      {m.jails && (
        <p>
          {m.jailAfter
            ? "Jails after block " +
              m.jailAfter +
              ". Hold guard for the next hit."
            : "Some hits jail. Check the exact timing before ducking or pressing."}
        </p>
      )}
      {gap && (
        <p>
          <strong>
            After block {gap.after} · i{gap.startup} interrupt
          </strong>{" "}
          {gap.startup < 10 ? (
            "Too tight for an i10 jab. Guard the extension."
          ) : (
            <>
              Test{" "}
              <Command
                input={hits(m.hitLevel)[gap.after - 1] === "l" ? "FC.d+1" : "1"}
              />{" "}
              as blockstun ends. Check for evasion, armour and a faster branch
              before committing.
            </>
          )}
        </p>
      )}
    </div>
  );
}

function Detail({
  m,
  ctx,
  open,
}: {
  m: Move;
  ctx: Context;
  open: (m: Move) => void;
}) {
  const list = branches(m, ctx.moves);
  const plan = ctx.kit.plans[ctx.name].find((r) => lookup(ctx, r.move) === m);
  const ans = ctx.kit.punish(m);
  const seq = hits(m.hitLevel);
  const danger =
    m.pushback ||
    (ctx.name === "Paul" && /^(qcf\+2|d,df,f\+2|d\+4,2)/i.test(m.command));
  const posture = m.transition || m.crouches;
  const throwEnd = seq.at(-1) === "t";
  return (
    <div className={css.detail} id="bryan-move-detail">
      <h3>{groupLabel(m)}</h3>
      <div className={css.facts}>
        <Clip input={m.command} ctx={ctx} />
        <code>{m.command}</code>
        <Heights move={m} />
      </div>
      <div className={css.stats}>
        <div>
          <small>Startup</small>
          {m.startup || "—"}
        </div>
        <div>
          <small>{throwEnd ? "Throw defence" : "On block"}</small>
          {outcome(m)}
        </div>
        <div>
          <small>Transition</small>
          {m.transition || "—"}
        </div>
      </div>
      <div className={css.wrap}>
        {m.homing && <span className={css.badge}>Homing</span>}
        {m.armour && <span className={css.badge}>Armour</span>}
      </div>
      <Gap m={m} />
      <div className={css.verdict}>
        {ans ? (
          <>
            <small>
              {ans.crouch ? "From crouch" : "Standing"} · {ans.frames}f{" "}
              {m.block.includes("~") ? "minimum" : ""} window
            </small>
            {ans.input && <Answer input={ans.input} ctx={ctx} />}
            <p>{ans.note}</p>
            {danger && (
              <p>
                <b>Pushback</b> can put this out of reach. Test both near the
                wall and in open space before committing.
              </p>
            )}
            {posture && (
              <p>
                <b>Check recovery.</b> A low stance can avoid a high. A cancel
                or stance entry can change the listed window.
              </p>
            )}
          </>
        ) : (
          <>
            {throwEnd && ["1", "2", "1+2"].includes(m.breakInput) ? (
              <Answer input={m.breakInput} breaker ctx={ctx} />
            ) : (
              <b>{blockLabel(m)}</b>
            )}
            <p>
              {throwEnd
                ? m.breakInput === "none"
                  ? "Avoid the setup. There is no break once the grab connects."
                  : seq.length > 1
                    ? "Check how the throw triggers. A throw on hit and a grab after a blocked string need different answers."
                    : "Read the grab animation and input the break on contact."
                : m.hitLevel.includes("!")
                  ? "Avoid this hit or interrupt the wind-up before it connects."
                  : m.block.includes("~") || m.block.includes("/")
                    ? "Contact frame or stance can change this window. Use the value shown in the replay for the actual block."
                    : "Watch for a continuation before taking your turn. Look for a timing or movement read in Match situations."}
            </p>
          </>
        )}
      </div>
      {plan && (
        <div className={css.plan}>
          <small>In a match · {plan.cue}</small>
          <div className={css.wrap}>
            <Response action={plan.action} ctx={ctx} />
            <Answer
              input={plan.reply}
              ctx={ctx}
              breaker={plan.action === "Break"}
            />
          </div>
          <p>{plan.timing}</p>
          <div className={css.wrap}>
            <b>Watch for</b>
            <Clip ctx={ctx} input={plan.other} />
          </div>
          <p>{plan.change}</p>
          {plan.alternative && (
            <Answer
              input={plan.alternative}
              ctx={ctx}
              breaker={plan.action === "Break"}
            />
          )}
        </div>
      )}
      {!plan && !m.jails && seq.at(-1) === "h" && seq.length > 1 && (
        <p>
          Test a crouch on the last high after blocking the opener. If the hits
          jail, stay standing. Check for a mid alternative below.
        </p>
      )}
      {list.length > 0 && (
        <div className={css.related}>
          <small>
            Same opener · {list.length}{" "}
            {list.length === 1 ? "alternative" : "alternatives"}
          </small>
          <p>
            Record the stop and the extension. The listed block window applies
            only if the attack ends here.
          </p>
          {list.map((x, i) => (
            <button key={x.command + i} onClick={() => open(x)}>
              <code>{x.command}</code>
              <Heights move={x} />
              <b>{outcome(x)} ›</b>
            </button>
          ))}
        </div>
      )}
      <a
        className={css.link}
        target="_blank"
        rel="noreferrer"
        href={getOkizemeDatabaseUrl(ctx.slug, m.command)}
      >
        Full move data ↗
      </a>
    </div>
  );
}

function Finder({
  initial,
  ctx,
  failed,
  retry,
}: {
  ctx: Context;
  failed: boolean;
  retry: () => void;
  initial?: Move;
}) {
  const [search, setSearch] = useState(initial?.command ?? "");
  const [pattern, setPattern] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, select] = useState<Move | undefined>(initial);
  const [page, setPage] = useState(0);
  const results = findMoves(
    ctx.moves,
    search,
    filter,
    pattern,
    ctx.kit.punish,
    Object.keys(ctx.kit.launch),
  );
  const rows = results.slice(page * 8, page * 8 + 8);
  const current = selected ?? rows[0];
  function reset() {
    select(undefined);
    setPage(0);
  }
  function showDetail(m: Move) {
    select(m);
    const panel = document.getElementById("bryan-move-detail");
    if (
      panel &&
      (panel.getBoundingClientRect().top < 0 ||
        panel.getBoundingClientRect().top > window.innerHeight * 0.7)
    )
      panel.scrollIntoView({ block: "start" });
  }
  function changePage(n: number) {
    setPage(n);
    select(undefined);
  }
  if (failed)
    return (
      <div role="status">
        <p>
          Move data is unavailable. The matchup situations and {ctx.kit.player}
          ’s punishes still work.
        </p>
        <button className={css.link} onClick={retry}>
          Retry move list
        </button>
      </div>
    );
  if (!ctx.moves.length) return <p role="status">Loading {ctx.name} moves…</p>;
  return (
    <>
      <div className={css.search}>
        <label>
          Move or input
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              reset();
            }}
            placeholder="Name, command, stance or frames"
          />
        </label>
        <div>
          <b>First hits, in order</b>
          <div className={css.keys}>
            {(["h", "m", "l"] as const).map((k) => (
              <button
                key={k}
                data-level={k}
                disabled={pattern.length >= 8}
                onClick={() => {
                  setPattern(pattern + k);
                  reset();
                }}
              >
                {levels[k]}
              </button>
            ))}
            <button
              disabled={!pattern}
              onClick={() => {
                setPattern(pattern.slice(0, -1));
                reset();
              }}
              aria-label="Undo last hit"
            >
              ⌫
            </button>
          </div>
        </div>
        <button
          className={css.link}
          onClick={() => {
            setPattern("");
            setFilter("All");
            setSearch("");
            reset();
          }}
        >
          Clear all
        </button>
      </div>
      <Menu
        items={filters}
        value={filter}
        set={(v) => {
          setFilter(v as Filter);
          reset();
        }}
        label="Filter by move property"
      />
      <div className={css.row}>
        <div className={css.wrap} aria-live="polite">
          <b>
            {results.length} {results.length === 1 ? "match" : "matches"}
          </b>
          {pattern && (
            <Heights move={{ hitLevel: pattern.split("").join(",") }} />
          )}
        </div>
        {results.length > 8 && (
          <div className={css.wrap}>
            <button
              className={css.link}
              disabled={!page}
              onClick={() => changePage(page - 1)}
            >
              ← Prev
            </button>
            {page + 1} / {Math.ceil(results.length / 8)}
            <button
              className={css.link}
              disabled={(page + 1) * 8 >= results.length}
              onClick={() => changePage(page + 1)}
            >
              Next →
            </button>
          </div>
        )}
      </div>
      {(filter === "Interrupts" || filter === "Jails") && (
        <p className={css.scope}>
          {filter === "Interrupts"
            ? "Documented gaps on block with time for at least an i10 attempt."
            : "Strings with documented jailing hits."}{" "}
          Unlisted strings may have other gaps. Check the timing in Practice.
        </p>
      )}
      {current ? (
        <div className={css.board}>
          <div className={css.list} role="group" aria-label="Matching moves">
            {rows.map((m, i) => (
              <button
                key={m.command + i}
                aria-pressed={current === m}
                onClick={() => showDetail(m)}
              >
                <div className={css.row}>
                  <b>{groupLabel(m)}</b>
                  <code>{outcome(m)}</code>
                </div>
                <div className={css.wrap}>
                  <code>{m.command}</code>
                  <Heights move={m} />
                </div>
              </button>
            ))}
          </div>
          <Detail m={current} ctx={ctx} open={showDetail} />
        </div>
      ) : (
        <p>
          No moves match. Clear a hit or change the filter. Hit order counts
          each impact, including multi-hit attacks.
        </p>
      )}
    </>
  );
}

function Board({
  view,
  setView,
  ctx,
  failed,
  retry,
  clear,
}: {
  ctx: Context;
  failed: boolean;
  retry: () => void;
  view: string;
  setView: (view: string) => void;
  clear: () => void;
}) {
  const [initial, setInitial] = useState<Move>();
  const [selected, setSelected] = useState(0);
  const reads = ctx.kit.plans[ctx.name];
  const views = [
    firstView,
    "Find a move",
    ctx.kit.player + "’s punishes",
    "Drill",
  ];
  return (
    <>
      <Menu
        items={views}
        value={view}
        label="Defence view"
        set={(item) => {
          clear();
          setInitial(undefined);
          setView(item);
        }}
      />
      {view === views[0] && (
        <Patterns
          ctx={{
            ...ctx,
            inspect: (move) => {
              clear();
              setInitial(move);
              setView(views[1]);
              requestAnimationFrame(() =>
                document
                  .getElementById("bryan-move-detail")
                  ?.scrollIntoView({ block: "start" }),
              );
            },
          }}
          reads={reads}
          selected={selected}
          pick={(i) => {
            clear();
            setSelected(i);
          }}
        />
      )}
      {view === views[1] && (
        <Finder initial={initial} ctx={ctx} failed={failed} retry={retry} />
      )}
      {view === views[2] && <Tools ctx={ctx} />}
      {view === views[3] && <Practice ctx={ctx} reads={reads} clear={clear} />}
    </>
  );
}

function References({ ctx }: { ctx: Context }) {
  const slug = ctx.slug === "panda" ? "kuma" : ctx.slug;
  const special = slug === "bob" || slug === "roger-jr";
  const antiOnly = ["king", "zafina"].includes(slug);
  return (
    <div className={css.footer}>
      <a
        target="_blank"
        rel="noreferrer"
        href={
          special
            ? "https://www.keilab.app/tekken-8/how-to-beat-" + slug
            : antiOnly
              ? "https://tekkendocs.com/" + slug + "/antistrat"
              : "https://tekkendocs.com/t8/" + slug + "/guide"
        }
      >
        Matchup notes ↗
      </a>
      {!special &&
        !antiOnly &&
        ![
          "anna",
          "armor-king",
          "clive",
          "fahkumram",
          "heihachi",
          "kunimitsu",
          "lidia",
          "miary-zo",
          "shaheen",
        ].includes(slug) && (
          <a
            target="_blank"
            rel="noreferrer"
            href={"https://tekkendocs.com/" + slug + "/antistrat"}
          >
            Anti-strats ↗
          </a>
        )}
      <a
        target="_blank"
        rel="noreferrer"
        href={getOkizemeDatabaseUrl(ctx.slug, "")}
      >
        Okizeme move data ↗
      </a>
      <a target="_blank" rel="noreferrer" href={ctx.kit.source}>
        {ctx.kit.player} punishers ↗
      </a>
    </div>
  );
}

export function Punishment({
  kit = bryanKit,
  opponent,
  roster,
  change,
  clear,
  profile,
  ...controls
}: Props) {
  const slug = getOpponentSlug(opponent)!;
  const name = opponent.replace(/ \(mirror\)$/, "") as Fighter;
  const [view, setView] = useState(firstView);
  const [p2, setP2] = useState(false);
  const [data, setData] = useState<{
    key: string;
    moves: Move[];
    failed?: boolean;
  }>();
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (loaded.has(slug)) return;
    const controller = new AbortController();
    fetch("/api/bryan-defence?v=2&character=" + encodeURIComponent(slug), {
      signal: controller.signal,
    })
      .then(async (r) => {
        if (!r.ok) throw Error();
        return (await r.json()) as Move[];
      })
      .then((moves) => {
        if (controller.signal.aborted) return;
        loaded.set(slug, moves);
        setData({ key: slug, moves });
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setData({ key: slug, moves: [], failed: true });
      });
    return () => controller.abort();
  }, [slug, attempt]);
  const current = data?.key === slug ? data : undefined;
  const ctx: Context = {
    ...controls,
    kit,
    slug,
    name,
    moves: current?.moves ?? loaded.get(slug) ?? [],
    p2,
  };
  return (
    <div className={css.root}>
      <div className={css.row}>
        <div>
          <small>Punishment / {roster.length} opponents</small>
          <div className={css.wrap}>
            <h2>{kit.player} vs</h2>
            <select
              aria-label="Opponent"
              value={opponent}
              onChange={(e) => change(e.target.value)}
            >
              {roster.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
        </div>
        <div className={css.side}>
          <small>{kit.player}’s screen side</small>
          <Menu
            label={kit.player + "’s screen side"}
            items={["Left · P1", "Right · P2"]}
            value={p2 ? "Right · P2" : "Left · P1"}
            set={(side) => setP2(side === "Right · P2")}
          />
        </div>
      </div>
      <Board
        key={slug}
        view={view}
        setView={setView}
        ctx={ctx}
        failed={!!current?.failed}
        retry={() => {
          setData(undefined);
          setAttempt((i) => i + 1);
        }}
        clear={clear}
      />
      <p className={css.fine}>
        Step directions are {kit.player}’s own left and right. Switching sides
        flips the movement arrows. Move commands use standard P1 notation. Test
        timing against delayed attacks, stance cancels and wall angles.
      </p>
      <div className={css.row}>
        <button className={css.link} onClick={profile}>
          View {name}’s game plan →
        </button>
        <References ctx={ctx} />
      </div>
    </div>
  );
}
