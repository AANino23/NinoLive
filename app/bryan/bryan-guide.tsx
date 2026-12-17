"use client";

import { useState } from "react";
import {
  GuideClipSection,
  type GuideActiveClip,
} from "../tekken/guide-clip-layout";
import { MoveNotation } from "../tekken/guide-ui";
import { MatchupOpponentProfileSection } from "../tekken/matchup-opponent-sections";
import { MatchupPunishmentSection } from "../tekken/matchup-punishment";
import {
  getMatchupNames,
  getAdditionalMatchupBriefing,
} from "../tekken/matchup-roster";
import { getOkizemeDatabaseUrl } from "../tekken/opponent-clips";
import { CHARACTER_PROFILES } from "../tekken/punishment-data";
import {
  countHits,
  footage,
  gatling,
  groups,
  move,
  siblings,
  sources,
  starters,
  wallOptions,
  type Route,
  type Starter,
  type Step,
  type Video,
} from "./routes";
import ui from "./bryan.module.css";

const sections = [
  "Combos",
  "Wall & oki",
  "Pressure",
  "Punishment",
  "Matchups",
] as const;
type Section = (typeof sections)[number];
type Choose = (id: string, route?: number) => void;
const roster = getMatchupNames("bryan");

function Input({ value, small = false }: { value: string; small?: boolean }) {
  return (
    <span className={ui.input} role="img" aria-label={value} title={value}>
      <span aria-hidden="true">
        <MoveNotation
          notation={value}
          size={small ? "sm" : "md"}
          accent="rose"
        />
      </span>
    </span>
  );
}

