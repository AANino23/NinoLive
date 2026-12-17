// Each starter selects a complete, sourced sequence. Only offer interchangeable
// enders on a matching pickup. The counts are contacts, not combo scaling.
export const sources = {
  wavu: "https://wavu.wiki/t/Bryan_combos",
  docs: "https://tekkendocs.com/bryan/meta",
  frames: "https://tekkendocs.com/bryan",
  taunt: "https://mishimaryu.com/en/guide/tju/",
  oki: "https://note.com/yasujinrai/n/nc70de70749e7?hl=en",
};
export const footage = { TheFURY: "lpVJ6Plxi_A", "Law Fury": "MvQPFWdD3BQ" };
export type Video = [keyof typeof footage, number];
export type Step = {
  input: string;
  cue?: string;
  event?: "T!" | "W!" | "Heat Burst" | "Heat Dash";
  eyes?: boolean;
  hits?: number;
};

export function move(
  input: string,
  cue?: string,
  event?: Step["event"],
  eyes = false,
  hits?: number,
): Step {
  return { input, cue, event, eyes, hits };
}
export function countHits(step: Step) {
  return (
    step.hits ??
    step.input.split(",").filter((part) => /[1-4]/.test(part)).length
  );
}

export type Route = {
  label: string;
  why: string;
  steps: Step[];
  source?: "docs" | "wavu";
  video?: Video;
  damage?: string;
  // The player can get a wall finish only if the carry actually splats.
  wall?: "stock" | "empty" | "heat";
};
export const groups = ["Launch", "Counter hit", "Heat", "Wall"] as const;
export type Starter = {
  id: string;
  group: (typeof groups)[number];
  input: string;
  name: string;
  read: string;
  routes: Route[];
  first?: Step;
};

