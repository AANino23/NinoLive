import { plans, type Fighter } from "../bryan/defence-plans";
import { blockWindow, type Move, type Window } from "../bryan/defence";
import type { DefenceKit } from "../bryan/punishment";
import { CHARACTER_PROFILES } from "./punishment-data";

type Player =
  | "feng"
  | "lars"
  | "fahkumram"
  | "kazuya"
  | "steve"
  | "dragunov"
  | "law"
  | "shaheen"
  | "bob"
  | "alisa"
  | "ling"
  | "victor"
  | "nina"
  | "anna"
  | "armor-king"
  | "asuka"
  | "azucena"
  | "claudio"
  | "clive"
  | "devil-jin";
const additions: Record<
  "anna" | "armor-king" | "asuka" | "azucena" | "claudio" | "clive" | "devil-jin",
  Pick<
    DefenceKit,
    "player" | "slug" | "launch" | "followUp" | "whiff" | "source" | "extra"
  >
> = {
  "devil-jin": {
    player: "Devil Jin",
    slug: "devil-jin",
    launch: {
      parry: "parry",
      "f,n,d,df:2": "electric",
      "d+3+4": "canCan",
      ws2: "rising",
      "b+4": "counterPedal",
      "f,F+4": "counterShaft",
      ws3: "counterKnee",
      "f,n,d,DF+4,1+2": "sweep",
      "H.f,n,d,DF+4,3": "heatSweep",
      "MCR.3": "crowCounter",
    },
    followUp: { "MCR.2,2": ["heatDash", "In Heat; hold forward on second mid"] },
    whiff: ["f,n,d,df:2", "f,F+2"],
    source: "https://wavu.wiki/t/Devil_Jin_punishers",
    extra: [
      ["1,1,2", "i10 · standing", "High-high-mid Flash Punch; the last hit is -17 if blocked."],
      ["b+2,3", "i14 · standing", "High-mid Heat Engager. Test reach and confirm upright recovery."],
      ["ws2", "i14 · rising", "Instant Tornado launch on a grounded low stagger."],
      ["ws3", "Airborne slide", "Float an airborne blocked slide early, then choose the follow-up by height."],
    ],
  },
  clive: {
    player: "Clive",
    slug: "clive",
    launch: {
      "df+2": "upper",
      "SS.1+2": "step",
      "f+3": "orbital",
      ws2: "rising",
      "b+4": "counter",
      "b+1": "counterMid",
      "f,F+2": "counterRush",
      "db+4": "counterLow",
      "d+1+2": "counterSpace",
      "SS.2,1": "heatDash",
    },
    followUp: {
      "b+2": ["phoenix", "On hit"],
      "H.u+1+2,2": ["burst", "In Heat"],
    },
    whiff: ["df+2", "f+1+2"],
    source: "https://wavu.wiki/t/Clive_punishers",
    extra: [
      ["2,1", "i12 · standing", "Wall splat, but both hits are high; choose 1+2 if they recover crouching."],
      ["df+1,2,1", "i14 · standing", "Wall splat with a duckable high in the middle; keep it to a confirmed punish."],
      ["f+1+2", "i16 · long reach", "Heat Engager for pushback; −12 when guarded."],
      ["ws4", "Airborne slide", "Float immediately. ws2 is for a grounded −15 stagger."],
    ],
  },
  claudio: {
    player: "Claudio",
    slug: "claudio",
    launch: {
      parry: "parry",
      "uf+4": "hop",
      "df+1,2": "double",
      "STB.f+1+2,1+2": "star",
      ws2: "rising",
      "df+2": "counter",
      "STB.db+1+2": "starCrush",
    },
    followUp: {
      "3,2": ["heatDash", "In Heat"],
      "f,F+4": ["mini", "CH conversion"],
    },
    whiff: ["uf+4", "b+4,2"],
    source: "https://wavu.wiki/t/Claudio_punishers",
    extra: [
      ["f+2,2", "i12 · standing", "Long punish grants Starburst, but the high opener needs an upright target and the string is −26 on block."],
      ["d+1+2", "i13 · low recovery", "Mid option when the high starter would miss. It is −18 if guarded."],
      ["3,2", "i14 · standing", "Heat Engager. The high second hit is duckable if the first is blocked."],
      ["ws4", "Airborne slide", "Float the blocked slide immediately. Grounded −15 lows instead give ws2."],
    ],
  },
  anna: {
    player: "Anna",
    slug: "anna",
    launch: {
      parry: "parry",
      "df+2": "upper",
      "SS.1+2": "step",
      ws2: "rise",
      "uf+4": "hop",
      "CJM.uf+4": "chaos",
      "FC.df+2": "sweep",
      "db+3": "snake",
      "d,df,f+2,1": "arrow",
    },
    followUp: {
      "1,2,4": ["jab", "CH conversion"],
      "df+3,2,4": ["kick", "CH conversion"],
      "uf+2": ["hammer", "CH conversion"],
      "2,2": ["sting", "CH conversion"],
      "d,df,f+1": ["palm", "CH conversion"],
      "FC.df+1": ["cat", "In Heat"],
      "f,F+3,2": ["pipe", "In Heat"],
      "3+4": ["hip", "In Heat"],
      "HAM.1": ["bow", "In Heat"],
      "CJM.2,1": ["carmine", "In Heat"],
    },
    whiff: ["df+2", "uf+4"],
    source: "https://wavu.wiki/t/Anna_punishers",
    extra: [
      ["3,2", "i14 · standing", "Two mids leave them crouching."],
      ["ws2", "i16 · rising", "Full lift after a stagger."],
    ],
  },
  "armor-king": {
    player: "Armor King",
    slug: "armor-king",
    launch: {
      parry: "parry",
      "uf+4": "hop",
      ws1: "rise",
      "f,n,d,df+2": "dark",
      "b+3": "toll",
      "uf+2,1": "twin",
      "u+1+2": "jump",
    },
    followUp: {
      "uf+3": ["knee", "CH conversion"],
      "db+3": ["low", "CH conversion"],
      "H.ub+1+2*": ["charge", "In Heat"],
      "df+2": ["elbow", "CH conversion"],
      "4,3": ["kick", "CH conversion"],
      "f+2,1": ["punch", "In Heat"],
      "f,F+4": ["boot", "In Heat"],
    },
    whiff: ["f,n,d,df+2", "f+1+4"],
    source: "https://wavu.wiki/t/Armor_King_punishers",
    extra: [
      ["db+2,3", "i14 · standing", "Two mids. The high alternative can miss."],
      ["ws1", "i15 · rising", "Full launch."],
    ],
  },
  asuka: {
    player: "Asuka",
    slug: "asuka",
    launch: {
      parry: "parry",
      "df+2": "upper",
      "f+2": "whiff",
      ws3: "rise",
      "1+2": "palm",
      "uf+4": "hop",
      "b+3": "back",
      "f+4": "homing",
      "ws1,4": "rising",
    },
    followUp: {
      "b+4": ["knee", "CH conversion"],
      "d+3+4": ["can", "CH conversion"],
      "df+1,4": ["check", "CH conversion"],
      "uf+3": ["jump", "CH conversion"],
      "SS.4": ["side", "CH conversion"],
      "f,F+1+2": ["chflip", "CH conversion"],
      "f,f,F+1+2": ["run", "CH conversion"],
      "d+2": ["hammer", "In Heat"],
      "db+1,2": ["swallow", "In Heat"],
      "f,F+2,1": ["shift", "In Heat"],
    },
    whiff: ["f+2", "df+2"],
    source: "https://wavu.wiki/t/Asuka_punishers",
    extra: [
      ["1+2", "i16 · standing", "Lift crouching targets."],
      ["ws3", "i18 · rising", "Full rising combo."],
    ],
  },
  azucena: {
    player: "Azucena",
    slug: "azucena",
    launch: {
      parry: "parry",
      "df+2": "upper",
      ws2: "rise",
      "db+1+2": "ground",
      "f,F+3": "kick",
      "LIB.1+2": "lib",
      "uf+4": "hop",
      "BT.3+4": "back",
      "uf+3,4": "double",
    },
    followUp: {
      "1+2": ["punch", "CH conversion"],
      "df+3": ["knee", "CH conversion"],
      "BT.1+2": ["bt", "CH conversion"],
      "df+1,4,1": ["string", "CH conversion"],
      ws1: ["ws", "CH conversion"],
      "d+1": ["elbow", "CH conversion"],
      "b+3": ["boot", "In Heat"],
      "3,3": ["pair", "In Heat"],
      "db+3,4": ["trip", "CH conversion"],
      "LIB.4,1": ["trap", "CH conversion"],
    },
    whiff: ["df+2", "f+1+2"],
    source: "https://wavu.wiki/t/Azucena_punishers",
    extra: [
      [
        "3,2",
        "i14 · standing",
        "Two mids. Use 3,3 to engage Heat on standing recovery.",
      ],
      ["ws2", "i15 · rising", "Full launch."],
    ],
  },
};
function added(id: Player): id is keyof typeof additions {
  return Object.hasOwn(additions, id);
}
function answer(id: Player, m: Move): Window | null {
  // A blocked slide floats instead of giving a grounded launch.
  if (
    (added(id) || id === "law" || id === "shaheen" || id === "bob") &&
    /^FC[.]df,d,df[+]3$/i.test(m.command) &&
    /^-23a?$/.test(m.block)
  )
    return {
      frames: 23,
      crouch: true,
      input: id === "azucena" ? "ws4,1" : id === "shaheen" ? "ws1" : id === "devil-jin" ? "ws3" : "ws4",
      note:
        id === "asuka"
          ? "Float with the rising mid at close range and take the slide pickup."
          : "Airborne recovery. Float immediately and use the blocked slide route. A normal launch punish can miss.",
    };
  if (added(id) && m.command === "AOP.3+4" && /^-33a?$/.test(m.block))
    return {
      frames: 33,
      crouch: true,
      input: id === "azucena" ? "ws4,1" : id === "devil-jin" ? "ws3" : "ws4",
      note: "Float the slide before she lands.",
    };
  if (id === "bob" && m.command === "AOP.3+4" && /^-33a?$/.test(m.block))
    return {
      frames: 33,
      crouch: true,
      input: "ws4",
      note: "Float Xiaoyu’s slide before she lands. Chase with db+2.",
    };
  const w = blockWindow(m);
  if (!w) return null;
  const { frames: f, crouch } = w;
  const take = (input: string, note: string) => ({ ...w, input, note });
  if (added(id)) {
    const jab = {
      anna: "d+1",
      "armor-king": "FC.1",
      asuka: "hFC.1",
      azucena: "FC.d+1",
      claudio: "db+1",
      clive: "d+1",
      "devil-jin": "db+1",
    }[id];
    if (crouch && f === 10)
      return take(jab, "Stay crouched and check jab range.");
    if (m.crouches && !crouch) {
      if (id === "devil-jin") {
        if (f < 13) return take("db+1", "Only a close crouch jab reaches this short window; the standing punish starts high.");
        if (f === 13 || f === 14) return take("df+4,4", "Two mids catch crouching recovery; b+2,3 begins high.");
      }
      if (id === "clive" && f < 13)
        return take("df+1", "Mid check on crouching recovery; the i10 and i12 high openers miss.");
      if (id === "clive" && f === 14)
        return take("1+2", "The middle hit of df+1,2,1 is high. Use the safe mid Heat Engager instead.");
      if (id === "claudio" && f < 13)
        return take("db+2", "Special low catches crouching recovery at close range. The f+2 high will miss.");
      if (id === "claudio" && f < 15)
        return take("d+1+2", "Mid catches a crouching recovery; f+2,2 and 3,2 end high.");
      if (f < 12 || (f === 12 && (id === "anna" || id === "azucena")))
        return take(
          id === "azucena" ? "db+1" : id === "asuka" ? "hFC.1" : "d+1",
          "High starters miss. Use a low jab only at close range.",
        );
      if (id === "asuka" && f < 16)
        return take(
          "df+4",
          "Take the mid. The uppercut cannot launch a crouching target.",
        );
      if (f === 12)
        return take("df+4", "Use the fast mid against low recovery.");
      if (f === 13)
        return take("df+1", "Avoid a high follow-up against low recovery.");
    }
    if (m.crouches && crouch && id === "asuka" && f < 18)
      return take(
        "ws4",
        "Use the single mid to avoid missing the high follow-up.",
      );
    if (m.crouches && crouch && id === "claudio" && f < 14)
      return take("ws4", "Single mid avoids a high whiff against low recovery.");
    const profile = CHARACTER_PROFILES[id];
    const row = (crouch ? profile.crouchLadder : profile.ladder).findLast(
      (x) => Number(x.frames.slice(1)) <= f,
    );
    return row
      ? take(
          row.move,
          (m.pushback ? "Confirm range after pushback. " : "") +
            (row.note ?? ""),
        )
      : null;
  }
  if (id === "bob") {
    if (crouch && f === 10)
      return take("hFC.1", "Stay down and take the crouch jab if close.");
    if (m.crouches && crouch && f === 13)
      return take(
        "ws1,3",
        "Both hits are mid. Use the hip instead of the high elbow if they recover crouching.",
      );
    if (m.crouches && !crouch && f < 17)
      return f < 13
        ? take(
            "db+1",
            "Close crouch jab. The fast standing punishers will pass overhead.",
          )
        : take(
            "b+2,1",
            "Both hits are mid. Hold forward on hit to enter Spinner Ball at +12g.",
          );
  }
  if (id === "ling") {
    if (crouch && f === 10)
      return take("FC.1", "Stay down and take the crouch jab if close.");
    // 1,d+2 and Cloud Kick start high. Her mids still reach a crouching recovery.
    if (m.crouches && !crouch && f < 12)
      return take(
        "b+1",
        "1,d+2 starts high. The i8 mid still hits a crouching recovery.",
      );
    if (m.crouches && !crouch && f === 14)
      return take(
        "b+4,1",
        "Cloud Kick is high and can miss. Both hits of b+4,1 are mid.",
      );
  }
  if (id === "nina") {
    if (crouch && f === 10)
      return take("hFC.1", "Stay down and take the crouch jab if close.");
    // 1,4, 1,2, b+1,4 and db+1+2 start high. Her mids still reach a crouching recovery.
    if (m.crouches && !crouch && f < 15) {
      if (f < 12)
        return take(
          "d+1",
          "Her fast strings start high. The low jab still hits a crouching recovery if close.",
        );
      if (f === 12)
        return take(
          "df+4",
          "Single i12 mid at +7. The b+1,4 and 1,4 highs would pass over a crouching recovery.",
        );
      if (f === 13)
        return take(
          "df+1",
          "Single mid. Avoid the high strings against a low recovery.",
        );
      return take(
        "f+3+4,1",
        "Both hits are mid, so it still hits a crouching recovery. It engages Heat.",
      );
    }
  }
  if (id === "victor" && m.crouches && !crouch && f < 15) {
    // 1,1,2, 2,2,2 and f+4,1 start or end high. Both hits of uf+1,1 are mid.
    if (f < 11) return null;
    if (f < 13)
      return take(
        "db+2",
        "His punish strings start high. The i11 crouch punch still hits a crouching recovery.",
      );
    return take(
      "uf+1,1",
      "Both hits are mid, so it still hits a crouching recovery. 30 damage and +15gc.",
    );
  }
  if (crouch && f === 10)
    return take(
      id === "kazuya" ? "hFC.1" : id === "fahkumram" ? "FC.1" : "FC.d+1",
      "Stay down and take a crouching jab if close.",
    );
  if (m.crouches) {
    if (id === "law" || id === "shaheen") {
      if (crouch && id === "law" && f < 15)
        return take(
          "ws4",
          "Use the rising mid and hold forward. The high follow-up of ws1,2 can miss.",
        );
      if (!crouch && f < 13)
        return take(
          "db+1",
          "The jab string starts high. Use the crouch jab if in range.",
        );
      if (!crouch && f === 13)
        return take(
          "df+1",
          "Single mid to catch low recovery. Avoid the high.",
        );
      if (!crouch && f === 14)
        return take(
          id === "law" ? "b+4" : "df+4,1",
          "Use the mid option against low recovery.",
        );
    }
    if (id === "alisa") {
      if (!crouch && f < 12)
        return take(
          "d+1",
          "Every i10 option is high. Use a crouch jab only if they are close.",
        );
      if (!crouch && f === 12)
        return take(
          "df+4",
          "Fast single mid at +4c. The 2,2 pair would pass over them.",
        );
      if (!crouch && f === 13)
        return take(
          "df+1",
          "Single mid at +5c. Only the first hit of 3,2 would reach.",
        );
      if (crouch && f >= 13 && f < 15)
        return take(
          "ws4",
          "The high second hit of ws1,2 can miss. Take Key Smash instead.",
        );
    }
    if (!crouch && id === "steve" && f < 14)
      return f === 13
        ? take(
            "df+1",
            "Mid check. The Quick Draw highs can miss a crouching recovery.",
          )
        : take(
            "db+1",
            "Use the crouch jab at close range. The high starter can miss.",
          );
    if (!crouch && id === "dragunov" && f < 14)
      return f >= 12
        ? take("df+4", "Fast single mid. The standard punish starts high.")
        : take("db+1", "Try the crouch jab if close. Check reach.");
    if (id === "kazuya" && !crouch && f >= 12)
      return f === 12
        ? take("1+2", "Mid pair at close range.")
        : take(
            "db+1,2",
            "Stay mid against a crouching recovery. The electric is high. Check reach after pushback.",
          );
    if (id === "fahkumram") {
      if (!crouch && f >= 18)
        return take(
          "df+2,3",
          "Catch the low recovery with the first mid. The high kick combos from it.",
        );
    }
    if (crouch && id === "feng" && f >= 13 && f < 15)
      return take(
        "ws1,2",
        "The second mid avoids a high whiff against a low recovery.",
      );
    if (!crouch && f <= 12)
      return id === "feng" && f === 12
        ? take("b+4", "Single mid. Leave off the high against a low recovery.")
        : take(
            id === "fahkumram" ? "db+1" : "d+1",
            "The high can miss. Check jab range before committing.",
          );
  }
  const profile = CHARACTER_PROFILES[id];
  const row = (crouch ? profile.crouchLadder : profile.ladder).findLast(
    (x) => Number(x.frames.slice(1)) <= f,
  );
  if (!row) return null;
  return take(
    row.move,
    (m.pushback ? "Pushback can put this out of range. " : "") +
      (row.note ?? ""),
  );
}

