import {
  s,
  r,
  starter as start,
  type Starter,
  type Distance,
  type Step,
  type Route,
} from "../tekken/advanced-data";
export const sources = {
  field: "https://note.com/alriw/n/n8b876a0a0b90",
  wiki: "https://wavu.wiki/t/Fahkumram_combos",
  guide: "https://tekkendocs.com/t8/fahkumram/guide",
  frames: "https://okizeme.gg/database/fahkumram",
  changes: "https://geppopotamus.info/game/tekken8/fahkumram/data_en.htm",
};
const just = s("df+3~4", "4 within 3 frames"),
  late = s("3,4~4", "Last possible 4"),
  elbow = s("b+1", "Elbow"),
  knees = s("d+3,4,3~4", "Slide 3 into 4"),
  teep = s("uf+4", "Flip", "T!"),
  finish = s("df+1,2", "Microdash → GRF"),
  kneeSpin = s("f+3,2,4~3", "Slide into 3", "T!"),
  wheel = s("db+4", "Dash → wheel kick"),
  splat = s("df+4,3", "Microdash → wall"),
  upper = s("f,F+1+2", "Chase → GRF"),
  burst = s("2+3", "Dash → Burst", "Heat Burst"),
  dash = s("uf+3~F", "Hold forward", "Heat Dash"),
  run = s("f,f,F+3", "Run immediately"),
  rage = s("R.df+1+2", "Cash out", "Rage Art"),
  jabWall = s("1,2,1,4", "Finish all four"),
  punchWall = s("b+4,3,2", "Body → knee → elbow"),
  short = s("3,1,4", "Short ender"),
  spin = s("df+4,3", "Flip", "T!");
const base = [just, elbow, knees, teep],
  easy = [s("f+3,2,1", "Three hits"), kneeSpin],
  max = [just, late, s("b+4", "Dash → kick"), kneeSpin];
const full = { numbered: true, carry: true },
  wiki = { ...full, ref: "wiki" };
const jf = "Slide to 4 within three frames of 3. ";
const last =
  "Delay the repeat 4 to the end of its window. Dash before b+4, then slide the last kick into 3. ";
const end = (prefix: Step[]) => [
  r(
    "Burst → Dash",
    [...prefix, wheel, burst, s("db+4", "Second wheel kick"), dash, run],
    "After the flip, let the first wheel kick connect. Dash into Burst before the second wheel kick. Hold forward on the knee, then run for the last kick. If the wall is close, save the Dash.",
    { numbered: true },
  ),
  r(
    "Oki",
    [...prefix, wheel, s("b+1", "Dash → elbow")],
    "Chase the wheel kick with a dash elbow. Watch which way they tech before choosing a timing.",
    { numbered: true, reset: "Elbow ender" },
  ),
  r(
    "Rage Art",
    [...prefix, wheel, rage],
    "Use the wheel kick to line them up. Input Rage Art there and skip the second dash.",
    { numbered: true },
  ),
];
const normal = (listed = false) => [
  r(
    "Build Garuda",
    [...base, wheel, finish],
    jf +
      "After the flip, dash to reach the wheel kick and dash again before the elbows. Take this finish when you want Rama pressure next.",
    { ...full, damage: listed ? 83 : undefined },
  ),
  r(
    "Simple",
    [...easy, wheel, splat],
    "Skip both timed kicks. Watch for the flip on the second string and take a small step after the wheel kick.",
    wiki,
  ),
  r(
    "Wall carry",
    [s("df+3~4", "Step left → quick 4"), ...max.slice(1), wheel, splat],
    jf +
      last +
      "After the wheel kick, microdash only if the wall is still out of reach.",
    wiki,
  ),
  r(
    "Late 4",
    [...max, wheel, finish],
    jf + last + "A second dash puts the elbows in range for the stock.",
    { ...full, damage: listed ? 85 : undefined },
  ),
  ...end(base),
  r(
    "Already in Heat",
    [...base, wheel, s("H.2+3", "Dash → Smash", "Heat only")],
    "Start with Heat active. After the first wheel kick, dash straight into Smash. Save it if the wall is already in range.",
    { numbered: true, damage: listed ? 93 : undefined },
  ),
];
const rising = (listed = false) => {
  const core = [s("db+4", "Wheel kick"), elbow, knees, teep];
  return [
    r(
      "Build Garuda",
      [...core, wheel, finish],
      "Use the wheel kick as the first pickup. The second wheel kick needs a dash after the flip. Dash again for both elbows.",
      { ...full, damage: listed ? 82 : undefined },
    ),
    r(
      "Late 4",
      [...max, wheel, finish],
      jf + last + "Use this on a straight launch.",
      { ...full, damage: listed ? 86 : undefined },
    ),
    ...end(core),
  ];
};
const early = (opener: "teep" | "parry" | "charge") => {
  const hits = [just, s("3,4~4", "Repeat 4"), s("3,4~4", "Dash → repeat 4")],
    tight = [just, late, late];
  const dmg = (a: number, b: number) =>
    opener === "teep" ? a : opener === "parry" ? b : undefined;
  return [
    r(
      "Dash pickup",
      [...hits, s("b+1", "Dash → elbow")],
      jf +
        "Tornado is spent. Dash between the two kick strings and again for the elbow.",
      { numbered: true, damage: dmg(68, 46), reset: "Elbow ender" },
    ),
    r(
      "Build Garuda",
      [...tight, s("df+1,2", "Dash → GRF")],
      jf +
        "Hit both repeat kicks as late as possible. The extra float lets the next string connect without a dash.",
      { numbered: true, damage: dmg(73, 51) },
    ),
    r(
      "Wall carry",
      [...hits, burst, s("3,1,2", "Dash → long carry")],
      "Dash to Burst after the second kick string. Dash again before the knee. Stop on the first splat and keep Heat for the wall.",
      { numbered: true, wall: 4, damage: dmg(73, 51) },
    ),
    r(
      "Burst → Dash",
      [
        ...(opener === "parry" ? hits : tight),
        burst,
        s("db+4", "Wheel kick"),
        dash,
        run,
      ],
      jf +
        "Burst after the second repeat string. Use one wheel kick, dash through the Heat Engager and run immediately.",
      { numbered: true, damage: dmg(87, 63) },
    ),
  ];
};
const mini = r(
  "Stock Garuda",
  [upper],
  "Start the dash as they fall. Hit the grounded body with the uppercut to build Garuda. The next decision depends on their recovery.",
  { ref: "wiki", reset: "Garuda chase" },
);
const follow = (
  id: string,
  name: string,
  input: string,
  read: string,
  ch = false,
): Starter =>
  start(
    id,
    name,
    ch ? "Counter hit" : "Launch",
    s(input, ch ? "CH on final hit" : "Knockdown"),
    read,
    [mini],
  );