const jet = "f,n,b+2";
const spin = move("b+2,1~F,2,4", "Slither Step", "T!", true);
const finish = move("b+3~F,2,1", "Dash");
const floor = move("b+3~F,2,2", "Dash");
const burst = move("2+3", "Activate here", "Heat Burst");
const dash = move("b+2,1~F,1+2~F", "Hold forward", "Heat Dash");
const gain = move("uf+3+4", "Flip", "T!", true);
export const gatling = move("uf+2,2,2,2,2,3", "5 punches → kick");
export const oki = [move("b+3~F,3", "Slither Step"), move("4", "Delay")];
const stockEnd = move("b+2,1~F,2,4", "Dash", undefined, true);
const b4Start = [move(jet, "Buffer", "W!"), move("f,F+4", "Resplat")];
const fallback: Route = {
  label: "Steady pickup",
  steps: [move("db+2"), move("2"), spin, finish],
  why: "Use this if the first dash is costing you launches. Keep the standing 2 tight, then take the same three-hit carry.",
  source: "wavu",
  wall: "stock",
};
const longJet: Route = {
  label: "Heat Dash to wall",
  video: ["Law Fury", 149],
  why: "Start in Heat. After the flip, dash and step right before the second slither. Heat Dash clears Snake Eyes. Recover it with the 2,4 splat, then dash in for the low pickup.",
  steps: [
    move("qcf+3,4", "Dash"),
    spin,
    { ...dash, cue: "Dash → SSR" },
    move("qcf+2,4", "Dash", "W!", true),
    move("df+2,1", "Dash"),
    gatling,
  ],
};
function uppercut(standing: boolean): Route[] {
  const pickup = move("qcf+3,4", standing ? "Dash" : "From recovery");
  return [
    {
      label: "Carry",
      damage: "75",
      source: "wavu",
      wall: "stock",
      steps: [pickup, spin, finish],
      why: "Take the 2,1 ender when the wall is within reach. At hit 7 the longer four-hit carry can drop. Keep the three-hit finish and check the height of the splat.",
    },
    {
      label: "Damage / floor",
      damage: "76",
      source: "wavu",
      steps: [move("qcf+3,4", "Dash"), spin, floor],
      why: "No clean wall in range? Change only the last button to 2 for the slam. On an intact floor, watch for the back roll before committing to Soccer Kick.",
    },
    fallback,
    standing
      ? longJet
      : {
          label: "Burst to kill",
          video: ["TheFURY", 329],
          why: "Commit both resources only for the round. Burst after the single Slither kick, then hold forward on the two-fist ender and finish with running 3.",
          steps: [
            move("b+2,4"),
            move("uf+3"),
            move("4,1~B", "Sway"),
            move("1", "From Sway", "T!"),
            move("b+2~F,4"),
            { ...burst, cue: "Dash → activate" },
            dash,
            move("f,f,F+3", "Running"),
          ],
        },
  ];
}
function carry(cue?: string): Route {
  return {
    label: cue ? "Step right" : "Carry",
    source: "docs",
    wall: "stock",
    why: cue
      ? "Step right as they crumple to line up the scoop. If the step is late, take the direct b+2,4 route instead."
      : "Scoop low, jab once, then hold forward on the second punch. The flip stocks Snake Eyes for the wall. Skip the last string if they already splat.",
    steps: [move("db+2", cue), move("1"), spin, finish],
  };
}
const orbitalBurst: Route = {
  label: "Burst carry",
  wall: "heat",
  video: ["TheFURY", 307],
  why: "Use the Sway flip for extra distance. Dash into b+2,4 first, dash again and Burst before the final slither. Save Heat if the first pair already reaches the wall.",
  steps: [
    move("qcf+3,4"),
    move("4,1~B", "Sway"),
    move("1", "From Sway", "T!"),
    move("b+2,4", "Dash"),
    { ...burst, cue: "Dash → activate" },
    finish,
  ],
};
function sideKick(damage?: string): Route {
  return {
    label: "Damage / floor",
    damage,
    source: damage ? "wavu" : "docs",
    why: "Catch with the mid-high pair and one jab. The flip banks Snake Eyes. Finish with the slam in open space or over a breakable floor.",
    steps: [move("1+2,1"), move("1"), spin, floor],
  };
}
const torn: Route = {
  label: "Early Tornado",
  source: "wavu",
  wall: "stock",
  why: "The starter has already spent the flip. Take 4,1 into a single jab and finish with 2,4 to stock Snake Eyes. No second Tornado here.",
  steps: [
    move("4,1"),
    move("1"),
    move("b+2,1~F,2,4", "Slither Step", undefined, true),
  ],
};
const mini: Route = {
  label: "Ground hit",
  source: "docs",
  steps: [move("qcb+4", "Soccer Kick")],
  why: "Take the grounded kick immediately on this knockdown. After it connects, follow their recovery before chasing with another slow attack.",
};
const b1: Route[] = [
  {
    label: "Damage / floor",
    damage: "81",
    source: "wavu",
    steps: [
      move("b+2~F,4"),
      move("b+2,4"),
      move("d+3+4,2", "Dash", "T!"),
      floor,
    ],
    why: "Go straight to Slither 4 on the crumple. The second b+2 goes directly into 4. Spend the flip late for the open-ground slam.",
  },
  carry(),
  {
    label: "Burst carry",
    video: ["TheFURY", 297],
    wall: "heat",
    steps: [
      move("b+2~F,4"),
      move("b+2,4"),
      { ...gain, cue: "Dash" },
      move("b+3~F,3", "SSL"),
      burst,
      finish,
    ],
    why: "For a distant wall, change the flip to the Bullet Knee. Step left, land Slither 3, then Burst instead of finishing the kick string. Dash back in for the carry.",
  },
];

const heatLaunch: Route = {
  label: "Regain Snake Eyes",
  video: ["Law Fury", 0],
  wall: "stock",
  steps: [
    move("qcf+3,4", "SSR"),
    move("1", "Dash"),
    move("b+3~F,2,4", "Slither Step", "T!", true),
    finish,
  ],
  why: "Hold forward on the engager while Heat is active. Step right before the kicks. The dash jab sets the height for b+3 and the flip restores Snake Eyes.",
};
const tauntPickup: Route = {
  label: "Taunt pickup",
  video: ["Law Fury", 93],
  wall: "stock",
  steps: [
    move("1+3+4", "Taunt", undefined, false, 0),
    gain,
    move("df+2,1", "Low pickup"),
    gatling,
  ],
  why: "Wall required. Catch the sliding opponent with the Taunt knee after Heat Dash. Flip to regain Snake Eyes. Use the elbow pickup if the higher punches miss.",
};

