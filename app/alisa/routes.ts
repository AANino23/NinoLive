import {
  s,
  r,
  starter as start,
  type Route,
  type Starter,
  type Distance,
} from "../tekken/advanced-data";
// Staples from the Wavu combo page and RyzingSol's Season 3 guide, checked 19 December 2026.
// Wavu lists most routes as damage added to the starter, so only complete totals are shown.
export const sources = {
  field: "https://www.youtube.com/watch?v=A51M5wxLOiI",
  wiki: "https://wavu.wiki/t/Alisa_combos",
  guide: "https://tekkendocs.com/t8/alisa/guide",
  frames: "https://okizeme.gg/database/alisa",
};
const brute = s("uf+1", "Hold f+3 on hit → DBT", "T!"),
  plainBrute = s("uf+1", "Hold f+3 on hit → DBT"),
  finisher = s("DBT.f+1", "Boot throw ender"),
  ender = [brute, finisher],
  lateEnder = [plainBrute, finisher],
  mid = s("f+2", "Walk in · mid"),
  session = s("2,3,3", "Delay the last 3"),
  elbow = s("b+1", "Low pickup"),
  rise = s("ws1,2", "Rise · two hits"),
  spear = s("ws1,2,3", "Instant rise · three hits"),
  jab = s("1", "Jab → dash"),
  number = { numbered: true },
  oki = { numbered: true, reset: "Boot ender" };
