// A frame window applies to a specific blocked ending. Never infer a gap
// inside the string from startup or classify a high as duckable by height alone.
export type Move = {
  command: string;
  name: string;
  hitLevel: string;
  block: string;
  startup: string;
  transition: string;
  crouches: boolean;
  pushback: boolean;
  homing: boolean;
  armour: boolean;
  jails: boolean;
  jailAfter?: number;
  interrupt?: { after: number; startup: number };
  breakInput: string;
};
export type Window = {
  frames: number;
  crouch: boolean;
  input: string;
  note: string;
};
export const levels = {
  h: "High",
  m: "Mid",
  l: "Low",
  t: "Throw",
  s: "Special",
  sm: "Special mid",
  sl: "Special low",
} as const;
export type Level = keyof typeof levels;

export function hits(raw: string) {
  return raw
    .toLowerCase()
    .split(/\s*,\s*/)
    .map(
      (x) =>
        x
          .trim()
          .replace(".", "")
          .match(/^s[ml]/)?.[0] ?? x.trim()[0],
    )
    .filter((x): x is Level => Object.hasOwn(levels, x));
}

function field(value: unknown, size = 70) {
  return typeof value === "string"
    ? value
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, size)
    : "";
}

// A gap on hit, a trade or an estimated gap is not an on-block interrupt.
function interruptWindow(notes: string) {
  const first = notes.match(
    /\binterrupt(?: with|[ai]ble by) i(\d+) (?:from|on) (\d+)(?:st|nd|rd|th) block(?=\s*(?:\*|$))/i,
  );
  const reverse = notes.match(
    /\binterrupt from (\d+)(?:st|nd|rd|th) block with i(\d+)(?=\s*(?:\*|$))/i,
  );
  if (!first && !reverse) return;
  return {
    after: Number(first?.[2] ?? reverse?.[1]),
    startup: Number(first?.[1] ?? reverse?.[2]),
  };
}
function throwBreak(notes: string) {
  if (
    /cannot throw break|unbreakable throw|\b(?:throw )?break:?\s*none/i.test(
      notes,
    )
  )
    return "none";
  if (/depending on .{1,25}input/i.test(notes)) return "";
  return (
    notes.match(/\b(?:throw break:?|break:)\s*(1\+2|1 or 2|[12])\b/i)?.[1] ??
    notes.match(/\b(1\+2|1 or 2|[12]) (?:throw )?break\b/i)?.[1] ??
    ""
  );
}
export function parseMoves(data: unknown) {
  if (!Array.isArray(data)) return [];
  const rows: Move[] = [];
  const seen = new Set<string>();
  for (const m of data) {
    if (!m || typeof m !== "object" || typeof m.command !== "string") continue;
    const hitLevel = field(m.hitLevel);
    const count = hits(hitLevel).length;
    if (!count) continue;
    const notes = field(m.notes, 3000);
    const tags = field(m.tags);
    const jail = notes.match(
      /(?:^|\* )jails? (?:from|on) (\d+)(?:st|nd|rd|th) block(?=\s*(?:\*|$))/i,
    );
    const gap = interruptWindow(notes);
    const move: Move = {
      command: field(m.command, 120),
      name: field(m.name),
      hitLevel,
      block: field(m.block),
      startup: field(m.startup),
      transition: field(m.transitions),
      crouches:
        /\bFC\b/i.test(field(m.recovery)) ||
        /(?:^|\* )recovers? (?:in )?crouch/i.test(notes),
      pushback: /pushback|push back/i.test(notes),
      homing: /\bhoming\b/i.test(tags + " " + notes),
      armour: /power crush/i.test(notes) || /\bpc\b/i.test(tags),
      jails:
        /(?:^|\* )jails?\b(?! from \d+(?:st|nd|rd|th) (?:normal )?hit)/i.test(
          notes,
        ),
      jailAfter: jail && Number(jail[1]) < count ? Number(jail[1]) : undefined,
      interrupt: gap && gap.after < count ? gap : undefined,
      breakInput: throwBreak(notes),
    };
    const key = JSON.stringify(move);
    if (!seen.has(key)) rows.push(move);
    seen.add(key);
  }
  return rows;
}

export function blockWindow(m: Move) {
  const final = hits(m.hitLevel).at(-1);
  const match = /^-(\d+)(c?)(?:~-(\d+)(c?))?$/.exec(m.block);
  if (
    !match ||
    !final ||
    final === "t" ||
    final.startsWith("s") ||
    /[!]/.test(m.hitLevel)
  )
    return null;
  if (match[3] && match[2] !== match[4]) return null;
  const frames = Math.min(Number(match[1]), Number(match[3] ?? match[1]));
  if (frames < 10) return null;
  const crouch = final === "l" || !!match[2];
  return { frames, crouch };
}