const knee: Route[] = [
  {
    label: "No stock",
    source: "wavu",
    damage: "77",
    steps: [...b4Start, gain, move("1+2,1"), gatling],
    why: "Buffer Jet Upper during the knee. The wall stops the pushback. Resplat with the spinning kick, then use the flip to unlock all five punches.",
  },
  {
    label: "Stock ready",
    source: "wavu",
    damage: "81",
    steps: [
      ...b4Start,
      move(jet, "Flip", "T!"),
      move(jet, "Re-lift"),
      move("1+2,1"),
      gatling,
    ],
    why: "With Snake Eyes already lit, replace Bullet Knee with two Jet Uppers. The first flips, the second raises the body for the punches.",
  },
  {
    label: "Burst at wall",
    video: ["Law Fury", 55],
    steps: [
      ...b4Start,
      move(jet, "Flip", "T!"),
      move("f,F+2"),
      burst,
      move("b+2,1~F"),
      move("u", "Cancel", undefined, false, 0),
      gatling,
    ],
    why: "Keep Heat unused until the forward dash punch lands. Burst there, enter Slither, tap up to cancel and start the extended punches while Heat is running.",
  },
  {
    label: "Tech trap",
    source: "wavu",
    damage: "64",
    steps: [...b4Start, gain, ...oki],
    why: "Leave Snake Eyes stocked and delay the last 4. Give up the punch damage when a tech roll read can earn another wall knee.",
  },
];

