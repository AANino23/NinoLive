// A route records the moment to switch branches, not just the final input.
// Counts on the shared carry are individual contacts (including both hits of uf+3).
export type Step = {
  input: string;
  cue: string;
  event?:
    | "T!"
    | "W!"
    | "Heat Burst"
    | "Heat Dash"
    | "Heat only"
    | "Floor break"
    | "Rage Art";
  count?: number;
};
export const s = (
  input: string,
  cue: string,
  event?: Step["event"],
  count?: number,
): Step => ({ input, cue, event, count });
export const sources = {
  field: "https://note.com/alriw/n/ndf09d578b0bb?hl=en",
  wiki: "https://wavu.wiki/t/Roger_Jr._combos",
  lab: "https://newkyu.blog.jp/archives/1086823752.html",
  heat: "https://newkyu.blog.jp/archives/1086827504.html",
  rocket: "https://newkyu.blog.jp/archives/1086826339.html",
  astro: "https://newkyu.blog.jp/archives/1086826742.html",
  punish: "https://newkyu.blog.jp/archives/1086829080.html",
  frames: "https://okizeme.gg/database/roger-jr",
};
export type Route = {
  label: string;
  steps: Step[];
  why: string;
  damage?: number;
  ref: keyof typeof sources | number;
  video?: string;
  wall?: number;
  carry?: boolean;
  numbered?: boolean;
};
export const groups = ["Launch", "Counter hit", "Heat", "Special"] as const;
export type Starter = {
  id: string;
  name: string;
  group: (typeof groups)[number];
  opener: Step;
  read: string;
  routes: Route[];
};
const route = (
  label: string,
  steps: Step[],
  why: string,
  info: Partial<Omit<Route, "label" | "steps" | "why">> = {},
): Route => ({ label, steps, why, ref: "field", ...info });
const link = s("df+2", "Enter ROC");
const spin = s("ROC.1+2,1+2", "Rocket", "T!", 3);
const punches = s("ROC.1+2,1+2", "Rocket finish", undefined, 3);
const kick = s("uf+3", "Dash in", undefined, 2);
const tail = s("df+4,3", "Tail kicks", undefined, 2);
const one = s("df+4", "Single kick");
const upper = s("f,n,d,df+1", "Nature Step");
const burst = s("2+3", "Dash → burst", "Heat Burst");
const finish = s("f,F+2", "Deep dash");
const heatDash = s("f,F+2~F", "Hold forward", "Heat Dash");
const single = s("f+2", "Quick finish");
const last = s("b+2,1,1+2", "Delay last input");
const wallJab = s("2", "Wall jab");
const reset = [kick, one, link, punches];
const follow = [tail, link, spin];
const full = [s("4", "Pickup"), ...follow];
const hops = "gVNw0moo8oI";
function standard(
  damage: number,
  ref: Route["ref"],
  pickup = full,
  video?: string,
): Route[] {
  return [
    route(
      "Open floor",
      [...pickup, kick, finish],
      "Dash as the Rocket punches finish. Get close enough for both hits of the spinning kick, then stretch the final dash into the punch.",
      { damage, ref, video, numbered: true, carry: true, wall: 0 },
    ),
    route(
      "Wall carry",
      [...pickup, kick, s("ub+3", "Dash to wall", "W!")],
      "Check the wall as the second kick connects. Dash into the short back-turn kick only if the spin left a gap. If it already splatted, skip that kick.",
      { numbered: true, carry: true, wall: 0 },
    ),
    route(
      "Burst → Dash",
      [
        ...pickup,
        kick,
        burst,
        s("uf+3", "Spin again", undefined, 2),
        heatDash,
        upper,
      ],
      "Use Burst after both kicks connect. Hit the second spin, hold forward on the advancing punch, then finish with the Nature Step upper. If the dash pins them, change to the delayed wall string.",
      { carry: true, numbered: true, wall: 2 },
    ),
    route(
      "Oki",
      [
        ...pickup,
        s("b+3", "Enter Rocket", undefined, 0),
        s("ROC.1+2", "Stop here", undefined, 3),
      ],
      "Trade distance for a close wake-up read. Use the first Rocket flurry only. Watch for the rise before committing to a rising kick.",
      { wall: 6 },
    ),
    route(
      "Rage Art",
      [...pickup, kick, s("R.df+1+2", "In Rage", "Rage Art")],
      "Commit after the spin when the round is in reach. Leave out the dash punch.",
    ),
  ];
}
const robin = standard(75, 2628, full, hops);
robin.splice(
  1,
  0,
  route(
    "Extra point",
    [...full, kick, s("df+1,2", "Dash close", undefined, 2)],
    "Spend the extra dash on a straight axis. If you keep missing the second punch, return to the advancing finish.",
    { damage: 76, numbered: true, carry: true },
  ),
);
const tailRoutes = standard(83, 2630, full, hops);
tailRoutes.splice(
  2,
  0,
  route(
    "Burst → wall",
    [...full, kick, burst, s("uf+3", "Dash again", "W!", 2), wallJab, last],
    "Burst after hit 10. The next two kicks need to splat squarely at hits 12–13. Dash up, jab once and delay the last double punch. If they slide low, omit the jab.",
    { ref: 2662, damage: 105, numbered: true },
  ),
);
const combo = (
  id: string,
  group: Starter["group"],
  name: string,
  opener: Step,
  read: string,
  routes: Route[],
): Starter => ({ id, group, name, opener, read, routes });
const launch = (
  id: string,
  name: string,
  input: string,
  read: string,
  routes: Route[],
) => combo(id, "Launch", name, s(input, "Launch"), read, routes);
const ch = (
  id: string,
  name: string,
  input: string,
  read: string,
  routes: Route[],
  cue = "Counter hit",
) => combo(id, "Counter hit", name, s(input, cue), read, routes);
const heavy = [
  route(
    "Nature Step",
    [upper],
    "Start the motion as the knockdown begins. The full upper is the higher reward at close range.",
    { ref: "rocket" },
  ),
  route(
    "Easy input",
    [s("df+1+4", "Shortcut")],
    "Use the two-button version when the motion would be late.",
  ),
];
const stun = [
  route(
    "Engage Heat",
    [s("b+2,4", "Mid pair")],
    "Take the i14 mid pair on the counter-hit freeze. Hold forward only if Heat is already running.",
    { ref: "wiki" },
  ),
  route(
    "Heat active",
    [s("H.f+2,1,2", "Full string", "Heat only")],
    "Confirm the stun before completing all three highs. Watch for the wall behind them.",
    { ref: "wiki", wall: 3 },
  ),
  route(
    "Keep Heat",
    [single],
    "Take the fast high when you want a standing wall splat without committing a mid string.",
    { ref: "wiki", wall: 3 },
  ),
];
const quick = [
  route(
    "After Tornado",
    reset,
    "Take just one df+4. Go straight into the mid punch and finish the Rocket flurry. The opener already used your flip.",
    { ref: "heat" },
  ),
];
const dashStarter = (id: string, name: string, input: string) =>
  combo(
    id,
    "Heat",
    name,
    s(input, "Engager → F", "Heat Dash"),
    "Already in Heat · hold forward on hit.",
    [
      route(
        "Dash launch",
        [kick, one, link, spin, kick, finish],
        "Start with the spinning kick and use only the first tail kick. After the flip, dash back in and repeat the spin.",
        { wall: 0 },
      ),
    ],
  );