const kneeCH = [
  r(
    "Side correction",
    [knees, spin, s("db+4", "Dash → step left"), s("f+2,1", "Reach forward")],
    "The unmodified knee must counter hit. Use the slide version for the pickup. After Tornado dash, tap left and then reach with the wheel kick.",
    full,
  ),
];
const charge = (id: string, input: string, name: string) =>
  start(
    id,
    name,
    "Launch",
    s(input, "Fully charged", "T!"),
    "Without Garuda, a full charge spends Tornado on impact. A blocked charge gives pressure instead. Check the resource before choosing the pickup.",
    early("charge"),
  );
const heat = [
  r(
    "Dash launch",
    [...max, wheel, finish],
    jf +
      last +
      "Spend Heat on entry. The final dash into elbows gives Garuda back.",
    { ...full, damage: 76 },
  ),
];
const shortHeat = [
  r(
    "Dash follow-up",
    [s("f+2,1", "Reach immediately")],
    "Short knockdown after Heat Dash. Go straight into the two mids. If they touch the wall, switch to the short finish.",
    { wall: 2 },
  ),
];
export const starters: Starter[] = [
  start(
    "switch",
    "Searing High Switch",
    "Launch",
    s("df+2,3", "i15 punish"),
    "Default standing launch. The mid confirms into the high. Use the simple route off a late punish or practise the timed pickup for extra damage.",
    [
      ...normal(true),
      r(
        "Side / back",
        [just, s("3,4~3", "Flip early", "T!"), wheel, upper],
        "On a side or rear hit, shorten the juggle. Spin before the long string turns them away.",
        { damage: 64, numbered: true },
      ),
    ],
  ),
  start(
    "lash",
    "Lashing Squall",
    "Launch",
    s("b,f+4", "i18 high"),
    "Use the high for an upright whiff or a big block. If they duck it, the launch is theirs.",
    normal(),
  ),
  start(
    "knee",
    "Sumeru Knee",
    "Launch",
    s("ws3", "i15 rising"),
    "Launch a blocked sweep or a long high recovery. Start with a wheel kick to keep the timing consistent.",
    rising(true),
  ),
  start(
    "teep",
    "Tyrant Teep",
    "Launch",
    s("uf+4", "Low crush", "T!"),
    "Commit on a low read. The kick is −16 on block and spends the flip immediately.",
    early("teep"),
  ),
  start(
    "garuda",
    "Powered charge",
    "Launch",
    s("3,4~3*", "GRF stocked"),
    "Garuda version only. Look for the grounded crumple. On guard, take the Rama mix instead. Without the stock, pick Bare charge.",
    rising(),
  ),
  charge("bare", "3,4~3*", "Bare charge"),
  charge("high", "4,3~4*", "Charged knee"),
  charge("palm", "df+1,4~3*", "Elbow charge"),
  charge("long", "f+3,2,4~3*", "Long charge"),
  charge("low", "d+3,4,3~4*", "Low string charge"),
  charge("jab", "1,2,4,3~4*", "Jab charge"),
  follow(
    "elbow",
    "Surging Elbow",
    "b+1",
    "Standing −14. Get close enough for the elbow and commit to the dash on hit.",
  ),
  follow(
    "demon",
    "Demonbreaker",
    "ws2,4",
    "Rising −14. Let both kicks finish before you chase.",
  ),
  follow(
    "slider",
    "Stormbreaker",
    "f,F+4",
    "On a clean homing mid knockdown, chase before they recover.",
  ),
  follow(
    "needle",
    "Sky Needle",
    "SS.4",
    "Use the knockdown after a sidestep. The knee is −11 on block.",
  ),
  follow(
    "club",
    "Thunder Cloud",
    "uf+1",
    "Use the elbow knockdown to build the next charge mix.",
  ),
  follow(
    "pair",
    "String knockdown",
    "3,1,2",
    "Confirm the last hit. If they splat, skip the chase and take the wall.",
  ),
  start(
    "cannon",
    "Keepout",
    "Counter hit",
    s("3+4", "CH at range"),
    "Confirm the crumple before committing to the pickup. The fast first string avoids the timed slide.",
    normal(),
  ),
  ...[
    ["kick", "4,3", "High starter"],
    ["lowKnee", "d+3,4,3", "Low starter"],
    ["jabKnee", "1,2,4,3", "Jab starter"],
  ].map(([id, input, name]) =>
    start(
      id,
      name,
      "Counter hit",
      s(input, "CH last knee", undefined, 1),
      "Wait for the last 3 to counter hit. Sliding into 4 here changes the reward.",
      kneeCH,
    ),
  ),
  start(
    "track",
    "Heel Strike",
    "Counter hit",
    s("f+4", "CH heel"),
    "Decide between a Garuda stock and immediate Heat.",
    [
      r(
        "Garuda",
        [elbow, upper],
        "Let the elbow connect first. Chase with the dash uppercut for the stock.",
        { damage: 57, ref: "wiki", reset: "Garuda chase" },
      ),
      r(
        "Engage Heat",
        [s("uf+3", "Heat Engager")],
        "Skip the elbow if you want an immediate Heat approach.",
        { damage: 47, ref: "wiki" },
      ),
    ],
  ),
  start(
    "down",
    "Down elbow",
    "Counter hit",
    s("d+1", "CH elbow"),
    "Rise directly out of recovery and take both hits.",
    [
      r(
        "Engage Heat",
        [s("ws1,2", "Rise → elbow pair")],
        "Release down. Do not take a standing step first.",
        { damage: 49, ref: "wiki" },
      ),
    ],
  ),
  follow(
    "fc",
    "Slant elbow",
    "FC.df+2",
    "Counter hit from crouch. Dash at the knockdown.",
    true,
  ),
  follow(
    "stop",
    "Heavy Teep",
    "b+3+4",
    "Check for the counter hit before chasing. Normal hit gives +3.",
    true,
  ),
  follow(
    "four",
    "Second kick",
    "3,4",
    "Stop on the second hit. Confirm the counter before chasing.",
    true,
  ),
  start(
    "rush",
    "Forward engager",
    "Heat",
    s("f+1+2~F", "Hold forward", "Heat Dash"),
    "Heat active. Catch them with the rising kick as the dash ends.",
    [
      r(
        "Restore Garuda",
        [s("ws4", "Rising pickup"), elbow, knees, teep, wheel, finish],
        "Tap down and release for the pickup. After the flip, dash twice to land the wheel kick and then the elbows.",
        { ...full, damage: 63 },
      ),
    ],
  ),
  start(
    "elbowHeat",
    "Elbow → kick",
    "Heat",
    s("df+1,4~F", "Hold forward", "Heat Dash"),
    "Use the Heat Dash on a confirmed mid into high.",
    heat,
  ),
  start(
    "highHeat",
    "Thundershock",
    "Heat",
    s("b+3~F", "Hold forward", "Heat Dash"),
    "The homing kick gives a knockdown after Dash. The old full launch changed in 3.00.02. Use the short mid follow-up.",
    shortHeat,
  ),
  start(
    "kneeHeat",
    "Jumping knee",
    "Heat",
    s("uf+3~F", "Hold forward", "Heat Dash"),
    "This engager gives the short follow-up.",
    shortHeat,
  ),
  start(
    "riseHeat",
    "Rising engager",
    "Heat",
    s("ws1,2~F", "Hold forward", "Heat Dash"),
    "Use after a −13 low when already in Heat.",
    shortHeat,
  ),
  start(
    "parry",
    "Low parry",
    "Special",
    s("df", "Parry", "T!", 0),
    "The parry spends Tornado. For the easy version start with the wheel kick and use the teep as an ender.",
    [
      r(
        "Simple",
        [s("db+4", "Wheel kick"), elbow, knees, s("uf+4", "End with teep")],
        "The kick ends the juggle here. Do not dash for a second pickup.",
        { ref: "wiki", damage: 45, numbered: true },
      ),
      ...early("parry"),
    ],
  ),
  start(
    "slide",
    "Blocked slide",
    "Special",
    s("ws4", "Airborne punish"),
    "Use when the blocked slide leaves them floating in front of you. A standing stagger calls for ws3.",
    [
      r(
        "Float",
        [elbow, knees, teep, s("ws2,4~3,2", "Dash → rising slide")],
        "After the flip dash into a rising 2. Slide the kick into 3, then finish with 2.",
        { damage: 56, numbered: true },
      ),
    ],
  ),
];