const staples = (main = "Damage"): Route[] => [
  r(
    main,
    [mid, session, ...ender],
    "Walk forward into the single mid, then the full 2,3,3 string. Tornado on Brute Force Attack, hold f+3 as it connects and finish with the boot throw.",
    { ...oki, ref: "wiki" },
  ),
  r(
    "Rising",
    [spear, ...ender],
    "Equal damage with one fewer input. The instant while-standing timing is tight after df+2 and Backup 4. Use f+2 instead if it drops.",
    { ...oki, ref: "wiki" },
  ),
  r(
    "Jab dash",
    [elbow, rise, jab, ...ender],
    "Pick up low with the elbow, rise into two hits, then jab and dash before Brute Force Attack. Two more damage than stopping after ws1,2.",
    { ...oki, ref: "wiki" },
  ),
  r(
    "Short",
    [elbow, rise, ...ender],
    "Leave out the jab when they drift away. Same ending, one less dash.",
    { ...oki, ref: "wiki" },
  ),
  r(
    "Off axis",
    [brute, s("uf+1", "Dash → again")],
    "The most reliable route when the launch knocks them sideways. Brute Force Attack realigns them. Dash and repeat it.",
    { ...number, ref: "wiki" },
  ),
  r(
    "Wall carry",
    [elbow, spear, s("b+3+4", "Tornado kick", "T!"), s("f+4,1,4", "Logic Bomb")],
    "Lower damage, more distance. The kick finish is prone to whiffing, so only take it when the wall decides the round.",
    { ...number, ref: "wiki", carry: true },
  ),
];
const spin = (): Route[] => [
  r(
    "Damage",
    [s("2,3,3", "2,3 then 3"), s("uf+1", "Close · Brute Force")],
    "Tornado is already spent. Take 2,3,3 immediately and finish with Brute Force Attack. Do not shift into DBT.",
    { ...number, ref: "wiki" },
  ),
  r(
    "Carry",
    [s("2,3,3", "Dash → 2,3,3"), s("d+4,1+2", "Low into high")],
    "Dash first, then end with Optimizer for extra distance.",
    { ...number, ref: "wiki" },
  ),
  r(
    "Simple",
    [s("uf+1", "Dash → Brute Force")],
    "One dash and one repeat. Use this if they are far off-axis.",
    { ...number, ref: "wiki" },
  ),
];
const heated = (): Route[] => [
  r(
    "Dash route",
    [session, session, jab, ...ender],
    "Since Season 3 a Heat Dash juggle scales at 70%. Take 2,3,3 twice, jab and dash, then use the usual Brute Force ender.",
    { ...oki, ref: "wiki" },
  ),
];
const parried = (): Route[] => [
  r(
    "Damage",
    [spear, s("uf+1", "Dash → Brute Force")],
    "Tornado is spent. Rise straight into three hits and finish with Brute Force Attack.",
    { ...number, ref: "wiki" },
  ),
  r(
    "Jab loop",
    [session, jab, jab, s("1,2,2", "Last three punches")],
    "No while-standing input. Dash after each jab, then finish with Liftoff.",
    { ...number, ref: "wiki" },
  ),
];
export const starters: Starter[] = [
  start(
    "inbound",
    "Inbound Kick",
    "Launch",
    s("uf+4,4", "Second 4 promptly"),
    "i15 mid. It is your standard punish launcher and catches a crouching recovery. −13 on block, so only throw it raw on a low read. It crushes lows.",
    staples(),
  ),
  start(
    "pickup",
    "Pickup",
    "Launch",
    s("df+2", "Standing only"),
    "i16, −9 on block. Against a crouching opponent it only launches on counter hit. Same routes as Inbound Kick, but the instant rising pickup is tight.",
    staples(),
  ),
  start(
    "backup",
    "Backup knee",
    "Launch",
    s("BKP.4", "db+1 → 4"),
    "Backup crushes highs. The knee is a Tornado move, but the route saves Tornado for Brute Force Attack. Use the f+2 pickup if the rise is late.",
    staples(),
  ),
  start(
    "hammer",
    "Gigabyte Hammer",
    "Launch",
    s("u+1+2", "Slow spike"),
    "i33 mid with low crush. A read against low pokes and wake-up. It is −5 on block, so you keep the turn.",
    staples(),
  ),
  start(
    "tornado",
    "Tornado kick",
    "Launch",
    s("b+3+4", "Tornado on launch", "T!"),
    "i18, −17 on block. Use it to punish −18 or worse. Tornado is gone, so Brute Force Attack only shifts into DBT.",
    [
      r(
        "Damage",
        [mid, mid, jab, ...lateEnder],
        "Two walking mids, then jab and dash. Hold f+3 on Brute Force Attack and finish with the boot throw.",
        { ...oki, damage: 68, ref: "wiki" },
      ),
    ],
  ),
  start(
    "lift",
    "Digital Lift",
    "Launch",
    s("ws2", "Add 3 → SBT"),
    "i17 crouching launcher. Use it on a blocked low at −17 or worse. Add 3 for Boot, then use the sliding low to pick up.",
    [
      r(
        "Damage",
        [s("SBT.3", "Boot slide"), rise, jab, ...ender],
        "Slide from Boot, rise into two hits, then jab and dash. Hold f+3 on Brute Force Attack.",
        { ...oki, damage: 76, ref: "wiki" },
      ),
      r(
        "Wall carry",
        [
          s("SBT.3", "Boot slide"),
          spear,
          s("b+3+4", "Tornado kick", "T!"),
          s("f+4,1,4", "Logic Bomb"),
        ],
        "Use for distance only. The last kick string can whiff.",
        { ...number, damage: 72, ref: "wiki", carry: true },
      ),
    ],
  ),
  start(
    "upstream",
    "Upstream",
    "Launch",
    s("SBT.4", "From Boot"),
    "−27 on block. Throw it when they duck the Boot high or low. The listed route is the highest damage on Wavu.",
    [
      r(
        "Damage",
        [s("ws1+2**", "Hold to full charge"), rise, ...ender],
        "Charge Cute But Deadly fully, rise into two hits and finish with the boot throw.",
        { ...oki, damage: 86, ref: "wiki" },
      ),
    ],
  ),
  start(
    "meteor",
    "Meteor Kick",
    "Launch",
    s("BKP.3", "db+1 → 3"),
    "A high-crushing launch from Backup. Dash under them before the Tornado string.",
    [
      r(
        "Damage",
        [
          s("b+2,3", "Dash → Tornado", "T!"),
          session,
          s("d+4,1+2", "Low into high"),
        ],
        "Dash, then Trance Generator for Tornado. Finish with 2,3,3 and Optimizer.",
        { ...number, ref: "wiki" },
      ),
    ],
  ),
  start(
    "brute",
    "Brute Force",
    "Launch",
    s("uf+1", "Three hits", "T!"),
    "i19, −13 on block. It realigns a badly off-axis opponent. Tornado is built in, so do not add the DBT ender.",
    spin(),
  ),
  start(
    "knee",
    "Knee",
    "Counter hit",
    s("b+4", "CH only"),
    "i15 mid knee. +54a on counter hit. A normal hit is −4, so stop.",
    staples("Damage"),
  ),
  start(
    "slider",
    "Quick Slider",
    "Counter hit",
    s("d+3", "CH low"),
    "Counter hit gives +32a. On normal hit she keeps +8c to +17c, which is enough for pressure but no combo.",
    [
      r(
        "Damage",
        [s("ws4", "Rise · Key Smash"), s("df+1", "Mid"), jab, ...ender],
        "Rise with Key Smash, df+1, then jab and dash before the ender. Inconsistent off-axis.",
        { ...oki, damage: 67, ref: "wiki" },
      ),
      r(
        "Backup",
        [
          s("BKP.2", "Hold b → Backup 2", "T!"),
          s("df+1", "Dash → mid"),
          jab,
          s("uf+1", "Brute Force"),
        ],
        "Shift into Backup and use the Tornado punch. Dash in for df+1, jab and finish with Brute Force Attack.",
        { ...number, damage: 66, ref: "wiki" },
      ),
    ],
  ),
  start(
    "hammerCH",
    "Trance Hammer",
    "Counter hit",
    s("b+2,1", "CH on b+2"),
    "Delay the second hit to catch a late button. Normal hit gives +3c, so keep the pressure going.",
    [
      r(
        "Damage",
        [s("df+1,1", "Mid high"), mid, ...ender],
        "Take df+1,1, walk in with f+2 and finish with the usual DBT ender.",
        { ...oki, ref: "wiki" },
      ),
    ],
  ),
  start(
    "accel",
    "Accelerator",
    "Counter hit",
    s("4", "CH high"),
    "i13 homing high. +38a on counter hit, +14g on normal hit. Guaranteed follow-ups only, not a full launch.",
    [
      r(
        "Low",
        [s("db+4", "Dash → low")],
        "Dash and take Deep Web. It whiffs at tip range if they recover backwards.",
        { reset: "Mini-combo", ref: "wiki" },
      ),
      r(
        "Safe",
        [s("d+3", "Quick Slider")],
        "The reliable follow-up when you are unsure of range.",
        { reset: "Mini-combo", ref: "wiki" },
      ),
    ],
  ),
  start(
    "jab",
    "Stop Bit",
    "Counter hit",
    s("1,1", "CH on first 1", undefined, 1),
    "A first-jab counter hit combos into the second. +14d on counter hit.",
    [
      r(
        "Low",
        [s("db+4", "Low on the floor")],
        "Take Deep Web as they fall. Then read the roll.",
        { reset: "Mini-combo", ref: "wiki" },
      ),
    ],
  ),
  start(
    "worm",
    "Worm Virus",
    "Counter hit",
    s("f,F+1+2", "CH mid"),
    "Two mids, 28 on counter hit. Choose the Heat Engager follow-up when Heat is ready.",
    [
      r(
        "Damage",
        [s("2,2", "High pair")],
        "Take the full 2,2 for the knockdown.",
        { reset: "Mini-combo", ref: "wiki" },
      ),
      r(
        "Heat",
        [s("3,2", "Heat Engager")],
        "Use Quick Trim to enter Heat.",
        { reset: "Mini-combo", ref: "wiki" },
      ),
      r(
        "Save Heat",
        [s("3,f+2", "Mid pair")],
        "Quick Access does the same damage and keeps Heat for later.",
        { reset: "Mini-combo", ref: "wiki" },
      ),
    ],
  ),
  start(
    "session",
    "Dual Session",
    "Heat",
    s("f+2,1~F", "Hold f → Heat Dash", "Heat Dash"),
    "Heat Engager, −12 on block. Spend Heat Dash only on a confirmed hit.",
    heated(),
  ),
  start(
    "cutter",
    "Image Cutter",
    "Heat",
    s("uf+2~F", "Homing high", "Heat Dash"),
    "i16 homing high, −2 on block. Use it to catch a step. A ducked opponent launches you.",
    heated(),
  ),
  start(
    "uninstall",
    "Uninstall",
    "Heat",
    s("1+2~F", "Spike mid", "Heat Dash"),
    "i19, −4 on block. Use it when they duck. The safest engager.",
    heated(),
  ),
  start(
    "storm",
    "Gigahertz Storm",
    "Heat",
    s("DES.f+2,1,2~F", "CH · Heat Dash", "Heat Dash"),
    "Destructive Form Heat Engager. Wavu routes it from a counter hit. −13 on block.",
    heated(),
  ),
  start(
    "parry",
    "Low parry",
    "Special",
    s("df", "Parry", "T!", 0),
    "No second Tornado. Count from your first pickup.",
    parried(),
  ),
  start(
    "harpoon",
    "Harpoon Sweep",
    "Special",
    s("d+3+4", "Instant Tornado", "T!"),
    "i27 homing low, −37 on block. A wake-up or slow-button read. Same routes as a low parry.",
    parried(),
  ),
  start(
    "shredder",
    "Shredding Sky",
    "Special",
    s("DES.2,1", "Jab-evasive", "T!"),
    "The jab-evading uppercut from Destructive Form. Its follow-up is a Tornado. Use the Brute Force routes.",
    spin(),
  ),
  start(
    "kicks",
    "Double Override",
    "Special",
    s("b+4,4", "Long range", "T!"),
    "Her longest whiff punish. On hit, add 3 for Boot or f+3 for Dual Boot. −37 on block.",
    [
      r(
        "Boot",
        [s("SBT.1,2,1,3+4", "Add 3 → SBT")],
        "Boot string for the follow-up. The last hit combos from the third.",
        { reset: "Mini-combo", ref: "wiki" },
      ),
      r(
        "Dual Boot",
        [s("DBT.2,1", "Add f+3 → DBT")],
        "Dual Boot drill finish. Same damage, different landing.",
        { reset: "Mini-combo", ref: "wiki" },
      ),
    ],
  ),
  start(
    "access",
    "Lost Access",
    "Special",
    s("f+3,2", "Two highs"),
    "i14 punish, +39d. Enter Destructive Form for a guaranteed extra hit.",
    [
      r(
        "Heat Engager",
        [s("DES.f+2,1,2", "1+2 → DES")],
        "Shift into DES and take Gigahertz Storm. It also engages Heat.",
        { reset: "Mini-combo", ref: "wiki" },
      ),
    ],
  ),
  start(
    "wr",
    "Linear Punch",
    "Special",
    s("f,f,F+2", "Low crush"),
    "+5 to +7 on block, +28a on hit. A tight microdash makes Overflow guaranteed.",
    [
      r(
        "Microdash",
        [s("f+1+2", "f,f → f+1+2")],
        "Short dash then Overflow. If the dash is late, they block it.",
        { reset: "Mini-combo", ref: "wiki" },
      ),
    ],
  ),
];