export const starters: Starter[] = [
  {
    id: "jet",
    group: "Launch",
    name: "Jet Upper",
    input: jet,
    read: "i14 standing punish · high",
    routes: uppercut(true),
  },
  {
    id: "ws1",
    group: "Launch",
    name: "Rising upper",
    input: "ws1",
    read: "i15 from crouch · mid",
    routes: uppercut(false),
  },
  {
    id: "long",
    group: "Launch",
    name: "Long whiff",
    input: "f+4,1",
    read: "i18 · confirm a big miss",
    routes: [sideKick("72"), carry()],
  },
  {
    id: "orbital",
    group: "Launch",
    name: "Orbital",
    input: "uf+4",
    read: "Jump over a low · forward version",
    routes: [carry(), orbitalBurst],
  },
  {
    id: "neutral",
    group: "Launch",
    name: "Neutral orbital",
    input: "u+4",
    read: "Stay in place · shorter reach",
    routes: [carry()],
  },
  {
    id: "soccer",
    group: "Launch",
    name: "Soccer Kick",
    input: "qcb+4",
    read: "Launch a standing opponent",
    routes: [sideKick()],
  },
  {
    id: "sweep",
    group: "Launch",
    name: "Snake Edge",
    input: "df+3",
    read: "Sweep hit · immediate flip",
    first: move("df+3", "Sweep", "T!"),
    routes: [torn],
  },
  {
    id: "parry",
    group: "Launch",
    name: "Low parry",
    input: "DF",
    read: "Low parry · flip spent",
    first: move("DF", "Parry", "T!", false, 0),
    routes: [
      {
        label: "Carry",
        source: "wavu",
        damage: "39",
        wall: "empty",
        steps: [move("b+2,4"), move("2", "Dash"), finish],
        why: "Take the short pickup after the parry. This route adds no Snake Eyes. Use the short wall finish unless you came in with stock.",
      },
    ],
  },
  {
    id: "sway",
    group: "Launch",
    name: "Sway punish",
    input: "qcb+2,4",
    read: "Confirm both hits",
    routes: [mini],
  },
  {
    id: "spin",
    group: "Launch",
    name: "Mach Kick",
    input: "f,F+4",
    read: "Open-ground knockdown",
    routes: [mini],
  },
  {
    id: "b1",
    group: "Counter hit",
    name: "Elbow",
    input: "b+1",
    read: "Catch a challenge during pressure",
    routes: b1,
  },
  {
    id: "keep",
    group: "Counter hit",
    name: "Keepout",
    input: "3+4",
    read: "Intercept the forward dash",
    routes: [
      sideKick("76"),
      {
        label: "Carry",
        source: "docs",
        wall: "stock",
        steps: [move("uf+3"), move("1"), spin, finish],
        why: "Start with Rolling Driver. Jab once to steady the axis before entering Slither.",
      },
    ],
  },
  {
    id: "knee",
    group: "Counter hit",
    name: "Close knee",
    input: "f+3",
    read: "Catch a jab or delayed retaliation",
    routes: [
      {
        label: "Direct pickup",
        source: "docs",
        wall: "stock",
        steps: [move("b+2,4"), move("d+3+4,2", "Dash", "T!"), stockEnd],
        why: "Skip the sidestep for this route. Close the gap before the flip and again before b+2,1 to bank Snake Eyes.",
      },
      carry("SSR"),
    ],
  },
  {
    id: "jab",
    group: "Counter hit",
    name: "Sway high",
    input: "qcb+1",
    read: "Counter hit only · immediate flip",
    first: move("qcb+1", "CH", "T!"),
    routes: [torn],
  },
  {
    id: "hatchet",
    group: "Counter hit",
    name: "Hatchet",
    input: "qcb+3",
    read: "Knockdown only on CH",
    routes: [mini],
  },
  {
    id: "b24",
    group: "Counter hit",
    name: "Wolf Call",
    input: "b+2,4",
    read: "CH on the opening punch",
    routes: [
      {
        label: "Carry",
        video: ["TheFURY", 474],
        wall: "empty",
        steps: [
          move("uf+3"),
          move("4,1~B", "Sway"),
          move("1", "From Sway", "T!"),
          finish,
        ],
        why: "Six hits into Tornado leave room for the dash carry. This line does not build Snake Eyes. Check the stock before choosing the wall pickup.",
      },
    ],
  },
  {
    id: "ws34",
    group: "Counter hit",
    name: "Rising knee",
    input: "ws3,4",
    read: "Catch them pressing into the knee",
    routes: [
      {
        label: "Wall hazard",
        video: ["TheFURY", 498],
        steps: [
          move("2"),
          move("b+3~F", "Enter Slither"),
          move("uf+3+4", "Delay", "T!", true),
          move("b+2,1~F,2,1", "Dash", "W!"),
          move("df+2,1", "Dash"),
          move("db+1+2", "Hazard"),
        ],
        why: "Delay the flip out of Slither. This shorter juggle leaves room for a four-hit carry. Use the last two fists when you want the stage interaction.",
      },
    ],
  },
  {
    id: "d23",
    group: "Counter hit",
    name: "Kick extension",
    input: "d+2,3",
    read: "CH on the final 3 only",
    first: move("d+2,3", "CH on 3", undefined, false, 1),
    routes: [carry()],
  },
  {
    id: "hd",
    group: "Heat",
    name: "Slither dash",
    input: "qcf+1+2~F",
    read: "Heat active · hold forward",
    first: move("qcf+1+2~F", "In Heat", "Heat Dash"),
    routes: [heatLaunch],
  },
  {
    id: "mach",
    group: "Heat",
    name: "Mach Punch",
    input: "f,F+2~F",
    read: "Heat active · hold forward",
    first: move("f,F+2~F", "In Heat", "Heat Dash"),
    routes: [heatLaunch],
  },
  {
    id: "ss",
    group: "Heat",
    name: "Sidestep",
    input: "SS.2,1~F",
    read: "Heat active · sidestep string",
    first: move("SS.2,1~F", "In Heat", "Heat Dash"),
    routes: [
      {
        label: "Short carry",
        video: ["Law Fury", 122],
        wall: "stock",
        steps: [move("b+2,4"), move("d+3+4,2", "Dash", "T!"), stockEnd],
        why: "Keep the pickup direct. The final 2,4 returns the stock spent on Heat Dash.",
      },
    ],
  },
  {
    id: "push",
    group: "Heat",
    name: "Wall push",
    input: "db+1+2~F",
    read: "In Heat · opponent at wall",
    first: move("db+1+2~F", "At wall", "Heat Dash"),
    routes: [tauntPickup],
  },
  {
    id: "string",
    group: "Heat",
    name: "Jab string",
    input: "1,2,4~F",
    read: "In Heat · opponent at wall",
    first: move("1,2,4~F", "At wall", "Heat Dash"),
    routes: [tauntPickup],
  },
  {
    id: "wall",
    group: "Wall",
    name: "Wall knee",
    input: "b+4",
    read: "Close wall · raw or after Taunt",
    routes: knee,
  },
  {
    id: "fc",
    group: "Wall",
    name: "Snake Rampage",
    input: "FC.df+2,1",
    read: "i13 from crouch · clean splat",
    first: move("FC.df+2,1", "Punish", "W!"),
    routes: [
      {
        label: "No stock",
        video: ["TheFURY", 526],
        steps: [
          move("d+2", "Backdash", "W!"),
          gain,
          move("b+2,1~F"),
          move("u", "Cancel", undefined, false, 0),
          gatling,
        ],
        why: "Make space with a backdash before the elbow resplat. The one-hit flip stocks the long finish. Tap up to cancel Slither before the punches.",
      },
      {
        label: "Stock ready",
        video: ["TheFURY", 519],
        steps: [
          move(jet, "Flip", "T!"),
          move(jet, "Re-lift"),
          move("1+2,1"),
          gatling,
        ],
        why: "If Snake Eyes is available, take the double Jet Upper straight off the splat.",
      },
    ],
  },
  {
    id: "splathigh",
    group: "Wall",
    name: "Sway splat",
    input: "qcb+1",
    read: "Normal hit against wall",
    first: move("qcb+1", "High", "W!"),
    routes: [
      {
        label: "No stock",
        source: "docs",
        steps: [gain, move("1+2,1"), gatling],
        why: "Turn the high splat into Snake Eyes with the flip, then land the long string.",
      },
      {
        label: "Stock ready",
        source: "docs",
        steps: [
          move(jet, "Flip", "T!"),
          move(jet, "Re-lift"),
          move("1+2,1"),
          gatling,
        ],
        why: "Use the second uppercut for extra damage when the stock is already available.",
      },
    ],
  },
];

