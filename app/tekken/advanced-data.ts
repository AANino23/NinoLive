import type { DefenceKit } from "../bryan/punishment";

export const groups = ["Launch", "Counter hit", "Heat", "Special"] as const;
export type Step = {
  input: string;
  cue: string;
  event?:
    | "Stance"
    | "Cancel"
    | "T!"
    | "W!"
    | "Heat Burst"
    | "Heat Dash"
    | "Heat only"
    | "Floor break"
    | "Rage Art";
  count?: number;
};
export type Route = {
  label: string;
  steps: Step[];
  why: string;
  damage?: number;
  ref: string | number;
  video?: string;
  wall?: number;
  carry?: boolean;
  numbered?: boolean;
  /** Completed wall routes link back to the matching wall situation. */
  finish?: number;
  opener?: Step;
  /** If a route ends in a reset, surface the relevant wake-up reads. */
  reset?: string;
};
export type Starter = {
  id: string;
  name: string;
  group: (typeof groups)[number];
  opener: Step;
  read: string;
  routes: Route[];
};
export type Choice = [read: string, input: string, tip: string, route?: string];
export type Position = {
  name: string;
  state: string;
  entries: string[];
  rule: string;
  choices: Choice[];
};
export type Distance = {
  name: string;
  tip: string;
  steps: Step[];
  why: string;
  wall: number;
};
export type Guide = {
  chapter?: (
    route: Route,
    starter?: Starter,
  ) => [video: string, start: number, subject: string];
  kit: DefenceKit;
  roster: string[];
  accent: "indigo" | "teal" | "amber" | "sky" | "rose" | "fuchsia" | "orange";
  stances: [string, string, string];
  key: string;
  starters: Starter[];
  walls: Route[];
  carry: Distance[];
  shortcuts: [id: string, variant: number, name: string, hint: string][];
  wake: Record<string, Choice[]>;
  positions: Position[];
  wallReads?: Record<number, number>;
  throws: { move: string; break: string; use: string; route?: string }[];
  sources: Record<string, string>;
  references: { title: string; href: string }[];
  moves: {
    command: string;
    name: string | null;
    hitLevel: string | null;
    startup: string | null;
    block: string | null;
    hit: string | null;
    counter: string | null;
    notes: string | null;
  }[];
  checked: string;
  recall?: { topic: string; question: string; answer: string }[];
  tools: { move: string; role: string; use: string; risk?: string }[];
  drills: {
    title: string;
    minutes: string;
    task: string;
    moves: string[];
    pass: string;
  }[];
  focus: Record<string, string>;
};

export const s = (
  input: string,
  cue: string,
  event?: Step["event"],
  count?: number,
): Step => ({ input, cue, event, count });
export const r = (
  label: string,
  steps: Step[],
  why: string,
  info: Partial<Omit<Route, "label" | "steps" | "why">> = {},
): Route => ({ label, steps, why, ref: "field", ...info });
export const starter = (
  id: string,
  name: string,
  group: Starter["group"],
  opener: Step,
  read: string,
  routes: Route[],
): Starter => ({ id, name, group, opener, read, routes });
export const drill = (
  title: string,
  minutes: number,
  moves: string[],
  task: string,
  pass: string,
) => ({ title, minutes: minutes + " min", moves, task, pass });
// These stance inputs use the recording for the same strike in the move database.
const strikeAliases: Record<string, string> = {
  "DSS.uf+2": "uf+2",
  "DSS.1+2": "1+2",
  "DSS.3+4,4": "3+4,4",
  "DSS.f+2": "f+2",
  "US.1": "f,n,d,df+1",
  "US.2": "f,n,d,df+2",
  "US.3,4": "f,n,d,df+3,4",
  "b+4,3:3": "b+4,3",
  "b+4,3:3~F": "b+4,3",
  "H.2+3:3:4": "H.2+3",
  "SNK.df+2": "FC.df+2",
  // Xiaoyu's left Hypnotist is the alternate input of db+1+2.
  "ub+1+2": "db+1+2",
};
export const clipCommand = (input: string) =>
  strikeAliases[input] ??
  (input === "FC.df+1:4"
    ? "FC.df+1,4"
    : input === "f,n,df:2"
      ? "f,n,d,df:2"
      : input === "CD.3"
        ? "f,n,d,df+3"
        : input.replace(/~(DF|UF|D|F|B)$/, ""));
export function sameRoutes(starters: Starter[], starter: Starter, r: Route) {
  return starters.flatMap((other) => {
    if (other === starter || r.opener) return [];
    const index = other.routes.findIndex(
      (x) =>
        !x.opener &&
        x.steps.length === r.steps.length &&
        x.steps.every(
          (step, i) =>
            step.input === r.steps[i].input &&
            step.event === r.steps[i].event &&
            step.cue === r.steps[i].cue,
        ),
    );
    return index < 0 ? [] : [{ other, index }];
  });
}
export function toolsFor(positions: Position[], extra: Record<string, string>) {
  const tips = new Map<string, Guide["tools"][number]>();
  for (const p of positions) {
    for (const [read, move, use] of p.choices) {
      if (!tips.has(move))
        tips.set(move, {
          move,
          role: p.name + " " + read,
          use: read + " · " + use,
        });
    }
  }
  for (const [move, use] of Object.entries(extra))
    tips.set(move, { move, role: "Core", use });
  return [...tips.values()];
}