export function punish(m: Move): Window | null {
  const window = blockWindow(m);
  if (!window) return null;
  const { frames, crouch } = window;
  const answer = (input: string, note: string) => ({
    input,
    frames,
    crouch,
    note,
  });
  if (crouch) {
    if (frames >= 15)
      return answer("ws1", "Release down into the rising launch.");
    if (frames >= 13)
      return answer(
        "FC.df+2,1",
        "Stay crouched for the elbow. Check the high connects.",
      );
    if (frames === 12) return answer("ws3", "Take the rising knee.");
    if (frames === 11) return answer("ws4", "Use the fast rising kick.");
    return answer("FC.d+1", "Crouching jab only.");
  }
  if (frames >= 18)
    return answer(
      "f+4,1",
      "Long mid launch if both hits reach. Jet Upper is faster up close against standing recovery.",
    );
  if (m.crouches) {
    if (frames >= 15)
      return answer("f+2,1,4", "Mid string against crouching recovery.");
    if (frames >= 13)
      return answer("df+2,1", "Start mid. Verify that the high connects.");
    return answer(
      "",
      "They recover low. Verify the position before using a high.",
    );
  }
  if (frames >= 14)
    return answer(
      "f,n,b+2",
      "Buffer Jet Upper. High, so check reach and standing recovery.",
    );
  if (frames === 13)
    return answer(
      "df+2,1",
      "Mid first. Up close, try the punch flurry instead.",
    );
  if (frames === 12)
    return answer("4,1", "Fast high pair for advantage on hit.");
  return answer("1,4", "Jab punish. Use 2,3 at close range.");
}

export function blockLabel(m: Move) {
  if (hits(m.hitLevel).at(-1) === "t") {
    if (m.breakInput === "none") return "Unbreakable throw";
    return m.breakInput ? "Break " + m.breakInput : "Throw";
  }
  if (m.hitLevel.includes("!")) return "Unblockable hit";
  if (!m.block) return "Check recovery";
  if (/^\+\d+/.test(m.block) && !/^\+0$/.test(m.block))
    return "Respect plus frames";
  if (/^(-[1-9]c?|[+-]?0)$/.test(m.block)) return "No block punish";
  return "Check the variation";
}

// Directions inside a motion belong to the first input. Only a comma
// following an attack creates a possible new string branch.
export function branches(m: Move, list: Move[]) {
  const parts = m.command.split(/(?<=[1-4*]),/);
  const base = parts[0];
  const prefix = parts.slice(0, -1).join(",");
  const sharing = list.filter(
    (x) =>
      x.command !== m.command &&
      (x.command === base || x.command.startsWith(base + ",")),
  );
  return prefix
    ? sharing.sort(
        (a, b) =>
          Number(b.command.startsWith(prefix)) -
          Number(a.command.startsWith(prefix)),
      )
    : sharing;
}

export const filters = [
  "All",
  "Punishable",
  "Launch window",
  "Ends high",
  "Ends low",
  "Interrupts",
  "Jails",
  "Throws",
  "Plus",
  "Homing",
  "Armour",
  "Stance",
] as const;
export type Filter = (typeof filters)[number];

// The database expands motions while the video library still uses shorthand.
function shortMotion(s: string) {
  return s
    .toLowerCase()
    .replace(/b,db,d,df,f/g, "hcf")
    .replace(/f,df,d,db,b/g, "hcb")
    .replace(/d,df,f/g, "qcf")
    .replace(/d,db,b/g, "qcb")
    .replace(/^(ws|wr)\+/, "$1");
}

export function videoInput(slug: string, command: string) {
  if (["king", "armor-king", "devil-jin"].includes(slug))
    return command.replace(/f,b,db,d,df,f(?=\+[12])/i, "f,hcf");
  if (["kuma", "panda"].includes(slug))
    return command.replace(/^f,df,d,db,b(?=,f\+1\+2)/i, "hcb");
  return command;
}

export function outcome(m: Move) {
  if (hits(m.hitLevel).at(-1) === "t") return blockLabel(m);
  if (m.hitLevel.includes("!")) return "Unblockable";
  return m.block || "—";
}
function simple(s: string) {
  return shortMotion(s)
    .replace(/f,f,f/g, "wr")
    .replace(/[\s.+,/:~]/g, "");
}
export function findCommand(list: Move[], command: string) {
  const exact =
    list.find((m) => m.command === command) ??
    list.find((m) => m.command.toLowerCase() === command.toLowerCase());
  if (exact) return exact;
  // Preserve the distinction between simultaneous buttons and a string.
  const wanted = shortMotion(command);
  return list.find((m) => shortMotion(m.command) === wanted);
}

export function findMoves(
  list: Move[],
  search: string,
  filter: Filter,
  pattern: string,
  counter: typeof punish = punish,
  launchers: readonly string[] = ["ws1", "f,n,b+2", "f+4,1"],
) {
  const query = search.trim().toLowerCase();
  const loose = simple(query);
  return list
    .filter((m) => {
      const seq = hits(m.hitLevel)
        .map((h) => (h.length === 1 ? h : "s"))
        .join("");
      if (pattern && !seq.startsWith(pattern)) return false;
      if (
        query &&
        ![m.name, m.command, m.transition, m.block, m.startup].some(
          (s) =>
            s.toLowerCase().includes(query) ||
            (!!loose && simple(s).includes(loose)),
        )
      )
        return false;
      switch (filter) {
        case "Punishable":
          return !!counter(m);
        case "Launch window":
          return launchers.includes(counter(m)?.input ?? "");
        case "Ends high":
          return seq.endsWith("h") && seq.length > 1;
        case "Ends low":
          return seq.endsWith("l");
        case "Interrupts":
          return (m.interrupt?.startup ?? 0) >= 10;
        case "Jails":
          return m.jails;
        case "Throws":
          return seq.endsWith("t");
        case "Plus":
          return !seq.endsWith("t") && /^\+[1-9]/.test(m.block);
        case "Homing":
          return m.homing;
        case "Armour":
          return m.armour;
        case "Stance":
          return !!m.transition || /^[A-Z]{2,}\./.test(m.command);
        default:
          return true;
      }
    })
    .sort(
      (a, b) =>
        Number(b.command.toLowerCase() === query) -
        Number(a.command.toLowerCase() === query),
    );
}