export const walls: Route[] = [
  r(
    "Clean splat",
    [jabWall],
    "Tornado already spent. Start the jabs as soon as you reach the wall. If the carry hit them on the wall again, use One hit spent.",
  ),
  r(
    "Close & square",
    [punchWall],
    "Use the back kick string when square to the wall and close enough for the elbow. Keep Heat for wake-up.",
    { ref: "wiki" },
  ),
  r(
    "One hit spent",
    [short],
    "If part of the carry hit after the splat, skip the four-hit string. Take the three quick hits while they are high.",
  ),
  r(
    "Side wall",
    [jabWall],
    "Turn towards the wall first. Start the jabs immediately. A shallow angle can lose the last kick.",
  ),
  r(
    "Heat active",
    [s("3,1", "Mid → high"), s("H.2+3", "Spend Heat", "Heat only")],
    "With a fresh wall count and Heat still active, stop after 3,1 and spend Smash. A mid-combo Heat Dash has already used this resource.",
  ),
  r(
    "Flip available",
    [teep, punchWall],
    "Raw wall splat with Tornado unused. Flip with the teep and stay close for the body string.",
  ),
  r(
    "High splat",
    [s("df+4,3", "Backdash → flip", "T!"), jabWall],
    "Fresh, high wall contact. Backdash for space before the flip. If the body is already sliding, take the short ender.",
  ),
  r(
    "Bears only",
    [s("3,1", "Wide body"), jabWall],
    "On Kuma or Panda, the extra body width lets the knee and high connect before the full jab string.",
  ),
];
export const carry: Distance[] = [
  {
    name: "At wall",
    tip: "Already stuck",
    steps: [],
    why: "Stop pressing the carry as soon as they stick. If a second hit landed after the splat, use One hit spent.",
    wall: 0,
  },
  {
    name: "One hit",
    tip: "Wheel kick",
    steps: [wheel],
    why: "When the first wheel kick reaches the wall, drop the microdash ender. Run up to the splat.",
    wall: 0,
  },
  {
    name: "Short",
    tip: "Elbow",
    steps: [s("b+1", "Dash → elbow")],
    why: "With a small gap left, take a single elbow. If the elbow leaves them on the floor, move into wake-up pressure.",
    wall: 0,
  },
  {
    name: "Long",
    tip: "Wheel → kicks",
    steps: [wheel, splat],
    why: "After Tornado, dash for the wheel kick, then microdash to get both kicks. If the first kick splats and the second connects on the wall, shorten.",
    wall: 2,
  },
  {
    name: "Burst",
    tip: "Keep Heat",
    steps: [wheel, burst, s("db+4", "Second wheel kick")],
    why: "Only with Burst available. If the second wheel kick reaches the wall, keep Heat for Smash. If it falls short, go into the forward-held knee and running kick.",
    wall: 4,
  },
];