function Trail({
  steps,
  numbered = false,
}: {
  steps: Step[];
  numbered?: boolean;
}) {
  return (
    <ol className={ui.trail}>
      {steps.map((step, i) => {
        const count = countHits(step);
        const hits = steps
          .slice(0, i + 1)
          .reduce((sum, item) => sum + countHits(item), 0);
        const heat = step.event?.startsWith("Heat");
        const number =
          count > 1 ? hits - count + 1 + "–" + hits : count ? hits : "•";
        return (
          <li
            key={i}
            data-kind={heat ? "heat" : step.event}
            className={ui.step}
          >
            <div className={ui.cue}>
              {numbered && <b>{number}</b>}
              {step.cue ?? (i === 0 ? "Start" : "Link")}
            </div>
            <Input value={step.input} />
            {(step.event || step.eyes) && (
              <div className={ui.tags}>
                {step.event && (
                  <span>
                    {step.event === "T!"
                      ? "T! Flip"
                      : step.event === "W!"
                        ? "W! Splat"
                        : step.event}
                  </span>
                )}
                {step.eyes && <strong>+ Snake Eyes</strong>}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function Demo({ video }: { video: Video }) {
  const [open, setOpen] = useState(false);
  const [creator, sec] = video;
  const time = Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
  const id = footage[creator];
  return (
    <div className={ui.demo}>
      <div className={ui.row}>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "× Close video" : "▶ Watch timing"} · {time}
        </button>
        <a
          href={`https://www.youtube.com/watch?v=${id}&t=${sec}s`}
          target="_blank"
          rel="noreferrer"
        >
          {creator} on YouTube ↗
        </a>
      </div>
      {open && (
        <iframe
          className={ui.video}
          title={creator + " combo at " + time}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          src={`https://www.youtube-nocookie.com/embed/${id}?start=${sec}&autoplay=1&playsinline=1&rel=0`}
        />
      )}
    </div>
  );
}

function Reference({ route }: { route: Route }) {
  if (route.video) return <Demo key={route.video.join()} video={route.video} />;
  return (
    route.source && (
      <a
        className={ui.source}
        href={sources[route.source]}
        target="_blank"
        rel="noreferrer"
      >
        {route.source === "docs" ? "TekkenDocs" : "Wavu"} · route reference ↗
      </a>
    )
  );
}

function Options({
  label,
  values,
  selected,
  onChoose,
}: {
  label: string;
  values: readonly string[];
  selected: number;
  onChoose: (i: number) => void;
}) {
  return (
    <div className={ui.options} role="group" aria-label={label}>
      {values.map((value, i) => (
        <button
          key={value}
          type="button"
          aria-pressed={selected === i}
          onClick={() => onChoose(i)}
        >
          {value}
        </button>
      ))}
    </div>
  );
}

function WallPicker({ after }: { after?: Route["wall"] }) {
  const [stock, setStock] = useState(after !== "empty");
  const [selected, setSelected] = useState(0);
  const available = wallOptions.filter((item) => {
    if (!after) return true;
    if (item.steps.some((step) => step.event === "T!")) return false;
    return stock || !item.steps.includes(gatling);
  });
  const option = available[selected];
  return (
    <div className={ui.wallPicker}>
      {after === "empty" && (
        <label className={ui.inline}>
          <input
            type="checkbox"
            checked={stock}
            onChange={(e) => {
              setStock(e.target.checked);
              setSelected(0);
            }}
          />
          Already had Snake Eyes
        </label>
      )}
      <Options
        label="Wall condition or goal"
        values={available.map((x) => x.label)}
        selected={selected}
        onChoose={setSelected}
      />
      <Trail steps={option.steps} />
      <p>{option.why}</p>
      <Reference route={option} />
    </div>
  );
}

function CarryGuide() {
  const choices = [
    {
      label: "At wall",
      count: 0,
      why: "If the flip already splats, stop. Close the gap and take the wall combo while their shoulders are high.",
      steps: [],
    },
    {
      label: "Break",
      count: 1,
      why: "A breakable wall is one contact away. Take the two-fist hit directly and reassess after the break.",
      steps: [move("qcf+1+2", "Break")],
    },
    {
      label: "Near",
      count: 2,
      why: "When the full ender would splat early, skip b+3. Go straight into the two punches to keep the splat high.",
      steps: [move("qcf+2,1", "Short carry")],
    },
    {
      label: "Far",
      count: 3,
      why: "Default after a long juggle. Dash in for the kick and both punches. If you still need Snake Eyes, the 2,4 version earns it.",
      steps: [move("b+3~F,2,1", "Dash")],
    },
    {
      label: "Stretch",
      count: 4,
      why: "Short juggle only. Delay Slither 2,1 for extra reach. At seven hits into Tornado this can drop. Switch to the three-hit ender.",
      steps: [move("b+2,1~F", "Dash"), move("2,1", "Delay")],
    },
  ];
  const [choice, setChoice] = useState(3);
  const active = choices[choice];
  return (
    <div className={ui.guide}>
      <h3>Distance after Tornado</h3>
      <p>
        Replace the carry ender at the flip. Count contacts and check height.
        Axis and stage position change the distance.
      </p>
      <div
        className={ui.distance}
        role="group"
        aria-label="Space left after Tornado"
      >
        {choices.map((x, i) => (
          <button
            key={x.label}
            onClick={() => setChoice(i)}
            aria-pressed={i === choice}
          >
            <svg viewBox="0 0 94 34" aria-hidden="true">
              <path
                d="M4 29H87V3M91 29V3"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
              <path
                d={`M${80 - 16 * i} 22 Q${81 - 8 * i} 0 85 15`}
                fill="none"
                stroke="currentColor"
                strokeDasharray="2 2"
              />
              {Array.from({ length: i + 1 }, (_, j) => (
                <circle
                  key={j}
                  cx={80 - 16 * j}
                  cy={j === i ? 22 : 14}
                  r={j === i ? 5 : 3}
                  fill={j === i ? "#fb405e" : "currentColor"}
                />
              ))}
            </svg>
            {x.label}
            <small>
              +{x.count} {i === 1 ? "hit" : "hits"}
            </small>
          </button>
        ))}
      </div>
      {active.steps.length > 0 && <Trail steps={active.steps} />}
      <p>{active.why}</p>
      {choice === 3 && (
        <div className={ui.inline}>
          Stock route <Input value="b+3~F,2,4" /> <b>+ Snake Eyes</b>
        </div>
      )}
      {choice >= 3 && (
        <Demo key={choice} video={["TheFURY", choice === 4 ? 481 : 474]} />
      )}
    </div>
  );
}

function starterStep(starter: Starter) {
  return (
    starter.first ??
    move(starter.input, starter.group === "Counter hit" ? "CH" : "Launch")
  );
}

function resource(steps: Step[]) {
  const burst = steps.some((s) => s.event === "Heat Burst");
  const dash = steps.some((s) => s.event === "Heat Dash");
  return burst
    ? dash
      ? "Burst → Dash"
      : "Heat unused"
    : dash
      ? "Start in Heat"
      : "No Heat needed";
}

function Combo({
  starter,
  index,
  choose,
  onWall,
}: {
  starter: Starter;
  index: number;
  choose: Choose;
  onWall: () => void;
}) {
  const route = starter.routes[index];
  const related = siblings(starter, route);
  const steps = [starterStep(starter), ...route.steps];
  const flip = steps.findIndex((s) => s.event === "T!");
  const flipHits = steps
    .slice(0, flip + 1)
    .reduce((acc, s) => acc + countHits(s), 0);
  const list = starters.filter((s) => s.group === starter.group);
  const heatLinks = starters.flatMap((s) =>
    s.routes.flatMap((r, i) =>
      r.steps.some((x) => x.event?.startsWith("Heat")) ? [{ s, i, r }] : [],
    ),
  );
  return (
    <div className={ui.layout}>
      <aside className={ui.picker}>
        <div className={ui.kicker}>01 / Starter</div>
        <Options
          label="Hit type"
          values={groups}
          selected={groups.indexOf(starter.group)}
          onChoose={(i) =>
            choose(starters.find((x) => x.group === groups[i])!.id)
          }
        />
        <div className={ui.list} role="group" aria-label="Starter">
          {list.map((s) => (
            <button
              key={s.id}
              onClick={() => choose(s.id)}
              aria-pressed={s.id === starter.id}
            >
              <Input value={s.input} small />
              <span>{s.name}</span>
            </button>
          ))}
        </div>
        <div className={ui.shortcuts}>
          <div className={ui.kicker}>Heat extensions</div>
          {heatLinks.map(({ s, i, r }) => (
            <button
              key={s.id}
              onClick={() => choose(s.id, i)}
              aria-pressed={s === starter && i === index}
            >
              {s.group === "Counter hit" ? "CH " : ""}
              {s.name} <span>{r.label} →</span>
            </button>
          ))}
        </div>
      </aside>
      <section className={ui.panel}>
        <div className={ui.kicker}>02 / Conversion</div>
        <div className={ui.title} aria-live="polite">
          <h2>
            {starter.group === "Counter hit" && <em>CH </em>}
            {starter.name}
          </h2>
          <span>{starter.read}</span>
        </div>
        <Options
          label="Route"
          values={starter.routes.map((x) => x.label)}
          selected={index}
          onChoose={(i) => choose(starter.id, i)}
        />
        <div key={starter.id + index} className={ui.sequence}>
          <div className={ui.meta}>
            <b>
              {route.label === "Stock ready"
                ? "Snake Eyes required"
                : resource(steps)}
            </b>
            {flipHits > 0 && <b>T! on hit {flipHits}</b>}
            {route.damage && (
              <b>
                {route.damage} dmg <small>· Wavu</small>
              </b>
            )}
          </div>
          <Trail steps={steps} numbered />
          <p className={ui.advice}>{route.why}</p>
          <div className={ui.row}>
            <Reference route={route} />
            <details className={ui.notation}>
              <summary>Notation</summary>
              <code>
                {steps
                  .map((x) =>
                    [x.cue, x.input, x.event, x.eyes ? "+SNE" : ""]
                      .filter(Boolean)
                      .join(" "),
                  )
                  .join(" → ")}
              </code>
            </details>
          </div>
          {related.length > 0 && (
            <div className={ui.shared}>
              <div className={ui.kicker}>Same inputs after</div>
              {related.map(({ other, index: i }) => (
                <button key={other.id} onClick={() => choose(other.id, i)}>
                  {other.group === "Counter hit"
                    ? "CH "
                    : other.group === "Heat"
                      ? "Heat "
                      : other.group === "Wall"
                        ? "W! "
                        : ""}
                  <Input small value={other.input} />
                  {other.routes[i].steps[0].cue !== route.steps[0].cue && (
                    <small>{other.routes[i].steps[0].cue || "Direct"}</small>
                  )}
                </button>
              ))}
            </div>
          )}
          {route.wall &&
            route.steps.at(-2)?.event === "T!" &&
            route.steps.at(-1)?.input === "b+3~F,2,1" && (
              <details className={ui.details}>
                <summary>Change the ender for wall distance</summary>
                <CarryGuide />
              </details>
            )}
          {route.wall && (
            <div className={ui.next}>
              <div className={ui.kicker}>03 / If it splats</div>
              <h3>
                {route.wall === "empty"
                  ? "No stock gained"
                  : route.wall === "heat"
                    ? "Finish while Heat is active"
                    : "Snake Eyes ready"}
              </h3>
              <WallPicker after={route.wall} />
            </div>
          )}
          <button className={ui.link} onClick={onWall}>
            Wall decisions & wake-up reads →
          </button>
        </div>

        <details className={ui.details}>
          <summary>Input key & damage notes</summary>
          <div className={ui.inline}>
            <Input value="f" />
            Tap <Input value="F" /> Hold <Input value="n" /> Neutral{" "}
            <Input value="2+3" /> Burst
          </div>
          <p>
            Numbers above the icons count contacts. A filled forward arrow after
            b+3 or b+2,1 enters Slither Step. SSL and SSR mean step to Bryan’s
            left or right.
          </p>
          <p>
            Damage figures are Wavu’s reference totals for that route. They
            exclude optional follow-ups. Stage interactions, scaling and patch
            changes can alter the result.
          </p>
        </details>
      </section>
    </div>
  );
}

function Wall({ choose }: { choose: Choose }) {
  const [read, setRead] = useState(0);
  const reads = [
    {
      label: "Tech roll",
      title: "Catch the first standing frame",
      steps: [
        move("1+3+4", "Time the knee"),
        move("b+4", "First cancel"),
        move("f,n,b+2", "Buffer", "W!"),
      ],
      text: "After delayed 4, align with their tech and time the knee as they stand. Once they start staying down, stop looping Taunt. A late knee gives them time to interrupt.",
    },
    {
      label: "Stay down",
      title: "Take the grounded hit",
      steps: [move("qcb+4", "Soccer Kick")],
      text: "After the slam in open space, Soccer Kick catches a missed back roll. At the wall, use it on a read that they will lie still. If they rise and guard it, you are −12.",
    },
    {
      label: "Quick rise",
      title: "Cover a forward get-up",
      steps: [move("df+2", "Mid check"), move("d+2", "On hit · +5")],
      text: "Forward get-up changes the timing. Check with the quick mid, then use the elbow on hit to beat a jab. On block you are −6, so guard or move.",
    },
    {
      label: "Wake-up kick",
      title: "Keep the wall and bait the kick",
      steps: [move("bb", "Make it miss"), move("f,n,b+2", "High recovery")],
      text: "Stop outside kick range after the knockdown. Launch a clear standing whiff. If they recover crouched, use a mid. If you block a low, use the rising punish for that kick.",
    },
    {
      label: "Back roll",
      title: "Reclaim the space",
      steps: [
        move("ff", "Chase"),
        move("b", "Brake"),
        move("3+4", "Re-entry read"),
      ],
      text: "After the floor ender, a back roll can escape Soccer Kick. Dash into guard, keep them near the wall and intercept the next approach. Avoid swinging at empty space.",
    },
  ];
  return (
    <div className={ui.columns}>
      <div className={ui.panel}>
        <div className={ui.kicker}>W! / Front splat</div>
        <h2>Wall finish</h2>
        <p>
          First check Tornado. If it’s spent, look for Snake Eyes. Active Heat
          also unlocks the long punches. Heat Dash removes that access unless
          you earn the stock again.
        </p>
        <WallPicker />
        <div className={ui.next}>
          <h3>Knee at the wall</h3>
          <p>
            Take the opening knee into Jet Upper. The wall holds them close
            enough for the launch.
          </p>
          <div className={ui.actions}>
            {starters
              .find((s) => s.id === "wall")!
              .routes.map((r, i) => (
                <button key={r.label} onClick={() => choose("wall", i)}>
                  {r.label} {r.damage && "· " + r.damage} →
                </button>
              ))}
          </div>
        </div>
        <CarryGuide />
      </div>
      <div className={ui.panel}>
        <div className={ui.kicker}>After knockdown</div>
        <h2>Wake-up reads</h2>
        <Options
          label="Opponent recovery"
          selected={read}
          values={reads.map((x) => x.label)}
          onChoose={setRead}
        />
        <h3>{reads[read].title}</h3>
        <Trail steps={reads[read].steps} />
        <p>{reads[read].text}</p>
        <button
          className={ui.link}
          onClick={() => choose(read === 0 ? "wall" : "jet")}
        >
          See the {read === 0 ? "wall knee" : "Jet Upper"} conversion →
        </button>
        <div className={ui.next}>
          <div className={ui.kicker}>Taunt / +16</div>
          <h3>One frame per input</h3>
          <p>
            Count the Taunt press as frame 1. On first active contact, the
            unblockable knee hits on frame 28. Pick one cancel below.
          </p>
          <div className={ui.timing}>
            <span>Frame</span>
            <b>28</b>
            <b>29</b>
            <b>30</b>
            <b>31</b>
            <strong>Wall</strong>
            <span>Knee</span>
            <span className={ui.long}>
              <Input value="b+4" /> i16
            </span>
            <strong>TJU</strong>
            <span>Knee</span>
            <Input value="f" />
            <Input value="n" />
            <Input value="b+2" />
          </div>
          <p>
            For Jet Upper, release forward after one frame. Return to neutral
            for exactly one frame, then hit back and 2 together. If the knee
            disappears, you cancelled early. If they block, check for an extra
            direction frame.
          </p>
          <div className={ui.next}>
            <h3>Test the read</h3>
            <p>
              Record both tech directions, immediate forward recovery and no
              recovery. Randomise playback after the delayed kick. Score a rep
              only if you catch the tech or stay safe on the alternate wake-up.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const traps = [
  {
    start: "b+1",
    state: "Block · +4",
    beat: "df+2",
    trade: "d+2",
    lose: "f+3",
    note: "Elbow into the i13 mid beats a jab by one frame. If they start waiting, delay the knee to catch a late press.",
  },
  {
    start: "qcb+3",
    state: "Hit · +5",
    beat: "d+2",
    lose: "f+3",
    note: "Take the i14 elbow against an immediate jab. The knee is a timing read. Against a frozen guard, weigh another Hatchet against the risk of a −13 block.",
  },
  {
    start: "1,2",
    state: "Hit · +8",
    beat: "f+3",
    note: "The knee beats an immediate jab here. Against a consistent sidewalk, switch to the homing mid 1+2. On a blocked jab pair, reset at −3.",
  },
  {
    start: "f+3",
    state: "Block · 0",
    trade: "1",
    lose: "df+2",
    note: "At first contact you are even. A later active frame can leave you up to +2. Sidestep a linear reply or backdash a short jab before trying to enforce another mid.",
  },
];
const tools = [
  {
    search: "3+4",
    label: "Hold kick range",
    risk: "i18 · −13",
    plan: "Tag their forward dash at the tip. At close range they can punish. A whiff gives up the space you just won.",
    id: "keep",
  },
  {
    search: "qcb+1",
    label: "Advance behind a high",
    risk: "High · duckable",
    plan: "Clip an entry without giving up your turn on block. If they start ducking on the sway, approach behind a mid.",
    id: "jab",
  },
  {
    search: "1+2",
    label: "Stop the sidewalk",
    risk: "i17 · −7",
    plan: "Check movement with the homing mid. Stop on the first hit when they are looking to duck the high follow-up.",
  },
  {
    search: "d+4",
    label: "Take a small low",
    risk: "i15 · −11",
    plan: "Tap the legs of a standing guard and reset at neutral on hit. Do not autopilot into a slower mid.",
  },
  {
    search: "qcb+3",
    label: "Force a duck",
    risk: "i19 · −13",
    plan: "Use the bigger low once they respect the approach. Separate a normal hit at +5 from the counter-hit knockdown.",
    id: "hatchet",
  },
  {
    search: "b+1",
    label: "Pin a patient guard",
    risk: "i20 · +4",
    plan: "Walk them to the wall before leaning on the elbow. Cover a sidestep with 1+2 first if they refuse to stay aligned.",
    id: "b1",
  },
  {
    search: "df+2",
    label: "Check a duck",
    risk: "i13 · −6",
    plan: "Single mid into +5 on hit. The high continuation can be ducked on block. Confirm a punish before committing.",
  },
  {
    search: "f+3",
    label: "Intercept a delay",
    risk: "i16 · 0 to +2",
    plan: "Work inside jab range after conditioning with fast mids. Change the delay if they always wait for your first check.",
    id: "knee",
  },
  {
    search: "b+4",
    label: "Convert a wall read",
    risk: "i16 · −10",
    plan: "Threaten after Taunt. Buffer the uppercut during hit stun. Away from the wall, check range before taking a follow-up.",
    id: "wall",
  },
  {
    search: "1+3+4",
    label: "Taunt timing",
    risk: "i28 · +16",
    plan: "Match the knee to the tech roll. Rehearse the wall knee cancel before committing to Taunt Jet Upper.",
    id: "wall",
  },
];

type Play = (
  key: string,
  clip: { label: string; search: string },
  slug?: string,
) => void;
function Pressure({ choose, play }: { choose: Choose; play: Play }) {
  return (
    <>
      <div className={ui.kicker}>Close pressure</div>
      <h2>Against an i10 jab</h2>
      <p>
        Both players act immediately, in range and on axis. Evasion, armour and
        movement can change the outcome.
      </p>
      <div className={ui.grid}>
        {traps.map((t) => (
          <article key={t.start} className={ui.card}>
            <div className={ui.inline}>
              <Input value={t.start} />
              <b>{t.state}</b>
            </div>
            <div className={ui.outcomes}>
              {t.beat && (
                <span>
                  Wins <Input value={t.beat} />
                </span>
              )}
              {t.trade && (
                <span>
                  Trades <Input value={t.trade} />
                </span>
              )}
              {t.lose && (
                <span>
                  Loses <Input value={t.lose} />
                </span>
              )}
            </div>
            <p>{t.note}</p>
          </article>
        ))}
      </div>
      <div className={ui.next}>
        <h3>Neutral & pressure clips</h3>
        <div className={ui.grid}>
          {tools.map((t) => (
            <article className={ui.card} key={t.search}>
              <div className={ui.row}>
                <Input value={t.search} />
                <b>{t.risk}</b>
              </div>
              <h4>{t.label}</h4>
              <p>{t.plan}</p>
              <div className={ui.row}>
                <button className={ui.link} onClick={() => play(t.search, t)}>
                  ▶ Move clip
                </button>
                {t.id && (
                  <button className={ui.link} onClick={() => choose(t.id)}>
                    Conversion →
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}

function Punishment({ choose, play }: { choose: Choose; play: Play }) {
  const profile = CHARACTER_PROFILES.bryan;
  return (
    <>
      <div className={ui.kicker}>Block punishment</div>
      <h2>Check range and recovery</h2>
      <p>
        Buffer forward and neutral in block stun for the i14 launch. Jet Upper
        is high. Against crouching recovery, take a mid that reaches.
      </p>
      <div className={ui.grid}>
        {[profile.ladder, profile.crouchLadder].map((tiers, i) => (
          <section key={i}>
            <h3>{i ? "From crouch" : "Standing"}</h3>
            {tiers.map((tier) => (
              <div className={ui.punish} key={tier.frames}>
                <div className={ui.inline}>
                  <b>{tier.frames}</b>
                  <Input value={tier.move} />
                  <button
                    className={ui.link}
                    onClick={() =>
                      play(tier.move, { label: tier.move, search: tier.move })
                    }
                  >
                    ▶ Clip
                  </button>
                  {tier.launch && (
                    <button
                      className={ui.link}
                      onClick={() =>
                        choose(starters.find((s) => s.input === tier.move)!.id)
                      }
                    >
                      Combo →
                    </button>
                  )}
                </div>
                <p>{tier.note}</p>
              </div>
            ))}
          </section>
        ))}
      </div>
      <div className={ui.next}>
        <h3>Whiff confirmation</h3>
        <p>
          Alternate a short jab, a long recovery and dash guard in practice.
          Make the jab miss and check the range before buffering Jet Upper. Save
          the long two-hit mid for the big recovery. Lose a rep for swinging
          into guard.
        </p>
      </div>
    </>
  );
}

export function BryanGuide() {
  const [section, setSection] = useState<Section>("Combos");
  const [starter, setStarter] = useState(starters[0]);
  const [variant, setVariant] = useState(0);
  const [opponent, setOpponent] = useState(roster[0]);
  const [clip, setClip] = useState<GuideActiveClip | null>(null);
  const play: Play = (clipKey, clip, characterSlug = "bryan") =>
    setClip((prev) =>
      prev?.clipKey === clipKey ? null : { clipKey, clip, characterSlug },
    );
  function switchTo(next: Section) {
    setSection(next);
    setClip(null);
    const nav = document.getElementById("bryan-tabs");
    if (nav && nav.getBoundingClientRect().top < 0)
      nav.scrollIntoView({ block: "start" });
  }
  function choose(id: string, index = 0) {
    const next = starters.find((s) => s.id === id);
    if (!next) return;
    setStarter(next);
    setVariant(index);
    switchTo("Combos");
  }
  const extra = getAdditionalMatchupBriefing(opponent);
  return (
    <>
      <nav id="bryan-tabs" className={ui.nav} aria-label="Bryan guide">
        {sections.map((x) => (
          <button
            key={x}
            aria-pressed={section === x}
            onClick={() => switchTo(x)}
          >
            {x}
          </button>
        ))}
      </nav>
      {section === "Combos" ? (
        <Combo
          starter={starter}
          index={variant}
          choose={choose}
          onWall={() => switchTo("Wall & oki")}
        />
      ) : section === "Wall & oki" ? (
        <Wall choose={choose} />
      ) : (
        <section className={ui.panel}>
          <GuideClipSection
            activeClip={clip}
            onDismiss={() => setClip(null)}
            characterSlug="bryan"
            accent="rose"
            getHref={(search, slug) => getOkizemeDatabaseUrl(slug, search)}
            contentClassName="grid-cols-1"
          >
            {section === "Pressure" ? (
              <div>
                <Pressure play={play} choose={choose} />
              </div>
            ) : section === "Punishment" ? (
              <div>
                <Punishment play={play} choose={choose} />
              </div>
            ) : (
              <article className="min-w-0">
                <div className={ui.kicker}>
                  Matchups / {roster.length} opponents
                </div>
                <div className={ui.inline}>
                  <h2>Bryan vs</h2>
                  <select
                    aria-label="Opponent"
                    value={opponent}
                    onChange={(e) => {
                      setClip(null);
                      setOpponent(e.target.value);
                    }}
                  >
                    {roster.map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </select>
                </div>
                {extra && <p>{extra.briefing}</p>}
                <MatchupOpponentProfileSection
                  opponentName={opponent}
                  onPlayClip={play}
                  activeClipKey={clip?.clipKey}
                />
                <MatchupPunishmentSection
                  characterId="bryan"
                  accent="rose"
                  opponentName={opponent}
                  onPlayClip={play}
                  activeClipKey={clip?.clipKey}
                />
              </article>
            )}
          </GuideClipSection>
        </section>
      )}
      <footer className={ui.footer}>
        <b>References</b>
        {Object.entries(sources).map(([key, url], i) => (
          <a key={key} target="_blank" rel="noreferrer" href={url}>
            {
              [
                "Wavu combos",
                "TekkenDocs routes",
                "Frame data",
                "Taunt timing",
                "Wake-up options",
              ][i]
            }{" "}
            ↗
          </a>
        ))}
      </footer>
    </>
  );
}