const wallSpin = s("b+2,3", "Tornado at wall", "T!");
export const walls: Route[] = [
  r(
    "Clean splat",
    [wallSpin, session],
    "On a fresh splat take Trance Generator for the wall Tornado, then 2,3,3. Highest listed wall damage.",
    { ref: "wiki" },
  ),
  r(
    "Low finish",
    [wallSpin, s("BKP.3", "db+1 → 3")],
    "After Trance Generator go to Backup and finish with Meteor Kick. Slightly less damage, a different knockdown.",
    { ref: "wiki" },
  ),
  r(
    "Spike finish",
    [wallSpin, s("uf+3+4", "Downstream"), s("d+2,4", "Deadlock")],
    "Spike them off the wall with Downstream and catch with Deadlock. TekkenDocs route.",
    { ref: "guide" },
  ),
  r(
    "Tornado spent",
    [s("1,2", "Fast pair"), s("f+1+2", "Overflow")],
    "With Tornado already used, take the fast pair into Overflow.",
    { ref: "guide" },
  ),
  r(
    "DES oki",
    [s("f,F+3,4,4", "Dash kicks → 1+2")],
    "Finish with Cutover and add 1+2 for Destructive Form. Use the chainsaw mix on wake-up.",
    { ref: "guide", reset: "DES oki" },
  ),
  r(
    "Wall break",
    [s("f,f,F+2", "Linear Punch")],
    "Use the running punch when a breakable wall is behind them.",
    { ref: "guide" },
  ),
  r(
    "Floor break",
    [s("uf+3,2", "Cradle Star", "Floor break")],
    "Spike through a breakable floor with Cradle Star.",
    { ref: "guide" },
  ),
  r(
    "Transmission",
    [s("DES.uf+2", "Airborne only")],
    "After a b+1+2 wall hit enter DES and catch them with Aegis. Wavu finishes with DES.b+1+2.",
    { ref: "wiki", reset: "DES oki" },
  ),
];
export const carry: Distance[] = [
  {
    name: "At wall",
    tip: "Already stuck",
    steps: [],
    wall: 0,
    why: "Stop the juggle the moment they stick and use the clean splat route.",
  },
  {
    name: "Close",
    tip: "2,3,3",
    steps: [s("2,3,3", "Carry string", "W!")],
    wall: 3,
    why: "Swap the DBT ender for the full 2,3,3. Tornado is spent, so finish at the wall with the fast pair.",
  },
  {
    name: "Mid",
    tip: "Rising three",
    steps: [s("ws1,2,3", "Rising carry", "W!")],
    wall: 3,
    why: "End with the rising three-hit string instead of Brute Force Attack.",
  },
  {
    name: "Far",
    tip: "Tornado intact",
    steps: [wallSpin, s("2,3,3", "Carry string", "W!")],
    wall: 3,
    why: "Save Tornado for Trance Generator, then 2,3,3. The best carry Wavu lists.",
  },
  {
    name: "Extend",
    tip: "Daisy Chain",
    steps: [s("db+2,2", "Carry ender", "W!")],
    wall: 3,
    why: "TekkenDocs recommends Daisy Chain for carry. Check alignment before you add it.",
  },
];