// Link starters by actual follow-up inputs. Keep differences such as SSR,
// the first pickup dash and the resource requirement visible in the UI.
export function siblings(starter: Starter, route: Route) {
  const key = (r: Route) => r.steps.map((s) => s.input).join(" / ");
  return starters.flatMap((other) => {
    if (other.id === starter.id) return [];
    const index = other.routes.findIndex(
      (option) => key(option) === key(route),
    );
    return index === -1 ? [] : [{ other, index }];
  });
}

export const wallOptions = [
  {
    label: "T! available",
    steps: [gain, move("1+2,1"), gatling],
    why: "On a clean, square splat, use the one-hit flip for Snake Eyes. Land both hits before starting the five punches.",
    source: "wavu",
  },
  {
    label: "Snake Eyes / Heat",
    steps: [move("1+2,1", "Close in"), gatling],
    why: "Tornado spent. With stock or active Heat, press 2 five times, then 3. If the body is too low to catch with both hits, switch to a shorter finish.",
    source: "wavu",
  },
  {
    label: "No stock",
    steps: [move("b+2,1~F", "Dash"), move("1+2", "From Slither")],
    why: "Use on a normal splat with no flip or stock. Enter Slither and take the two-fist finish. This also works when you want to hold stock.",
    video: ["TheFURY", 509],
  },
  {
    label: "Oki",
    steps: [{ ...oki[0], cue: "Dash" }, oki[1]],
    why: "Dash in, let the body slide during the first kick, then delay 4. Watch for the side roll before committing to the next Taunt.",
    video: ["TheFURY", 506],
  },
  {
    label: "Low splat",
    steps: [move("df+2,1", "Dash"), gatling],
    why: "With stock, catch a lower slide using the elbow as in the Heat Dash carry. If only one hit will fit, skip the pickup and take a grounded hit instead.",
    video: ["Law Fury", 149],
  },
  {
    label: "Hazard",
    steps: [move("df+2,1", "Dash"), move("db+1+2", "Trigger")],
    why: "When a wall interaction is worth more than the usual ender, trigger it with the two-fist hit after the elbow string. Reassess the new axis.",
    video: ["TheFURY", 502],
  },
] satisfies Route[];