const dashEnd = (id: string, name: string, input: string) =>
  combo(
    id,
    "Heat",
    name,
    s(input, "Engager → F", "Heat Dash"),
    "Already in Heat · short knockdown.",
    [
      route(
        "Short cash-out",
        [upper],
        "Do the Nature Step motion during the chase. This Heat Dash gives a follow-up instead of the full spinning pickup.",
        { ref: "heat" },
      ),
    ],
  );
const floor = [
  route(
    "Open floor",
    [s("uf+3", "On landing", undefined, 2), one, link, spin, kick, single],
    "Watch for the floor to give way. Align on landing and use the single kick before Rocket. If the floor holds, take wake-up pressure instead.",
  ),
];
export const starters: Starter[] = [
  launch("hop", "Hopkick", "uf+4", "i15 standing punish · normal hit", robin),
  launch(
    "tail",
    "Tail Launcher",
    "3+4",
    "i18 · long whiff or a heavy block",
    tailRoutes,
  ),
  launch(
    "ws1",
    "Liftoff Knuckle",
    "ws1",
    "i15 from crouch · automatic Astronauts",
    standard(84, 2634, [s("AST.4", "Astronauts"), ...follow], "wGE4RspLSPs"),
  ),
  launch(
    "bt",
    "Back turn",
    "BT.3+4",
    "Back turned · i14 mid",
    standard(83, 2633),
  ),
  launch(
    "roc",
    "Flying Hammer",
    "ROC.1",
    "Slow Rocket mid · catch a freeze",
    standard(88, 2635),
  ),
  launch("ayers", "Ayers Rock", "f+4,3", "Both kicks connect · lower pickup", [
    route(
      "Consistent",
      [s("2", "Low pickup"), ...follow, kick, single],
      "Use the right jab as they fall. The usual standing kick pickup depends on body size. The jab gives a more consistent line.",
      { damage: 79, wall: 0 },
    ),
    route(
      "Early flip",
      [
        s("2", "Jab"),
        s("df+1+4", "Shortcut", "T!"),
        s("uf+1,3", "Enter ROC"),
        s("ROC.1+2", "First flurry"),
      ],
      "If the angle makes the long carry awkward, spend Tornado earlier and finish with the first Rocket flurry.",
      { ref: 2651, damage: 67 },
    ),
  ]),
  launch(
    "bomb",
    "Knuckle Bomb",
    "u+1+2",
    "Slow neutral jump · skip the opener kick",
    [
      route(
        "Direct pickup",
        [...follow, kick, tail],
        "Start with the two tail kicks. Adding a standing 4 here changes the height of the juggle.",
        { damage: 82, wall: 0 },
      ),
    ],
  ),
  launch("heel", "Rond de Heel", "u+3+4", "Both kicks hit · close the gap", [
    route(
      "Spin pickup",
      [s("uf+3", "Spin"), one, link, spin, kick, single],
      "Use a single df+4 after the first spin. Finish with the fast high after Tornado.",
      { damage: 79 },
    ),
    route(
      "Dash pickup",
      [s("4", "Dash → kick"), ...follow, kick, single],
      "Dash up before the first standing kick. Spend the extra movement only if you have time to get square.",
      { damage: 82 },
    ),
  ]),
  ch(
    "chdf",
    "Bandicoot Bomb",
    "df+2",
    "CH launches · normal hit gives +9 ROC",
    [
      route(
        "Double Rocket",
        [spin, kick, s("df+2", "Dash → ROC"), punches],
        "The counter hit already puts you in Rocket. Use both flurries here. Dash a second time after the kick so the mid reaches. Only the first Rocket sequence flips.",
        { damage: 58, ref: 2636, video: "3aOoZEgmj68" },
      ),
    ],
  ),
  ch(
    "chuf",
    "Whack-a-Mole",
    "uf+2",
    "Counter hit only · +5 on block",
    standard(86, "field", full, hops),
  ),
  ch("chb4", "Snapshot", "b+4", "Low counter hit · watch the launch", [
    route(
      "Damage",
      [
        s("f,n,d,df+1", "Nature Step", "T!"),
        s("uf+3", "Spin"),
        s("uf+1,3", "Enter ROC"),
        punches,
      ],
      "Use the full motion to flip early. Transition to Rocket from the homing punch string.",
      { damage: 87 },
    ),
    route(
      "Back-turn pickup",
      [
        s("f+4", "Turn around"),
        s("BT.2", "Back jab"),
        one,
        link,
        spin,
        kick,
        single,
      ],
      "Link the back-turned jab immediately, then switch to the single kick route.",
      { damage: 74 },
    ),
  ]),
  ch(
    "chdb",
    "Twin Roo Cutter",
    "db+3,3",
    "First low counter hits · finish the string",
    [
      route(
        "Low finish",
        [spin, kick, s("df+1", "Dash → mid"), s("d+3", "Low")],
        "Watch for the counter hit on the low. Normal hit leaves you in Rocket pressure. The quick low reaches after the mid.",
        { damage: 60, ref: "rocket" },
      ),
    ],
    "CH hit 1",
  ),
  ch(
    "chzip",
    "Zip & Tail",
    "uf+1,3",
    "First hit counters a step or a button",
    [
      route(
        "Rocket kick",
        [s("ROC.4", "Single kick"), link, spin, kick, finish],
        "Stop after the first Rocket kick. The mid punch returns you to Rocket for the flip.",
        { ref: "rocket" },
      ),
    ],
    "CH hit 1",
  ),
  ch(
    "chhook",
    "Body Hook",
    "1,2,1",
    "Only the last mid counter hits",
    heavy,
    "CH hit 3",
  ),
  ch("ch4", "High kick", "4", "Counter-hit knockdown", heavy),
  ch("chip", "Flying Hip", "ROC.3+4", "Rocket mid counter hits", heavy),
  ch("ch3", "Hopping Tail", "f+3", "Confirm the +14 counter hit", stun),
  ch(
    "chhead",
    "Headbutt",
    "b+1+2",
    "Counter hit forces crouch · favour the mid pair",
    stun.slice(0, 2),
  ),
  combo(
    "bob",
    "Heat",
    "Galaxy Upper",
    s("BOB.2", "Mid launcher", "T!"),
    "Bobbin Dance · catch the duck",
    quick,
  ),
  combo(
    "rush",
    "Heat",
    "Rush Upper",
    s("H.f+2,1,df+2", "Mid finish", "T!"),
    "Third hit catches a duck · no second flip",
    quick,
  ),
  combo(
    "bobhigh",
    "Heat",
    "Spinning Punch",
    s("BOB.1", "Unblockable", "Heat only"),
    "Unblockable high connects",
    [
      route(
        "Full motion",
        [upper],
        "Chase the knockdown immediately. A crouching opponent can avoid the initial high.",
        { ref: "heat", damage: 46 },
      ),
      route(
        "Shortcut",
        [s("df+1+4", "Shortcut")],
        "Take the short input if your motion is late.",
        { damage: 38 },
      ),
    ],
  ),
  dashStarter("dash", "Dynamic Smash", "f,F+2~F"),
  dashStarter("astdash", "Milky Way", "AST.1~F"),
  dashStarter("rockdash", "Horse Kick", "ROC.4,3~F"),
  dashEnd("space", "Space Walk", "b+2,4~F"),
  dashEnd("arrow", "One-Two Arrow", "1,2,2~F"),
  combo(
    "parry",
    "Special",
    "Low parry",
    s("df", "Low parry", "T!", 0),
    "Parry on contact · Tornado spent",
    [
      route(
        "Save Heat",
        reset,
        "Take one tail kick before the mid punch. Finish the Rocket flurry without waiting for a flip.",
        { damage: 43 },
      ),
      route(
        "Burst extension",
        [
          kick,
          tail,
          s("2+3", "Burst here", "Heat Burst"),
          s("uf+3", "Spin again"),
          s("H.f+2,1,2", "Three highs", "Heat only"),
        ],
        "After a parry, complete both tail kicks before Burst. Finishing all three highs requires active Heat.",
        { damage: 49 },
      ),
    ],
  ),
  combo(
    "sweep",
    "Special",
    "Animal Sweep",
    s("SS.4", "Clean hit", "T!"),
    "Close clean hit only · check for the flip",
    [
      route(
        "Reliable pickup",
        reset,
        "If they only stumble, stop. On the close flip dash in and connect both hits of uf+3.",
        { damage: 61 },
      ),
      route(
        "Second hit only",
        [s("uf+3", "Whiff hit 1"), tail, link, punches],
        "Delay the spin so only its second hit touches them. This frees enough height for both tail kicks.",
        { ref: 2632, damage: 64 },
      ),
      route(
        "Burst extension",
        [
          s("uf+3", "Whiff hit 1"),
          tail,
          link,
          s("2+3", "Replace ROC", "Heat Burst"),
          s("uf+3", "Spin again"),
          s("H.f+2,1,2", "Three highs", "Heat only"),
        ],
        "Use the second-hit pickup. Burst straight after df+2 in place of the Rocket punches.",
        { damage: 69 },
      ),
    ],
  ),
  combo(
    "slide",
    "Special",
    "Blocked slide",
    s("ws4", "Float"),
    "Opponent floats on block · check the slide animation",
    [
      route(
        "Float",
        [link, spin, kick, tail],
        "Use the rising kick as the pickup. Go straight into Rocket and skip the usual filler.",
        { damage: 55 },
      ),
    ],
  ),
  combo(
    "fc",
    "Special",
    "Kangaroo Attack",
    s("hFC.1+2", "Crouch"),
    "Hit enters Rocket · +7 ROC on block",
    [
      route(
        "Knockdown",
        [s("ROC.3+4", "Flying Hip")],
        "Take the hip attack while they are down. On guard you have a stance decision.",
        { ref: "wiki" },
      ),
    ],
  ),
  combo(
    "throw",
    "Special",
    "Floor throw",
    s("f+2+3", "2 break", "Floor break"),
    "Only if the throw breaks the floor",
    floor,
  ),
  combo(
    "throw1",
    "Special",
    "Left throw input",
    s("1+3", "1 or 2 break", "Floor break"),
    "Generic throw through a breakable floor",
    floor,
  ),
  combo(
    "smash",
    "Special",
    "Heat Smash",
    s("H.2+3", "Heat Smash", "Floor break"),
    "Heat active · floor must break on hit",
    [
      route(
        "Fall pickup",
        [s("4", "Dash → kick"), ...follow, kick, single],
        "Take a small dash as you land. If they blocked the Smash, play the +13 Astronauts entry instead.",
        { damage: 90 },
      ),
    ],
  ),
];
export function related(starter: Starter, r: Route) {
  return starters.flatMap((other) => {
    if (other === starter) return [];
    const index = other.routes.findIndex(
      (x) =>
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
export const walls = [
  route(
    "Regular carry",
    [wallJab, last],
    "Square splat, Tornado spent. Dash to the wall and jab while their feet are still high. Delay only the final 1+2 until they slide.",
    { ref: "wiki" },
  ),
  route(
    "Rocket finish",
    [s("2,1", "Enter ROC"), s("ROC.3+4", "Hip attack")],
    "Use this on a straight carry if you prefer the automatic Rocket entry. Do not hold back after 2,1.",
    { ref: "wiki" },
  ),
  route(
    "Late arrival",
    [last],
    "If Heat Dash leaves you too late for a jab, go directly to b+2,1. Delay the last input. When they are already grounded, take the wake-up read.",
  ),
  route(
    "Fresh splat",
    [s("f,n,d,df+1", "Nature Step", "T!"), wallJab, last],
    "Raw splat with Tornado available. Start the motion as they hit the wall. Use df+1+4 for a simpler flip at lower damage.",
    { ref: "lab", video: "bte_b-Mv2Iw" },
  ),
  route(
    "Heat available",
    [s("2+3", "At the wall", "Heat Burst"), s("2", "Step left → jab"), last],
    "At a square wall with Burst still available, activate before the jab. Step left to realign, then take one jab and the delayed finish. Skip the step if the wall cuts it off.",
  ),
  route(
    "Side splat",
    [s("1,2,3", "Fast string")],
    "If the angle makes the long finish unreliable, take the jab string. The two-hit uf+3 is another compact option.",
  ),
  route(
    "Oki reset",
    [s("b+3", "Rocket"), s("ROC.1+2", "One flurry")],
    "Choose this before the wall. Stop after one flurry, stay close and read their get-up.",
  ),
  route(
    "Heat engager",
    [s("f,n,d,df+1", "Fresh splat", "T!"), heatDash, wallJab, last],
    "For a fresh Heat-engager splat. Spend the newly active Heat by holding forward on the advancing punch, then use one jab and the delayed ender.",
  ),
];
export const carry = [
  {
    name: "At wall",
    tip: "Already splatted",
    steps: [] as Step[],
    why: "Stop the juggle. If Tornado was spent, dash up for the wall jab. If the splat came before the flip, switch to the fresh splat route.",
    wall: 0,
  },
  {
    name: "Close",
    tip: "One hit",
    steps: [s("ub+3", "Short kick", "W!")],
    why: "Replace the entire post-Tornado spin with the short kick. A second attack can lose the splat.",
    wall: 0,
  },
  {
    name: "Mid",
    tip: "Two hits",
    steps: [s("uf+3", "Dash in", "W!", 2)],
    why: "Let both kicks carry them. If the second kick splats, skip the dash punch and run straight to the wall.",
    wall: 0,
  },
  {
    name: "Far",
    tip: "Add one",
    steps: [kick, s("ub+3", "Dash again", "W!")],
    why: "If the spin leaves a small gap, add one back-turn kick to reach the wall. Check height before using the jab.",
    wall: 0,
  },
  {
    name: "Burst",
    tip: "Spend Heat",
    steps: [kick, burst, s("f+1+2,2", "Carry", "W!")],
    why: "Burst after the second kick. Use the two-hit carry when a normal ender would fall short. Check the height before you dash in.",
    wall: 2,
  },
];