// Each recording keeps the opponent’s cue, movement and second branch.
// Choose the response by the actual window or the kind of whiff, then
// specialise the timing where reach, hit height or a stance changes it.
type Read = DefenceKit["plans"][Fighter][number];
type Slot = [
  reply: string,
  alternative?: string,
  timing?: string,
  change?: string,
];
function readings(id: Player) {
  const bob = id === "bob";
  const feng = id === "feng";
  const punish = (f: number, low = false) =>
    answer(id, { block: "-" + f, hitLevel: low ? "l" : "m" } as Move)!.input;
  const steve = id === "steve",
    drag = id === "dragunov";
  const law = id === "law",
    shaheen = id === "shaheen",
    alisa = id === "alisa",
    ling = id === "ling",
    victor = id === "victor",
    nina = id === "nina";
  const quickRise = id === "anna" || id === "devil-jin" ? "ws3" : steve ? "WS.1" : "ws4";
  const jab = punish(10),
    pair = punish(12),
    shoulder = punish(13),
    bolt = punish(14),
    launch = punish(15),
    rise = punish(
      id === "anna" ? 16 : id === "asuka" ? 18 : steve || ling ? 16 : 15,
      true,
    ),
    low = punish(13, true);
  const kaz = id === "kazuya";
  const fahk = id === "fahkumram";
  // Xiaoyu's d+1 is Sunset Fan, so her quick duck under a high is d+2.
  const crouchJab =
    id === "devil-jin"
      ? "db+1"
      : id === "claudio"
      ? "db+1"
      : id === "azucena"
      ? "db+1"
      : id === "asuka"
        ? "hFC.1"
        : ling
          ? "d+2"
          : victor
            ? "db+2"
            : bob || law || shaheen || fahk || steve || drag
              ? "db+1"
              : "d+1";
  const low14 = punish(14, true);
  const stagger = kaz ? "ws2" : rise;
  const mid = id === "claudio"
    ? "b+3"
    : ling
    ? "b+1"
    : bob
      ? "b+2"
      : kaz || drag
        ? "df+4"
        : fahk
          ? "3"
          : feng
            ? "b+4"
            : "df+1";
  const fourteen = id === "devil-jin"
    ? "At -14 take b+2,3 on upright recovery for Heat. Against crouching recovery use the two-mid df+4,4; the high opener of b+2,3 misses. Electric at this window is an execution read, not the automatic punish."
    : id === "claudio"
    ? "At −14 use 3,2 for Heat on upright recovery. If they remain crouched, use d+1+2 instead; the second hit of 3,2 is high."
    : id === "clive"
    ? "At −14 use df+1,2,1 on upright recovery for the splat. Against crouching recovery take 1+2; the second hit of the string is high."
    : added(id)
    ? "At −14 use " +
      bolt +
      " on standing recovery. Check range before committing."
    : nina
      ? "Take f+3+4,1 at −14. Both hits are mid. b+3+4,1+2 does more damage but starts high."
      : victor
        ? "Take f+4,1 at −14 for Heat. The second hit is high, so use uf+1,1 if they recover crouching."
        : ling
          ? "Take 3 at −14 for the launch. It is high, so use b+4,1 if they recover crouching."
          : bob
            ? "Against standing recovery use d+1+2,2,1 at −14 and −15. Catch low recovery with b+2,1."
            : alisa
              ? "Take f+1+2 at −14. It is a mid, so it still hits if they recover crouching."
              : law
                ? "Use 3+4,4 at close range. At the tip, check whether the first kick is too late."
                : shaheen
                  ? "Take db+2,1 for Heat, or df+4,3 for the splat."
                  : steve
                    ? "Sonic Fang reaches at −14. Stay grounded and take the Heat entry."
                    : drag
                      ? "Use b+4,3 for Heat. At the wall f+4,3 gives the direct splat."
                      : kaz
                        ? "Time the electric manually from the first free frame. Use db+1,2 if unsure."
                        : fahk
                          ? "Elbow into the dash uppercut for Garuda, or take uf+3 to engage Heat."
                          : feng
                            ? "Take the shoulder at −14. Save the hopkick for −15."
                            : "Buffer forward and neutral, then back with 2. Finish Blue Bolt with 1. Use the shoulder if the launch timing is uncertain.";
  const lowNote = id === "devil-jin"
    ? "Use ws4,4 at -11, ws1,2 at -13 and ws2 at -14 on grounded recovery. Float an airborne slide early with ws3."
    : id === "claudio"
    ? "Use ws4 at −11, ws1,1 at −12, FC.df+2,1+2 at −14 and ws2 at −15. Float airborne slides with ws4."
    : id === "clive"
    ? "Use ws4 at −11, ws1,2 at −13 and ws2 at −15 on grounded recovery. Airborne slides need an early ws4 float."
    : added(id)
    ? "At −13 use " +
      low +
      " and at −14 use " +
      low14 +
      " against upright recovery. Save " +
      rise +
      " for a full stagger."
    : nina
      ? "Use ws4 at −11, ws1,1+2 at −13, FC.df+2 at −14, ws2 at −15 and ws3+4 at −18."
      : victor
        ? "Use ws4 at −11, uf+1,1 at −13, ws3,2 at −14 and ws1 at −15."
        : ling
          ? "Use ws1,4 at −12 and −13, ws1+2,1+2 at −14 and −15, and rise into uf+3 at −16. ub+3 does the most from −20."
          : bob
            ? "At −13 use ws1,2 for Heat. Launch grounded recovery at −14 with ws2,1."
            : alisa
              ? "Use ws1,2 at −13, rise into uf+4,4 at −15 and ws2 at −17."
              : law
                ? "Use ws1,2 at −13. Switch to ws2 at −15."
                : shaheen
                  ? "Use ws3,3 at −13, hopkick at −15 and ws2 at −16."
                  : steve
                    ? "At −13, take the rising pair into Lion Heart. At −14 Sonic Fang reaches farther. Hold crouch for the launch at −16."
                    : drag
                      ? "Use the rising tackle for Heat or ws1,3 for a wall splat. Launch with ws2 at −15."
                      : kaz
                        ? "Launch with Twin Pistons. Dash in immediately because the flip is spent."
                        : fahk
                          ? "At −13 take the elbow string into Heat. At −14 take ws2,4 into the dash uppercut."
                          : feng
                            ? "Use ws1,3 for Heat. Choose ws1,2 if the high will miss."
                            : "Use the two rising mids. At −15 switch to ws1.";
  const bears: Record<string, Slot> = {
    "1,1,1": [
      launch,
      undefined,
      "Wait for the third paw. Punish after the final block at −16. Challenging after one risks eating the full string.",
    ],
    "HBS.b+1+2,1+2": [
      rise,
      launch,
      undefined,
      "Stand for the mid and punish if you block it close at −15.",
    ],
    "b+2,1": [rise],
    "db+1,2**": [
      "whiff",
      shoulder,
      undefined,
      "The early release clips a late step. Block and use the i13 punish in range.",
    ],
    "f,f,F+1+2": ["guard", launch],
  };
  const slots: Record<Fighter, Record<string, Slot>> = {
    Alisa: {
      "DES.d+1": ["whiff"],
      "3,2": [rise, pair],
      "1,1": [rise, jab],
      "b+3+4": [
        launch,
        feng ? "f+3,4" : launch,
        undefined,
        "Wait for both kicks. The second gives a long recovery, so dash in first if the pushback puts her out of reach.",
      ],
    },
    Anna: {
      "HAM.2,2": [
        "whiff",
        undefined,
        "Walk right before the hammer starts. On a close block of both hits you have 14 frames. " +
          fourteen,
      ],
      "db+3+4,4": [
        rise,
        bolt,
        undefined,
        "Stand for the two mids. " + fourteen,
      ],
      "CJM.d+3,3": [rise],
    },
    "Armor King": {
      "f,F+3": ["whiff"],
      "df+2,1": [rise, pair],
      "b+1,2": [pair],
    },
    Asuka: {
      "f+4": ["whiff"],
      "df+1,2": [rise, pair],
      "b+4,2,3": [launch],
      "d+1+2": ["whiff"],
    },
    Azucena: {
      "f,f,F+3,2": [
        "whiff",
        low14,
        undefined,
        "Block the low at −14. " + lowNote,
      ],
      "4,1": [rise, jab],
      "df+1,4,1": ["whiff"],
    },
    Bob: {
      "b+2,2": [rise],
      "f,n,d,DF+4": [
        rise,
        jab,
        undefined,
        "Guard both mids for the i10 punish.",
      ],
      "d+4,3": [rise],
      "f,F+4": [
        "guard",
        quickRise,
        undefined,
        "Block the smaller low and take the rising kick.",
      ],
    },
    Bryan: {
      "1": ["whiff"],
      "1+2,1": [
        rise,
        bolt,
        undefined,
        "Stay up for the mid that splats. " + fourteen,
      ],
      "df+2,3": [shoulder, rise],
      "qcb+3": [
        low,
        stagger,
        "Block the hatchet at −13. " +
          lowNote +
          " On hit he has +5. Respect the elbow.",
      ],
    },
    Claudio: {
      "f,f,F+2": [rise, shoulder],
      "ws1,1": [rise],
      "uf+4": [
        "whiff",
        undefined,
        "Step left early. With the wall cutting off the step, block and punish at −13.",
      ],
    },
    Clive: {
      "f+2,1": [rise, shoulder],
      "2,2,2": [jab, "1"],
      "f+3": [
        bolt,
        rise,
        "Stop after one poke and guard the panic swing. " + fourteen,
      ],
    },
    "Devil Jin": {
      "b,f+2,1,2": ["whiff", shoulder],
      "df+1,2": [
        rise,
        shoulder,
        "Block the opening mid and crouch under the high. Launch as his fist passes overhead.",
      ],
      "f,n,d,DF+4": [stagger],
    },
    Dragunov: {
      "f,f,F+2": [
        "whiff",
        low,
        "Walk left before his arm comes down. Confirm he has passed you before swinging. On block he keeps advantage.",
        "The low catches the walk. Crouch block at −13. " + lowNote,
      ],
      "b+4,2,1": [rise],
      "f+3,1+2": ["1", jab],
      "df+1,4": [rise],
      "2,1": ["whiff"],
    },
    Eddy: {
      "4,4": ["whiff", mid],
      "1,2,3": [rise],
      "RLX.4,3": [
        law || shaheen || fahk || drag || steve || alisa ? mid : shoulder,
        kaz ? shoulder : steve ? bolt : launch,
        "Hold both kicks, then take the i13 punish. A jab can pass over Relax.",
        "Guard the single launcher. Check the distance before committing to the mid.",
      ],
    },
    Fahkumram: {
      "3+4": ["whiff"],
      "3,1": [rise, pair],
      "df+1,4": [rise, shoulder],
    },
    Feng: { "df+1": ["whiff"], "b+4,2": [rise, jab], "1,3": [rise, rise] },
    Heihachi: {
      "df+1:2*": ["whiff", rise],
      "1,b+2,4": ["1", low],
      "FUJ.2": ["whiff"],
    },
    Hwoarang: {
      "d+3,4": [
        quickRise,
        launch,
        undefined,
        "His long mid catches ducking. On block, check the distance before launching at −19.",
      ],
      "RFS.2": [
        "whiff",
        jab,
        undefined,
        "Reverse the walk for left flamingo. Guard both mids for the i10 punish.",
      ],
      "ws2,3": [rise, pair],
      "RFS.d+4,3,4": [rise],
    },
    "Jack-8": {
      "df+2": [
        "whiff",
        feng ? "f+3,4" : launch,
        "Step right into guard before the arm extends. On a confirmed stop at −14, use " +
          bolt +
          ".",
        "Hold the extension. The second punch has a long recovery. Close the gap if needed.",
      ],
      "ws2,4": [
        rise,
        low14,
        undefined,
        "The other mid forces crouch at −14. " + lowNote,
      ],
      "b+4,4": ["1", quickRise],
    },
    Jin: {
      "1,2,3": ["whiff", launch],
      "2,1,4": [
        jab,
        quickRise,
        undefined,
        "When the leg turns over for the low, block and take the rising kick.",
      ],
      "d+2": [
        low14,
        shoulder,
        "His low is −14. " + lowNote,
        "Guard the hopkick standing and take the i13 punish.",
      ],
      "df+2": ["1"],
    },
    Jun: {
      "b+2,1": ["whiff", shoulder],
      "1+4,3,1": [
        "1",
        quickRise,
        undefined,
        "Block the low instead and take the rising kick.",
      ],
      "b+3": [
        feng ? "df+3" : punish(18),
        quickRise,
        "Punish the single keepout kick only on a stop read. It gives at least 18 frames, but check the distance.",
      ],
    },
    Kazuya: {
      "f,F+3": ["whiff", rise],
      "1,1,2": [
        punish(17),
        undefined,
        "Guard all three. Launch as soon as you recover from the last punch. A pause after two can bait a late attempt.",
      ],
      "df+1,2": [rise],
      "f,n,d,df:2": ["whiff", pair],
    },
    King: {
      "f+2,1": [rise, launch],
      "f,hcf+1": ["1", "1+2"],
      "f,F+2": ["whiff"],
      "df+2,1": [rise],
    },
    Kuma: bears,
    Panda: bears,
    Kunimitsu: { "2,2": ["whiff"], "f+4": ["whiff"], "3,4": [rise] },
    Lars: {
      "db+1,3": [
        rise,
        quickRise,
        undefined,
        "If he stops at the first low, use the rising kick immediately.",
      ],
      "2,1": [
        "whiff",
        bolt,
        undefined,
        "Watch for a later Silent Entry armour swing. Guard it standing. " +
          fourteen,
      ],
      "db+4": [rise, launch],
    },
    Law: {
      ws4: ["whiff"],
      "UF+4,3": [
        "1",
        kaz ? shoulder : steve ? bolt : launch,
        undefined,
        "On the held flip stop, punish the crouching recovery with a mid if close.",
      ],
      "4,3": [rise],
      "uf+1,3": [
        "parry",
        undefined,
        "Guard the punch and low parry the kick. On a low block you have 13 frames. " +
          lowNote,
      ],
    },
    Lee: { "df+4,4": [rise], "1,3:3:3": [launch], "1": ["whiff"] },
    Leo: {
      "b+1,4": ["whiff", jab],
      "uf+2,1": ["whiff", jab],
      "ws1,4,1": ["parry", quickRise],
    },
    Leroy: {
      "2,1,2": [rise, jab],
      "df+1,1+2": [rise],
      "HRM.4": ["whiff", shoulder],
    },
    Lidia: {
      "f,f,F+1": ["whiff", jab],
      "f,F+2": ["guard", rise],
      "df+1": [
        "whiff",
        undefined,
        "Step right against the elbow poke in neutral. It covers your left. Block again before checking for the miss.",
      ],
    },
    Lili: {
      "df+3+4,3+4": ["1"],
      "d+2,2,3": [rise, shoulder],
      "d+3+4": [launch],
      "df+1": ["whiff"],
    },
    "Miary Zo": {
      "MOR.1,2": [rise, shoulder],
      "4,4": ["1", rise],
      "df+2": ["whiff", low14],
    },
    Nina: {
      "d+4,1": [
        quickRise,
        rise,
        "Crouch through the jab. The fast rising kick checks a tight sidestep cancel. Use the rising launcher only on a long whiff.",
      ],
      "4,4,4": ["whiff"],
      "ub+1": [
        launch,
        undefined,
        "Pause after your first poke to bait the evasive jump. Block and punish at −16 if in reach.",
      ],
    },
    Paul: {
      "df+1~b": ["whiff", rise],
      "qcf+2": [
        "guard",
        undefined,
        "Check the pushback first. With Paul pinned and no separation, launch with " +
          punish(17) +
          " at −17. At tip range, dash up behind guard.",
      ],
      "d+4": [stagger, launch],
    },
    Raven: {
      "db+2": ["whiff"],
      "f,f,F+3": [
        "whiff",
        undefined,
        undefined,
        "The short dash into the rising counter-hit mid is safe. Take your turn with a check.",
      ],
      "db+2,1,1": [shoulder],
    },
    Reina: {
      "f,F+2": [
        "whiff",
        rise,
        "Step left before the punch connects, confirm the miss and check for the spin. A late launch can run into armour.",
      ],
      "1,2,3,4": [crouchJab, jab],
      "b+1,1,3,3": [
        mid,
        jab,
        "Check after the first kick with your quick mid. If you waited, block and punish the final kick instead.",
      ],
    },
    "Roger Jr.": {
      "AST.3+4": [rise],
      "f+1+4": ["1", "2"],
      "db+4": ["guard", rise],
      "df+3": [
        "guard",
        shoulder,
        undefined,
        "Guard the hopkick and punish at −13.",
      ],
    },
    Shaheen: {
      "d+3": [crouchJab, pair],
      "f+2,4,4": ["parry", pair],
      "df+2": ["whiff", low14],
    },
    Steve: {
      "2,1": [crouchJab, jab],
      "df+1,2": [rise, jab],
      "df+1": ["whiff"],
    },
    Victor: {
      "df+3,4,2": ["1"],
      "IAI.1,2,2": [
        mid,
        undefined,
        "After two cuts, check with a quick mid to catch the stop or float the final attack. If you guard all three, launch from crouch.",
      ],
      "f,f,F+2": ["whiff"],
      "uf+1,1": [
        mid,
        undefined,
        "Use a quick mid against the stance cancel. A full block gives you 14 frames. " +
          fourteen,
      ],
    },
    Xiaoyu: {
      "H.f+2,1,2": [
        "whiff",
        shoulder,
        undefined,
        "The alternate kick catches the step. Guard it and use the i13 punish.",
      ],
      "1,d+2,1+2": ["whiff"],
      "f,f,F+3": ["whiff", "parry"],
    },
    Yoshimitsu: { "3,1": [rise], "DGF.4": ["whiff"], "1+4": ["whiff", rise] },
    Zafina: {
      "df+1,4": [rise, pair],
      "SCR.3,3": [rise],
      "1+2,4,4": ["1", jab],
      "MNT.1": ["whiff"],
    },
  };
  // A ducked high gives a whiff window. A blocked −15 low is one frame short of Steve’s FC launcher.
  if (steve) {
    slots.Bryan["qcb+3"][1] = rise;
    slots.Asuka["b+4,2,3"][2] =
      "Guard the last kick. At −16 take Shotgun up close. Use Sonic Fang at range.";
    slots.Jin["1,2,3"][3] =
      "Guard the faster punch finish and take Shotgun at −16. Save the step for the kick.";
    slots.Feng["1,3"][1] = low14;
    slots.Feng["1,3"][3] =
      "The sliding low is −15. Use Sonic Fang from crouch. Finishing Blow needs another frame.";
    slots.Nina["d+4,1"][1] = low14;
    slots.Nina["d+4,1"][3] =
      "On a read that she stops at the low, punish at −15 with Sonic Fang. If she adds the jab, stay down until it passes.";
    slots.Hwoarang["d+3,4"][1] = punish(19);
    slots.Paul["d+4"][1] = punish(17);
    slots.Alisa["b+3+4"][1] = punish(17);
    slots["Jack-8"]["df+2"][1] = punish(17);
    slots.Law["UF+4,3"][1] = punish(17);
    slots.Victor["IAI.1,2,2"][3] =
      "On a hard read that he stops, launch at −19 with up and 2. If you guard all three, stay crouched for Finishing Blow.";
    slots["Roger Jr."]["db+4"][2] =
      "The first kick is mid. Guard standing and watch for the next kick. Punish only on a stop read.";
    slots.Lars["db+4"][3] =
      "Stand through both mid kicks and punish the last at −15 with Shotgun.";
    slots.Alisa["b+3+4"][0] = "u+2";
    slots.Lee["1,3:3:3"][0] = "u+2";
    slots.Lili["d+3+4"][0] = "u+2";
    slots.King["f+2,1"][3] =
      "The other route is three mids. Guard all three and take Shotgun at −15.";
    slots.Paul["qcf+2"][2] =
      "With Paul pinned and no pushback, use u+2 at −17. If he slides back, use Sonic Fang only if it reaches.";
    slots.Kazuya["1,1,2"][2] =
      "Wait for the final mid. At −17 launch with straight up and 2. Do not use up-forward.";
    slots.Dragunov["b+4,2,1"][2] =
      "Guard both mids. Duck the last high and stay down for Finishing Blow. If he stops early, block the next exchange.";
  }
  if (drag) {
    slots.Dragunov["b+4,2,1"][2] =
      "Stand through the mids and duck the high. Rise with 2 when the arm has passed. If he cancels into Sneak, keep guarding.";
  }
  if (law || shaheen) {
    slots.Paul["qcf+2"][2] = law
      ? "If his back hits the wall, launch with the tap hopkick. At a distance test 3+4,4. Dash guard if it would fall short."
      : "At the wall launch with the hopkick. On pushback test b+3+4 against a standing recovery. At the tip, dash guard.";
    slots.Dragunov["b+4,2,1"][2] =
      "Stay standing through the mids. Duck the final high and " +
      (law
        ? "rise with 2 on the miss."
        : "hopkick on the miss. Use ws2 only when he takes longer to recover.") +
      " If he enters Sneak, wait for the next attack.";
    slots.Shaheen["d+3"][2] =
      "At +4 in Stealth Step his fast high beats a jab. The crouch jab can get underneath it, but the jumping mid beats that. Block the plain low for −14. The stance transition leaves only −10.";
    if (shaheen) {
      slots.Bryan["qcb+3"][1] = "ws2";
    }
  }
  if (alisa) {
    slots.Alisa["b+3+4"][2] =
      "Wait for both kicks. At −17 rise into uf+4,4 from your standing guard. Dash in first if the pushback leaves her out of reach.";
    slots.Paul["qcf+2"][2] =
      "With Paul pinned, launch with b+3+4 at −17. If he slides away, dash and guard instead of throwing the kick at air.";
    slots.Dragunov["b+4,2,1"][2] =
      "Stand through the mids and duck the final high. Rise into uf+4,4 as the arm passes. If he enters Sneak, keep guarding.";
    slots.Shaheen["d+3"][2] =
      "From the low into Stealth Step he has +4. Block the plain low for −14 and take ws1,2. Do not jab into his stance high.";
  }
  if (ling) {
    slots.Dragunov["b+4,2,1"][2] =
      "Stand through the mids and duck the final high. Rise into uf+3 as the arm passes. If he enters Sneak, keep guarding.";
    slots.Shaheen["d+3"][2] =
      "From the low into Stealth Step he has +4. Block the plain low at −14 and take ws1+2,1+2. Do not press into his stance high.";
    // The hatchet is only −13, too short for the i16 rising launch.
    slots.Bryan["qcb+3"][1] = undefined;
  }
  if (victor) {
    slots.Dragunov["b+4,2,1"][2] =
      "Stand through the mids and duck the final high. Rise into ws1 as the arm passes. If he enters Sneak, keep guarding.";
    slots.Shaheen["d+3"][2] =
      "From the low into Stealth Step he has +4. Block the plain low at −14 and take ws3,2. Do not press into his stance high.";
    // The hatchet is only −13, too short for the i15 rising launch.
    slots.Bryan["qcb+3"][1] = undefined;
    // Wavu's tricky-move table: b+3,1 reaches a Deathfist that slides away.
    slots.Paul["qcf+2"][2] =
      "With Paul pinned and no pushback, launch with df+2 at −17. If he slides away, b+3,1 reaches farther. At the tip, dash guard.";
  }
  if (bob) {
    // Specific reach, recovery and string exceptions to the standing ladder.
    slots.Alisa["b+3+4"] = [
      "db+1+2",
      "db+1+2",
      "Wait for the second kick. Buffer the mid launcher on the last block. Test the distance before swinging.",
    ];
    slots.Asuka["b+4,2,3"] = [
      "f,n,d,df+1",
      undefined,
      "Guard to the last kick. A perfect −16 window allows United Step 1. Use the i14 string if you cannot start the motion immediately.",
    ];
    slots.Bryan["df+2,3"][0] = "f+2,3";
    slots.Bryan["df+2,3"][2] =
      "Wait for the knee. Use the i12 reaching pair on block. In Heat use the enhanced f+2 string.";
    slots.Dragunov["b+4,2,1"][2] =
      "Stand for both mids. Duck the last punch, then rise with 2,1 when it clears. On a Sneak cancel, guard the stance instead.";
    slots.Eddy["RLX.4,3"][0] = "b+2,1";
    slots.Eddy["RLX.4,3"][1] = "b+2,1";
    slots.Eddy["RLX.4,3"][2] =
      "Guard both kicks and catch the −13 with two mids. The high starters can sail over Relax.";
    slots.Hwoarang["d+3,4"][1] = "db+1+2";
    slots["Jack-8"]["df+2"][1] = "db+1+2";
    slots.Jin["1,2,3"][1] = "f,n,d,df+1";
    slots.Dragunov["f,f,F+2"][1] = "ws1,3";
    slots.Dragunov["f,f,F+2"][3] =
      "A blocked d+2 gives 13 frames. Take the two rising mids against his crouching recovery. Choose ws1,2 for Heat if both hits reach.";
    slots.King["f+2,1"][1] = bolt;
    slots.King["f+2,1"][3] =
      "Wait for all three hits of the body blow branch. At −15 take Apicius on standing recovery and confirm the ground hit.";
    slots.Lars["db+4"][3] =
      "When he checks your duck with df+3,3, stand for both kicks and take Apicius at −15.";
    slots.Lee["1,3:3:3"][0] = "db+1+2";
    slots.Lee["1,3:3:3"][2] =
      "Count all four contacts. Buffer the mid launcher against the −17 finish. On a two-hit stop take 1,1,2 at −11 only if you read it early.";
    slots.Lili["d+3+4"][0] = "db+1+2";
    slots.Lili["d+3+4"][2] =
      "Guard the grounded Matterhorn and buffer the mid launcher at −21. Check distance before committing.";
    slots.Lidia["f,F+2"][1] = "db+1+2";
    slots.Lidia["f,F+2"][3] =
      "On a blocked HRS.1+2 at −18, catch the low recovery with db+1+2. Wait if she holds the stance.";
    slots.Shaheen["d+3"][1] = "ws4";
    slots.Shaheen["d+3"][3] =
      "Block the low from Stealth Step and take one rising kick at −12.";
    bears["f,f,F+1+2"][1] = "f,n,d,df+1";
    slots.Law["UF+4,3"][1] = "db+1+2";
    slots.Law["UF+4,3"][3] =
      "If he holds the diagonal and stops after the first flip, launch the crouching recovery at −17 with the mid.";
    slots.Law["ws4"][3] =
      "If you hold guard through ws4,3, use b+2,1 at −14. The high Apicius opener can miss his crouching recovery.";
    slots.Nina["ub+1"][0] = "f,n,d,df+1";
    slots.Paul["qcf+2"] = [
      "db+1+2",
      undefined,
      "Buffer the mid at −17 if the fist finishes close. It can miss a tip-range Deathfist. Dash guard if separated.",
    ];
    slots.Paul["d+4"][1] = "db+1+2";
    slots.Shaheen["d+3"][2] =
      "On hit into Stealth Step, guard first. A crouch jab slips the quick high but loses to his jumping mid. Block the plain low for ws2,1. The transition leaves only −10.";
    slots.Bob["b+2,2"][1] = "b+2,1";
    slots.Bob["b+2,2"][3] =
      "His other punch is a mid at −13. Take your own b+2,1 into Spinner Ball when he chooses it.";
    bears["1,1,1"][0] = "f,n,d,df+1";
  }
  if (id === "claudio") {
    slots.Claudio["f,f,F+2"] = [
      "ws2",
      "b+1",
      "Duck the running high only on a committed approach read. Rise with 2 once it passes; after a shorter dash, guard the mid ff+4 instead.",
      "Against the mid approach stay standing, then re-space around its roughly neutral block recovery.",
    ];
    slots.Claudio["ws1,1"] = [
      "ws2",
      "ws4",
      "Block the first rising mid and duck the high second hit. Launch after it whiffs; with Starburst, ws1,2 ends mid, so guard it.",
      "The mid finish can be stepped left between hits. Re-guard if Claudio delays the second hit.",
    ];
    slots.Claudio["uf+4"] = [
      "whiff",
      "d+1+2",
      "Step left before the hopkick lifts. Confirm the miss; if your back touches the wall, block and take the i13 mid at −13.",
      "Do not sidestep late into its active frames or mistake the running high for the hopkick.",
    ];
    slots.Shaheen["d+3"][2] =
      "Guard the low first. A Stealth Step transition changes the window; ws4 is for the plain blocked low, not an automatic answer to his stance mid.";
    slots.Paul["qcf+2"][2] =
      "At a close blocked Deathfist, uf+4 launches. If pushback separates you, check b+4,2 reach before committing; otherwise dash guard.";
  }
  if (id === "clive") {
    slots.Clive["f+2,1"] = [
      "ws2", "1+2",
      "Block the first mid, duck only when the high slash starts, then rise with 2 as it passes. Do not crouch early into f+2,2's mid branch.",
      "The alternate f+2,2,2 ends in a punishable mid. Stand through all three and take the i13 1+2 if still in range.",
    ];
    slots.Clive["2,2,2"] = [
      "1,2", "1+2",
      "Guard all hits of the completed string, then take the i10 punish at −11. Do not mash after 2,2; he can stop or choose a different finish.",
      "The 2,2,1+2 branch changes the ending. Guard the whole animation and check whether it leaves Clive crouching before choosing a high punish.",
    ];
    slots.Clive["f+3"] = [
      "df+1,2,1", "df+2",
      "Guard the evasive jump and use the i14 wall string only if he lands close and upright. A clean whiff has enough recovery for df+2.",
      "A late sidestep can be clipped by the jump. Step before lift-off, then confirm the actual miss.",
    ];
    slots.Paul["qcf+2"] = [
      "df+2", "f+1+2",
      "At a close blocked Deathfist, try the i15 sword launch. The pushback can make it miss, so confirm reach before committing.",
      "At tip range use the longer f+1+2 only if it reaches during recovery; otherwise take space and guard.",
    ];
  }
  const adapt = (text: string) => {
    if (!steve && !drag && !law && !shaheen && !alisa && !bob && !ling && !victor)
      return text;
    const common = text
      .replaceAll("i12 pair", "i12 punish")
      .replaceAll("jab pair", "jab punish")
      .replaceAll("i13 pair", "i13 punish");
    if (victor)
      return common
        .replaceAll("Down jab", "db+2")
        .replaceAll("down jab", "db+2")
        .replaceAll("crouch jab", "db+2");
    if (ling)
      return common
        .replaceAll("Down jab", "d+2")
        .replaceAll("down jab", "d+2")
        .replaceAll("crouch jab", "d+2");
    return steve
      ? common
          .replaceAll("rising kick", "rising punch")
          .replaceAll("rising launcher", "full crouch launcher")
      : common;
  };
  return Object.fromEntries(
    (Object.keys(plans) as Fighter[]).map((f) => [
      f,
      plans[f].map((pattern) => {
        const [
          reply,
          alternative,
          timing = pattern.timing,
          change = pattern.change,
        ] = slots[f][pattern.move];
        return {
          ...pattern,
          reply,
          alternative,
          timing: adapt(timing),
          change: adapt(change),
        } satisfies Read;
      }),
    ]),
  ) as DefenceKit["plans"];
}
export function defence(id: Player): DefenceKit {
  if (added(id)) {
    const plans = readings(id);
    if (id === "claudio") {
      for (const opponent of ["Law", "Shaheen", "Lee", "Xiaoyu"] as const) {
        const phoenix = opponent === "Xiaoyu";
        plans[opponent].unshift({
          cue: phoenix ? "Phoenix slide" : "Slide at the feet",
          move: phoenix ? "AOP.3+4" : opponent === "Law" ? "FC.df,d,df+3" : "FC.df,d,DF+3",
          action: "Block low",
          reply: "ws4",
          timing: opponent === "Lee"
            ? "Float immediately only on a deep block. Lee can recover at the tip; hold guard when the rising kick cannot reach."
            : "Float airborne recovery with the single rising kick. Do not wait for the slower ws2 launcher.",
          other: phoenix ? "AOP.2" : opponent === "Lee" ? "df+4,4" : "ws2",
          change: "The mid branch beats a pre-committed crouch. Stand guard until you see the low actually blocked.",
        });
      }
      plans.Claudio.unshift(
        {
          cue: "Mid into duckable high",
          move: "3,2",
          action: "Duck",
          reply: "ws2",
          timing: "Block the 3 mid, duck the 2 high, then rise with 2 as the hand clears. Do not duck the df+3,1 mid branch.",
          other: "df+3,1",
          change: "The alternate follow-up is mid and −14 on block. Stand through it and take your i14 3,2 only if Claudio is upright.",
        },
        {
          cue: "Starburst mid pair",
          move: "STB.d+1,2",
          action: "SSL",
          reply: "whiff",
          timing: "Block the first mid, step left before the second at its interrupt gap, then guard. Punish only when the second swing actually misses.",
          other: "d+1,2",
          change: "The unpowered pair is −9; a blocked full string is safe. Do not press a canned punish into either version.",
        },
      );
    }
    if (id === "clive") {
      plans.Clive.unshift(
        {
          cue: "Phoenix entry into high or low",
          move: "b+2",
          action: "Duck",
          reply: "ws2",
          timing: "The sword entry is high. Duck on a confirmed b+2, then launch as the high whiffs; return to standing guard if Clive entered PHX another way.",
          other: "PHX.2",
          change: "The stance mid catches an early crouch. Block it and take your turn at −9 rather than swinging during the animation.",
        },
        {
          cue: "Charged Heat mid",
          move: "H.f+2,2,1*",
          action: "Interrupt",
          reply: "1,2",
          timing: "After the second blocked mid, interrupt the charge before the final guard break. The short release is quicker, so practise both recordings.",
          other: "H.f+2,2,1",
          change: "Guard the uncharged finish: it is safe at −9. Do not force an i10 punish into it.",
        },
      );
    }
    if (id === "devil-jin") {
      plans["Devil Jin"].unshift(
        {
          cue: "Mirror wavedash",
          move: "f,n,d,DF+4",
          action: "SSR",
          reply: "ws2",
          timing: "Step right before the dash attack becomes active, then crouch and block the sweep. On a blocked grounded sweep, launch with i14 ws2. A realigned wave can catch the step, so re-block when he delays.",
          other: "f,F+2",
          change: "The approaching mid is safe at -8. Do not treat the electric high and the mid as the same recovery window.",
        },
        {
          cue: "Crow high in Heat",
          move: "H.MCR.1+2",
          action: "Duck",
          reply: "ws2",
          timing: "The unblockable is a high. Crouch on the Crow animation only after identifying the Heat version, then launch the whiff.",
          other: "MCR.2,2",
          change: "The homing two-mid pair catches a crouch. Stand guard, then take the i14 rising punish only if he did not Heat Dash.",
        },
      );
      plans.Bryan.find((p) => p.move === "qcb+3")!.alternative = undefined;
      plans.Dragunov.find((p) => p.move === "b+4,2,1")!.timing = "Stand through both mids, duck the final high, then rise with ws2 as the arm clears. If Dragunov cancels into Sneak, guard the next stance attack instead.";
    }
    for (const opponent of ["Law", "Shaheen", "Lee", "Xiaoyu"] as const) {
      if (id === "claudio") break;
      const x = opponent === "Xiaoyu";
      plans[opponent].unshift({
        cue: x ? "Phoenix slide" : "Slide under guard",
        move: x
          ? "AOP.3+4"
          : opponent === "Law"
            ? "FC.df,d,df+3"
            : "FC.df,d,DF+3",
        action: "Block low",
        reply: id === "azucena" ? "ws4,1" : id === "devil-jin" ? "ws3" : "ws4",
        timing:
          opponent === "Lee"
            ? "Float only on a deep block. At the tip Lee can recover at −9."
            : "Catch airborne recovery immediately with the rising kick. Check the height before extending.",
        other: x ? "AOP.2" : opponent === "Lee" ? "df+4,4" : "ws2",
        change:
          "Stand guard on the mid branch. Do not commit to the rising pickup until you see the low block.",
      });
    }
    return { id, ...additions[id], plans, punish: (m) => answer(id, m) };
  }
  if (id === "bob") {
    const plans = readings(id);
    for (const fighter of ["Law", "Shaheen", "Xiaoyu"] as const) {
      const xiaoyu = fighter === "Xiaoyu";
      plans[fighter].unshift({
        cue: xiaoyu ? "Phoenix slide" : "Crouch dash into slide",
        move: xiaoyu ? "AOP.3+4" : fighter === "Law" ? "FC.df,d,df+3" : "FC.df,d,DF+3",
        action: "Block low",
        reply: "ws4",
        timing:
          "Crouch block the sliding foot. Float with one rising kick before they land. Scoop with db+2 and take the Slide route.",
        other: xiaoyu ? "AOP.2" : "ws2",
        change: xiaoyu
          ? "Stand against the Phoenix mid. Release crouch and guard instead of buffering the rising kick."
          : "If they rise into the mid instead, stop crouching and block. Check the recovery and distance before committing.",
      });
    }
    plans.Lee.unshift({
      cue: "Slide at the feet",
      move: "FC.df,d,DF+3",
      action: "Block low",
      reply: "ws4",
      timing:
        "On a deep block, float with the rising kick. The late slide can be as safe as −9. Hold guard at the tip.",
      other: "df+4,4",
      alternative: "ws2,1",
      change:
        "When he goes mid into high instead, duck the second kick and launch the miss.",
    });
    plans.Bob.unshift(
      {
        cue: "Zesty after the first kick",
        move: "b+4,3",
        action: "SSR",
        reply: "whiff",
        timing:
          "Guard the first mid, then step right as the delayed kicks start. Confirm the last kick missed before attacking.",
        other: "b+4,4",
        alternative: "ws2,1",
        change:
          "The quicker branch ends high. If you recognise the timing, duck the high and launch. Do not duck the Zesty mid.",
      },
      {
        cue: "Rising punish bait",
        move: "ws2,1",
        action: "Stand guard",
        reply: "db+1+2",
        timing:
          "If Bob guesses wrong on a rising punish, guard both mids. The second is −20. Buffer the launcher.",
        other: "ws2,2",
        alternative: "ws1,2",
        change:
          "The faster finish leaves you crouching at −13. Rise into the elbow for Heat.",
      },
      {
        cue: "Heat triple mid",
        move: "H.uf+1,2,2",
        action: "SSL",
        reply: "whiff",
        timing:
          "Step left after the second mid against the committed third hit. If the last hit reaches guard, respect +5.",
        other: "uf+1,2",
        change: "He can stop safely after two. Return to guard when nothing comes out.",
      },
      {
        cue: "Roll into the high",
        move: "BAL.1,2",
        action: "Duck",
        reply: "ws2,1",
        timing:
          "After blocking the rolling mid, duck the high on a read. Launch as the arm passes.",
        other: "H.BAL.1,4",
        change:
          "In Heat the alternate string stays mid and gives Bob +4. Stand through it and give up the immediate button.",
      },
    );
    return {
      id,
      slug: id,
      player: "Bob",
      punish: (m) => answer(id, m),
      plans,
      launch: {
        "db+1+2": "snipe",
        "f,n,d,df+1": "washer",
        "ws2,1": "rising",
        parry: "parry",
      },
      followUp: {
        ws4: ["float", "Slide only"],
        "d+1+2,2,1": ["apicius", "Ground hit"],
        "ws1,2": ["slash", "In Heat"],
        "df+4,4": ["ring", "In Heat"],
        "f,F+2": ["zip", "In Heat"],
        "b+2,1": ["backRoll", "Back only"],
      },
      whiff: ["db+1+2", "f,F+2"],
      source: "https://wavu.wiki/t/Bob_punishers",
      extra: [
        [
          "ws1,3",
          "i13 · rising mids",
          "Use the hip against crouching recovery. It gives up Heat entry in exchange for a mid second hit.",
        ],
        [
          "b+2,1",
          "i13 · crouching target",
          "Two mids. Hold forward on hit for +12g in Spinner Ball. Against their exposed back the rolling pair is guaranteed.",
        ],
        [
          "H.f+2,1+2,1",
          "i12 · in Heat",
          "Use this instead of the regular pair on a confirmed standing punish. The last hit breaks floors. You spend Heat time.",
        ],
        [
          "b+2,2,4,4",
          "i13 · back exposed",
          "Take 57 without the stance if they cannot turn. The second punch is high against a frontal guard.",
        ],
        [
          "f,F+2",
          "Reach · Heat",
          "Dash into the mid when the opponent retreats beyond Abats Snipe. Allow frames for travel, especially after pushback.",
        ],
        [
          "ws4",
          "Airborne slide",
          "Float with one kick and follow with db+2. Use ws2,1 instead for a grounded sweep stagger.",
        ],
        [
          "d+3+4",
          "Grounded",
          "When the wall keeps them close, hit the floor with the flip. It is −12 if they recover in time to stand guard.",
        ],
      ],
    };
  }
  if (id === "law" || id === "shaheen") {
    const law = id === "law";
    const plans = readings(id);
    const float = law ? "ws4" : "ws1";
    for (const target of ["Law", "Shaheen"] as const) {
      plans[target].unshift({
        cue: "Crouch dash into slide",
        move: target === "Law" ? "FC.df,d,df+3" : "FC.df,d,DF+3",
        action: "Block low",
        reply: float,
        timing: law
          ? "Block the sliding foot and rise with 4. Hold forward into DSS and catch the float with the up-forward weapon."
          : "Block the slide, rise with 1 and take 3 into Stealth Step. Do not wait for the slower launcher.",
        other: "ws2",
        alternative: "uf+4",
        change:
          "The same crouch can hide a rising mid. Stand and block the uppercut, then launch with the tap hopkick. Practise both recordings at the same distance.",
      });
    }
    return {
      id,
      slug: id,
      player: law ? "Law" : "Shaheen",
      punish: (m) => answer(id, m),
      plans,
      launch: { "df+2": "upper", "uf+4": "hop", ws2: "rise", parry: "parry" },
      followUp: law
        ? { ws4: ["float", "Slide only"], "b+1+2": ["armour", "On hit"] }
        : {
            ws1: ["float", "Slide only"],
            "db+2,1": ["rapid", "In Heat"],
            "b+3+4": ["armour", "In Heat"],
          },
      whiff: law ? ["3+4,4", "df+2"] : ["df+2", "db+2,1"],
      source: "https://wavu.wiki/t/" + (law ? "Law" : "Shaheen") + "_punishers",
      extra: law
        ? [
            [
              "2,b+2",
              "i10 · stay close",
              "The elbow gives +7 on hit. Choose this against an opponent waiting to duck a stance high.",
            ],
            [
              "4,3",
              "i13 · DSS",
              "Hold forward for +16 guard advantage on a normal punish. They can still block. The combo requires a counter hit.",
            ],
            [
              "b+4,3",
              "i14 · wall",
              "Homing mid into high. Use the pair to splat when both hits reach.",
            ],
            [
              "df+2",
              "i15 · standing",
              "Safe mid against standing recoveries. If they recover crouching, tap the hopkick.",
            ],
            [
              "ws4",
              "Slide float",
              "Hold forward on the rising kick for the airborne pickup. Use the slide route only against a floating body.",
            ],
          ]
        : [
            [
              "df+4,3",
              "i14 · wall",
              "Mid into high. The direct splat keeps your Heat available.",
            ],
            [
              "b+2",
              "i14 · grey health",
              "Single mid. Take away recoverable life when a high would be risky. Check range for the attack throw.",
            ],
            [
              "df+2",
              "i15 · standing",
              "Safe launcher against a standing miss. A crouching normal hit gives only a small advantage.",
            ],
            [
              "b+3+4",
              "i16 · reach",
              "Long high armour against a distant standing recovery. It can miss a crouching opponent.",
            ],
            [
              "ws1",
              "Slide float",
              "Use the quick rising jab to catch a sliding body, then go to the slide route. A normal grounded punish needs a different move.",
            ],
          ],
    };
  }
  if (id === "alisa")
    return {
      id,
      slug: id,
      player: "Alisa",
      punish: (m) => answer(id, m),
      plans: readings(id),
      launch: {
        "uf+4,4": "inbound",
        "b+3+4": "tornado",
        ws2: "lift",
        parry: "parry",
      },
      followUp: {
        "f+2,1": ["session", "In Heat"],
        "f+3,2": ["access", "DES follow-up"],
        "b+4,4": ["kicks", "Boot follow-up"],
      },
      whiff: ["b+4,4", "uf+4,4"],
      source: "https://wavu.wiki/t/Alisa_punishers",
      extra: [
        [
          "1,1",
          "i10 · DES",
          "Two highs, +5 on hit. Add 1+2 to enter Destructive Form and keep the turn.",
        ],
        [
          "df+4",
          "i12 · crouching target",
          "Single mid at +4c. Use it when the 2,2 pair would pass over a low recovery.",
        ],
        [
          "f+3,2",
          "i14 · knockdown",
          "Two highs for +39d. Take this over f+1+2 against a standing recovery when you want oki.",
        ],
        [
          "df+2",
          "i16 · standing only",
          "Launches a standing target. Against a crouching recovery it gives only +7 without counter hit.",
        ],
        [
          "b+4,4",
          "Whiff · long range",
          "The farthest whiff punish. On a normal hit add 3 or 4 for SBT and confirm the guaranteed follow-up.",
        ],
      ],
    };
  if (id === "ling") {
    const plans = readings(id);
    // Mirror reads from the TekkenDocs anti-strat (game version 3.01).
    plans.Xiaoyu.unshift(
      {
        cue: "Hypnotist from a −2 entry",
        move: "HYP.3",
        action: "SSL",
        reply: "whiff",
        timing:
          "After a blocked 1,d+2~B, BT.2,1~B or AOP.1~B she is only −2 in Hypnotist. Step left and duck. This covers every option from one step.",
        other: "HYP.2",
        change:
          "After more steps or in Heat, the mid is plus on block. Guard it and take your turn after.",
      },
      {
        cue: "Cali Roll after a blocked jab string",
        move: "BT.f+3+4,3+4",
        action: "Stand guard",
        reply: "1,d+2",
        timing:
          "It crushes highs, so do not jab into her back turn. Block the kick at −11 and punish at once, before she can roll again.",
        other: "1,d+2",
        alternative: "b+1",
        change:
          "If she stays back turned without rolling, use a mid. Your i8 b+1 checks her before the next roll.",
      },
    );
    return {
      id,
      slug: "xiaoyu",
      player: "Xiaoyu",
      punish: (m) => answer(id, m),
      plans,
      launch: {
        "3": "cloud",
        "b+1+2": "palms",
        "uf+3": "rise",
        "ub+3": "ashes",
        parry: "parry",
      },
      followUp: {
        "b+4,1": ["moonhare", "In Heat"],
        "AOP.2,1": ["palm", "In Heat"],
        "db+1": ["storm", "In Heat"],
        "f,F+4": ["blaze", "CH launch"],
      },
      whiff: ["b+1+2", "3"],
      source: "https://wavu.wiki/t/Xiaoyu_punishers",
      extra: [
        [
          "b+1",
          "i8 · crouching target",
          "Mid that stays active on frames 8–13. Use it when 1,d+2 would pass over a low recovery. −12 if blocked.",
        ],
        [
          "FC.1",
          "i10 · crouch jab",
          "Her crouch jab after a small low. Her standing d+1 is Sunset Fan, not a jab.",
        ],
        [
          "df+2,1+2",
          "i14 · wall",
          "Two mids for a high-damage wall splat. Take Cloud Kick in the open.",
        ],
        [
          "ws2*",
          "i22 · safe launch",
          "Held rising 2 launches and is only −3 if you misjudge the window. ub+3 does more from −20.",
        ],
        [
          "f,F+3",
          "i14 · long reach",
          "Long mid into back turn for whiffs beyond Cloud Kick. Not a launch.",
        ],
      ],
    };
  }
  if (id === "nina") {
    const plans = readings(id);
    // Mirror reads from the TekkenDocs Season 3 guide (v3.01) defensive tips.
    plans.Nina.unshift(
      {
        cue: "Snakeshot into a cancel",
        move: "SS.1",
        action: "Backdash",
        reply: "whiff",
        timing:
          "It is −10 raw but she cancels into crouch dash or Sway to stay plus. Do not mash on it. Backdash so she cannot loop it.",
        other: "d,df,f+1",
        change:
          "If she goes into qcf+1 she is +1 on block. Guard it and take your turn after. On hit SS.1 is +27, so do not try anything.",
      },
      {
        cue: "Jab string into a mid",
        move: "df+1,2",
        action: "Duck",
        reply: "d+1",
        timing:
          "Crouch jab beats every option after df+1,2 except the mid extension, which is −14. Take the low jab when you see the string stop.",
        other: "df+1,2,1+2",
        alternative: "ws4",
        change:
          "If she finishes with the mid extension, block it and launch. Watch for FC.d,DF+4 whenever she is crouching.",
      },
      {
        cue: "Delayed homing string",
        move: "b+2,2,2",
        action: "Duck",
        reply: "ws4",
        timing:
          "Block the first two hits. Fuzzy duck the last high and punish with a rising mid if she goes for it.",
        other: "b+2,2",
        change:
          "She can cancel the last hit into sidestep. If you duck and nothing comes, return to guard.",
      },
    );
    return {
      id,
      slug: id,
      player: "Nina",
      punish: (m) => answer(id, m),
      plans,
      launch: {
        "df+2": "uppercut",
        "b+1+4": "ivory",
        "db+3+4": "geyser",
        ws2: "palm",
        parry: "parry",
      },
      followUp: {
        "d,df,f+2": ["shutUp", "In Heat"],
        "db+1+2": ["palmBomb", "In Heat"],
        "f+3+4,1": ["impact", "In Heat"],
        "f,f,F+1+2": ["spiral", "In Heat"],
        "f+4,2": ["aconite", "In Heat"],
        "d,df,f+1": ["hellbringer", "CH launch"],
        "f+3": ["siren", "CH launch"],
        "db+2": ["backhand", "CH launch"],
        "SS.1+2": ["sidestep", "CH launch"],
        "SS.4,2": ["tranq", "CH launch"],
        "1,2,4": ["bermuda", "CH launch"],
        "d,df,f+3": ["sideslip", "CH slide"],
        "d,DF+4": ["wipe", "CH low"],
      },
      whiff: ["df+2", "b+1+4"],
      source: "https://wavu.wiki/t/Nina_punishers",
      extra: [
        [
          "b+1+4",
          "i15 · long reach",
          "Reverse Ivory Cutter launches crouching and reaches farther than df+2. −15 if blocked, so use it only when it is guaranteed.",
        ],
        [
          "b+3+4,1+2",
          "i14 · most damage",
          "Twitch confirmable. Amplified in Heat and splats from very far. TekkenDocs: take it in Heat or near a wall.",
        ],
        [
          "db+3+4",
          "i18 · long range",
          "Geyser Cannon. Long mid that leads to big combos. Use it for hellsweeps and slow launchers.",
        ],
        [
          "ws3+4",
          "i18 · crouching",
          "Her most damaging and longest-range crouch punish. Launch punishable on block.",
        ],
        [
          "SS.2",
          "i13~14 · whiff",
          "Fastest launcher, from sidestep. Evasive, so it also punishes linear moves. −14 on block.",
        ],
      ],
    };
  }
  if (id === "victor") {
    const plans = readings(id);
    // Mirror reads from the TekkenDocs Season 3 guide and anti-strat.
    plans.Victor.unshift(
      {
        cue: "Amour Shaft into Iai",
        move: "d,df,f+2",
        action: "Interrupt",
        reply: "1+3",
        timing:
          "It always enters Iai at −3 on block. He cannot guard in Iai, so throw at once. Only IAI.d and IAI.f escape.",
        other: "IAI.3",
        change:
          "Do not duck and wait. IAI.3 power crushes a late button. Throw or jab straight away.",
      },
      {
        cue: "2,1 into Perfumer",
        move: "2,1",
        action: "Interrupt",
        reply: "df+1",
        timing:
          "Holding f after a blocked 2,1 leaves him −4 in Perfumer. Check with df+1 before PRF.2,2 starts.",
        other: "PRF.1",
        alternative: "ws4",
        change:
          "If he stays back and throws the low, block it at −12 and take ws4.",
      },
    );
    return {
      id,
      slug: id,
      player: "Victor",
      punish: (m) => answer(id, m),
      plans,
      launch: {
        "df+2": "arcadia",
        ws1: "oval",
        "f,F+2": "carnwennan",
        "uf+4": "hop",
        parry: "parry",
      },
      followUp: {
        "f+4,1": ["cameo", "In Heat"],
        "f+1+2": ["durandal", "In Heat"],
        "b+1+2": ["failnaught", "In Heat"],
        "1+2": ["eden", "CH launch"],
        "db+4": ["sweep", "CH launch"],
      },
      whiff: ["df+2", "b+3,1"],
      source: "https://wavu.wiki/t/Victor_punishers",
      extra: [
        [
          "b+3,1",
          "i17 · pushback",
          "Caval. 40 damage and two mids. TekkenDocs uses it for punishable moves with big pushback, where df+2 falls short.",
        ],
        [
          "2,1",
          "i12 · Perfumer",
          "Two highs, +5 on hit. Hold f for Perfumer at +7. 2,2,2 does more damage and goes to Iai.",
        ],
        [
          "df+4,2",
          "i13 · Iai",
          "Mid then high for 31. Wall crush on hit and into Iai at +4.",
        ],
        [
          "ws1+2",
          "i13 · rising",
          "Two mids, +8. Hold f for Perfumer only after confirming the hit. uf+1,1 does more.",
        ],
        [
          "uf+4",
          "i15 · Tornado",
          "Hopkick launch. TekkenDocs: 8 more than ws1 but it spins them at once, so the combo is worse. −19 if blocked.",
        ],
        [
          "df+3+4",
          "i14 · balcony",
          "Shoulder. TekkenDocs: less damage than f+4,1. Take it when you want the balcony break.",
        ],
      ],
    };
  }
  if (id === "steve")
    return {
      id,
      slug: id,
      player: "Steve",
      punish: (m) => answer(id, m),
      plans: readings(id),
      launch: {
        "u+2": "upper",
        "FC.df+2": "fc",
        "uf+2": "hammer",
        parry: "parry",
      },
      followUp: {
        "1+2": ["fang", "In Heat"],
        "b+2": ["bomb", "Follow-up"],
        "d,df,f+1": ["rocket", "In Heat"],
      },
      whiff: ["1+2", "u+2"],
      source: "https://wavu.wiki/t/Steve_punishers",
      extra: [
        [
          "2,1",
          "i12 · stance",
          "Hold forward for Peekaboo at +13 guard advantage or back for Flicker at +14. They can still block.",
        ],
        [
          "df+1",
          "i13 · mid",
          "Against a low recovery use the mid. Both Quick Draw punches are high.",
        ],
        [
          "d,df,f+1",
          "Heat · buffered motion",
          "Prepare the quarter circle during recovery and hold forward on hit. Use the standing uppercut when you have a full −17 window.",
        ],
        [
          "b+2",
          "i17 · mid stun",
          "Take Sonic Fang immediately after the body punch. Use the uppercut to carry instead.",
        ],
        [
          "WS.1",
          "Slide float",
          "One rising punch keeps them airborne. The second punch ends the pickup.",
        ],
      ],
    };
  if (id === "dragunov")
    return {
      id,
      slug: id,
      player: "Dragunov",
      punish: (m) => answer(id, m),
      plans: readings(id),
      launch: {
        "df+2": "scimitar",
        ws2: "ballistic",
        "uf,n,4": "hop",
        "SNK.2": "elbow",
        "SNK.1": "cocked",
        parry: "parry",
      },
      followUp: {
        "b+4,3": ["slash", "In Heat"],
        "ws1+2": ["frost", "In Heat"],
        "uf+1": ["eye", "Crouch throw"],
        "f+3,1+2": ["blizzard", "In Heat"],
      },
      whiff: ["df+2", "SNK.1"],
      source: "https://wavu.wiki/t/Dragunov_punishers",
      extra: [
        [
          "df+4",
          "i12 · crouching target",
          "Mid when the high pair would pass over a crouching recovery.",
        ],
        [
          "ws1,3",
          "i12 · near wall",
          "Two rising mids for the splat. Use the tackle if you want Heat or need reach.",
        ],
        [
          "f+4,3",
          "i14 · damage",
          "Use for damage and wall splat. If Tornado is free, take the running knee.",
        ],
        [
          "uf+1",
          "i14 · high",
          "Take the crouch throw on a close upright hit. Avoid this against a crouching recovery.",
        ],
        [
          "f+3,1+2",
          "i20 · reach",
          "Use the advancing mids on a long recovery. In Heat, hold forward and convert.",
        ],
        [
          "uf,n,4",
          "Big stagger",
          "Release up-forward to neutral before 4. At a normal launch window stick with the two uppercuts.",
        ],
      ],
    };
  if (id === "fahkumram")
    return {
      id,
      slug: id,
      player: "Fahkumram",
      punish: (m) => answer(id, m),
      plans: readings(id),
      launch: {
        "df+2,3": "switch",
        "b,f+4": "lash",
        "uf+4": "teep",
        ws3: "knee",
        parry: "parry",
      },
      followUp: {
        "b+1": ["elbow", "Garuda chase"],
        "ws2,4": ["demon", "Garuda chase"],
        "uf+3": ["kneeHeat", "In Heat"],
        "ws1,2": ["riseHeat", "In Heat"],
      },
      whiff: ["df+2,3", "b,f+4"],
      source: "https://wavu.wiki/t/Fahkumram_punishers",
      extra: [
        [
          "2,1",
          "i12 · wall",
          "Choose the splat over 3,1 when they are upright and close enough for both elbows.",
        ],
        [
          "uf+3",
          "i14 · Heat",
          "Take the engager if you want the run-in. The elbow route builds Garuda instead.",
        ],
        [
          "b+2,1",
          "i14 · damage",
          "Use the string for immediate damage when the dash uppercut chase is awkward.",
        ],
        [
          "df+1,2",
          "i15 · low recovery",
          "Both hits are mid. Use this to build Garuda if a full carry would take you past a breakable floor.",
        ],
        [
          "ws4",
          "Slide pickup",
          "Float a blocked slide with the rising kick, then b+1. Check the angle before adding the kick string.",
        ],
      ],
    };
  if (id === "kazuya")
    return {
      id,
      slug: id,
      player: "Kazuya",
      punish: (m) => answer(id, m),
      plans: readings(id),
      launch: {
        "f,n,d,df:2": "electric",
        "f,n,df:2": "perfect",
        "f,n,d,df+2": "wind",
        ws2: "fist",
        "ws1,2": "twin",
        parry: "parry",
      },
      followUp: {
        "df+1,4": ["highkick", "Knockdown"],
        "db+1,2": ["smash", "In Heat"],
        "df+1,2": ["hook", "In Heat"],
        "ws1,2": ["heatTwin", "In Heat"],
      },
      whiff: ["f,n,d,df:2", "db+1,2"],
      source: "https://wavu.wiki/t/Kazuya_punishers",
      extra: [
        [
          "f,n,df:2",
          "i13 · perfect only",
          "First free frame forward, next frame neutral, then df and 2 together. Skip down. The high misses crouchers. Never buffer forward during blockstun.",
        ],
        [
          "df+1,4",
          "i15 · no electric",
          "Mid into high. Chase the knockdown with a dash stomp. Use db+1,2 for a simpler Heat entry.",
        ],
        [
          "df+1,2",
          "i15 · Heat Dash",
          "Hold forward on the second hit in Heat to launch. Release df for the high punch.",
        ],
        [
          "df+2",
          "i14 · counter hit",
          "Tracks steps and launches on a counter hit. A block punish scores a normal hit, so take db+1,2 or time the electric.",
        ],
        [
          "ws4",
          "Slide pickup",
          "Catch a floating slide with just the first kick. Use b+2,2 to keep the juggle going.",
        ],
      ],
    };
  const feng = id === "feng";
  return {
    id,
    slug: id,
    player: feng ? "Feng" : "Lars",
    punish: (m) => answer(id, m),
    plans: readings(id),
    launch: feng
      ? {
          "uf+4": "hop",
          "df+3": "lift",
          "f+3,4": "climb",
          ws3: "rising",
          "FC.df+2": "monkey",
          "f+4~B": "turn",
          parry: "parry",
        }
      : { "f,n,b+2,1": "blue", "f+1+2": "ark", ws1: "rising", parry: "parry" },
    whiff: feng ? ["uf+4", "f+3,4"] : ["f+1+2", "b+3,4"],
    source: feng
      ? "https://tekkendocs.com/t8/feng/guide"
      : "https://wavu.wiki/t/Lars_punishers",
    extra: feng
      ? [
          [
            "1,2,2",
            "i10 · damage",
            "Hold back on the third punch for back turn at +5. Use 1,3 to stay facing forward and close.",
          ],
          [
            "ws1,2",
            "i13 · low recovery",
            "Both hits are mid. You give up the Heat entry when the high would miss.",
          ],
          [
            "df+4,3",
            "i15 · short hopkick",
            "Longer reach into a high wall splat. Check their recovery height.",
          ],
          [
            "f+4~B",
            "i18 · tall recovery",
            "High launcher. For a back-turn pickup, hold back before the kick finishes.",
          ],
          [
            "f+3,4",
            "i21 · long miss",
            "Both kicks must reach. A blocked second kick gives up a launch.",
          ],
        ]
      : [
          [
            "f+2,1",
            "i12 · stay close",
            "High pair into Silent Entry at +6. Hold back to return to neutral at +5.",
          ],
          [
            "df+1",
            "i13 · check",
            "Mid for a crouching recovery if the shoulder would be too risky. Stop after one on a late read.",
          ],
          [
            "b+3,4",
            "i17 · distant miss",
            "The advancing knee reaches farther than Ark Blast. Confirm a standing recovery for the high.",
          ],
          [
            "ws2",
            "i13 · stance pressure",
            "Hold forward for Silent Entry at +6 on hit. A blocked transition is −5.",
          ],
          [
            "FC.df+2",
            "i15 · slide pickup",
            "Use Power Spike when a blocked slide leaves them airborne. A regular standing target needs a counter hit for this launch.",
          ],
        ],
  };
}
