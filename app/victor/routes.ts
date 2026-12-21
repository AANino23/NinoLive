import {
  s,
  r,
  starter as start,
  type Route,
  type Distance,
  type Starter,
} from "../tekken/advanced-data";

// Wavu Victor_combos (edited 22 July 2026), TekkenDocs Season 3 guide
// (v3.00.02) and RyzingSol's Season 3 video, checked 21 December 2026.
// Totals add Wavu's listed starter damage to its listed route damage.
export const sources = {
  field: "https://www.youtube.com/watch?v=cYCZWV95zKg",
  wiki: "https://wavu.wiki/t/Victor_combos",
  guide: "https://tekkendocs.com/t8/victor/guide",
  frames: "https://okizeme.gg/database/victor",
};
const sword = s("df+4,2", "Mid → gunshot · into Iai"),
  rush = s("IAI.4,2", "Murgleys low → high"),
  knee = s("df+3", "Knee"),
  emerald = s("db+1,1~F", "Emerald Cut → hold f · Perfumer"),
  note = s("PRF.2,2", "Two cuts · into Iai"),
  almace = s("IAI.2", "Almace", "T!"),
  caval = s("b+3,1", "Caval ender"),
  clarent = s("IAI.1,2,2", "Clarent ender"),
  gentleman = s("PRF.3", "Flying Gentleman"),
  stance = s("3+4", "Iai stance", "Stance", 0),
  rising = s("ws2", "Instant ws2 pickup"),
  durandal = s("f+1+2", "Durandal"),
  caliburnus = s("u+1+2", "Caliburnus"),
  cameo = s("f+4,1", "Carving Cameo"),
  burst = s("2+3", "Heat Burst", "Heat Burst"),
  numbered = { numbered: true },
  full = { numbered: true, carry: true };

// Shared ending after the instant-Tornado starters.
const instant = [sword, rush, emerald, note];
const basic = (start?: number): Route[] => {
  const total = (route: number) =>
    start === undefined ? undefined : start + route;
  return [
    r(
      "Damage",
      [sword, rush, knee, emerald, note, almace, caval],
      "Wavu's highest normal staple. Add the df+3 knee before Emerald Cut, hold forward into Perfumer, then IAI.2 spends the Tornado and Caval ends it.",
      { ...full, ref: "wiki", damage: total(59) },
    ),
    r(
      "Simple",
      [sword, rush, emerald, note, almace, caval],
      "TekkenDocs' standard route. Drop the knee if the Emerald Cut pickup is unreliable.",
      { ...numbered, ref: "guide", damage: total(56) },
    ),
    r(
      "Oki ender",
      [sword, rush, emerald, note, almace, s("db+1,1~F", "Emerald Cut → Perfumer"), gentleman],
      "After the IAI.2 Tornado, repeat Emerald Cut into Perfumer and end with Flying Gentleman for a knockdown instead of the Caval launch.",
      { ...numbered, ref: "wiki", damage: total(55), reset: "Flying Gentleman" },
    ),
    r(
      "Wall carry",
      [sword, almace, s("df+4,2", "Mid → gunshot again"), rush, emerald, gentleman],
      "Spend the Tornado early with IAI.2. Wavu notes this makes the carry easier to adjust: stop on the wall contact and switch to the wall route.",
      { ...numbered, ref: "wiki", damage: total(56), wall: 0 },
    ),
    r(
      "Burst carry",
      [sword, rush, burst, emerald, note, almace, caval],
      "Burst after the Murgleys pair, five hits in. Lower damage, but the Burst pushes them farther before the Tornado.",
      { ...numbered, ref: "wiki", damage: total(48), wall: 3 },
    ),
    r(
      "Burst → Dash",
      [sword, rush, emerald, note, almace, burst, s("db+1,1~F", "Emerald Cut → Perfumer"), s("PRF.3~F", "Flying Gentleman → hold f", "Heat Dash"), durandal],
      "Burst straight after the IAI.2 Tornado, ten hits in. Emerald Cut into Perfumer, then Heat Dash from Flying Gentleman and finish with f+1+2. u+1+2 is the floor-break swap.",
      { ...numbered, ref: "wiki", damage: total(68) },
    ),
  ];
};
// Starters that already spend the Tornado. They pick up with df+4,2.
const tornadoed = (start?: number): Route[] => [
  r(
    "Damage",
    [...instant, clarent],
    "The opener is the Tornado, so do not use IAI.2 for another one. End with Clarent for more damage.",
    { ...full, ref: "wiki", damage: start === undefined ? undefined : start + 51 },
  ),
  r(
    "Almace ender",
    [...instant, s("IAI.2", "Almace")],
    "Same pickup with IAI.2 at the end. Wavu lists 6 less damage than Clarent.",
    { ...numbered, ref: "wiki", damage: start === undefined ? undefined : start + 45 },
  ),
];
// Heat Dash engagers that launch: Wavu's shared follow-up.
const dashed: Route[] = [
  r(
    "Heat Dash",
    [rising, s("df+3,4", "Knee pair"), sword, rush, s("df+3,4,2", "Knee pair → gunshot", "T!"), caval],
    "Instant ws2 after the dash, then the knee pair and the Iai route. The df+3,4,2 gunshot spends the Tornado. Wavu lists +38 after the engager.",
    { ...full, ref: "wiki" },
  ),
];
const knock = (
  label: string,
  follow: Route["steps"],
  why: string,
  info: Partial<Omit<Route, "label" | "steps" | "why">> = {},
) => r(label, follow, why, { ref: "wiki", ...info });

export const starters: Starter[] = [
  start(
    "arcadia",
    "Arcadia",
    "Launch",
    s("df+2", "i15 · −14"),
    "His −15 standing punish and main whiff punish. −14 on block, so it is not safe. Wavu: it only connects for the full combo at closer ranges.",
    basic(14),
  ),
  start(
    "oval",
    "Oval Cut",
    "Launch",
    s("ws1", "i15 rising · −16"),
    "Rising launch after a blocked −15 low. Release down and press 1. Same route as df+2.",
    basic(20),
  ),
  start(
    "carnwennan",
    "Carnwennan",
    "Launch",
    s("f,F+2", "i18 dash · −16"),
    "The long dash launcher for big whiffs. −16 if blocked. Shares the df+2 route.",
    [
      ...basic(24),
      r(
        "Already in Heat",
        [s("df+3,4", "Knee pair"), sword, rush, s("db+1,1~F", "Emerald Cut → Perfumer"), s("PRF.3~F", "Flying Gentleman → hold f", "Heat Dash"), s("d+1+2", "Iridescence", "T!"), s("d,df,f+2", "Amour Shaft", "W!"), clarent],
        "Wavu's pre-activated Heat route. Dash from Flying Gentleman, Tornado with d+1+2, then Amour Shaft crushes them into the wall for Clarent.",
        { ...numbered, ref: "wiki" },
      ),
    ],
  ),
  start(
    "hop",
    "Chatoyant Courage",
    "Launch",
    s("uf+4", "i15 jump · −19 · T!", "T!"),
    "Jumping launcher that tail spins at once, so the Tornado is already spent. Low crush from frame 9. −19 if blocked. TekkenDocs prefers ws1 as a punish because this spins them early.",
    [
      r(
        "Damage",
        [stance, rush, knee, emerald, note, clarent],
        "Enter Iai at once with 3+4 and take Murgleys. Add the knee, Emerald Cut into Perfumer and end on Clarent. No second Tornado.",
        { ...full, ref: "guide" },
      ),
    ],
  ),
  start(
    "eden",
    "Eden",
    "Counter hit",
    s("1+2", "CH · −9 on block"),
    "Safe i15 mid that launches on counter hit. Wavu puts it in the normal-launch group.",
    basic(20),
  ),
  start(
    "baguette",
    "Baguette Cut",
    "Counter hit",
    s("ws2", "CH · −8 on block"),
    "Rising mid at i14. Counter hit launches. Same route as df+2.",
    basic(18),
  ),
  start(
    "running",
    "Asterism of Virtue",
    "Counter hit",
    s("f,f,F+2", "CH run · +2 on block", "T!"),
    "Running mid that is +2 on block. A counter hit spins them, so the Tornado is spent. Weak to a step right.",
    [
      ...tornadoed(25),
      r(
        "Iai cancel",
        [rush, emerald, note, rush, s("db+1,1~F", "Emerald Cut → Perfumer"), gentleman],
        "Hold down on the running hit to enter Iai, then go straight to Murgleys. Repeat the Iai loop and end on Flying Gentleman. Wavu lists +52.",
        { ...numbered, ref: "wiki", damage: 77, opener: s("f,f,F+2~D", "CH run → hold d", "T!"), reset: "Flying Gentleman" },
      ),
    ],
  ),
  start(
    "sweep",
    "Welcome Sweep",
    "Counter hit",
    s("db+4", "CH low · high crush"),
    "i20 low that tracks to his weak side. +4c on hit, −26 on block. Counter hit launches.",
    [
      r(
        "Damage",
        [rising, sword, rush, emerald, note, almace, caval],
        "Pick up with instant ws2, then the normal route. TekkenDocs gives this for counter-hit db+4.",
        { ...full, ref: "guide" },
      ),
    ],
  ),
  start(
    "peaceful",
    "Peaceful Shoes",
    "Counter hit",
    s("uf+3", "CH · low crush 7–15"),
    "Jumping mid, −9 on block. Counter hit knocks down.",
    [
      knock("Guaranteed", [caliburnus], "Wavu's mini-combo after the counter hit.", {
        damage: 49,
        reset: "Knockdown",
      }),
    ],
  ),
  start(
    "circuit",
    "Cordial Circuit",
    "Counter hit",
    s("b+4", "CH · homing · −2"),
    "Homing high, −2 on block and +14 on hit. Works the same from Perfumer with PRF.4.",
    [
      knock("Guaranteed", [cameo], "Counter hit gives f+4,1. TekkenDocs and Wavu agree.", {
        damage: 48,
      }),
      knock("Wall splat", [s("uf+1,1", "Gringolet")], "TekkenDocs' other follow-up. Two mids that splat at the wall.", {
        ref: "guide",
      }),
    ],
  ),
  start(
    "strobe",
    "Strobing Memories",
    "Counter hit",
    s("b+2", "CH i10 · +14"),
    "i10 high with recoverable damage only. Counter hit leaves them unable to block for 14 frames.",
    [
      knock("Guaranteed", [s("df+3+4", "Llamrei")], "Wavu's best follow-up at +22. It breaks balconies.", { damage: 22 }),
      knock("Heat", [cameo], "TekkenDocs' Heat Engager follow-up when you want Heat.", { ref: "guide" }),
    ],
  ),
  start(
    "almace",
    "Almace",
    "Counter hit",
    s("IAI.2", "CH from Iai · −9"),
    "Iai mid that tracks both ways. +15 on normal hit. Counter hit gives a guaranteed u+1+2.",
    [
      knock("Guaranteed", [caliburnus], "TekkenDocs' counter-hit follow-up from Iai.", {
        ref: "guide",
        reset: "Knockdown",
      }),
    ],
  ),
  start(
    "durandal",
    "Durandal",
    "Heat",
    s("f+1+2~F", "In Heat · hold f", "Heat Dash"),
    "i24 Heat Engager, +3 on block. Hits grounded opponents. When Heat is active, hold forward to launch.",
    dashed,
  ),
  start(
    "llawfrodedd",
    "Llawfrodedd",
    "Heat",
    s("d+2~F", "In Heat · hold f", "Heat Dash"),
    "i18 Heat Engager, +0 on block. TekkenDocs: after a +8 hit it cannot be stepped. Heat Dash launches.",
    dashed,
  ),
  start(
    "gentleman",
    "Flying Gentleman",
    "Heat",
    s("PRF.3~F", "In Heat · hold f", "Heat Dash"),
    "Perfumer knee and Heat Engager. Low crush 11–23. Wavu lists the Heat Dash in the same pickup group.",
    dashed,
  ),
  start(
    "cameo",
    "Carving Cameo",
    "Heat",
    s("f+4,1~F", "In Heat · hold f", "Heat Dash"),
    "i14 Heat Engager and his −14 punish. The second hit is high. Hold forward in Heat.",
    [knock("Mini-combo", [durandal], "Wavu's guaranteed follow-up after the Dash.")],
  ),
  start(
    "failnaught",
    "Failnaught",
    "Heat",
    s("b+1+2~F", "In Heat · hold f", "Heat Dash"),
    "Power crush high, −9 on block. In Heat hold forward to Dash.",
    [knock("Mini-combo", [durandal], "Wavu lists 47 in total.", { damage: 47 })],
  ),
  start(
    "parry",
    "Low parry",
    "Special",
    s("df", "Parry", "T!", 0),
    "The low parry already counts as the Tornado. Count from the df+4,2 pickup.",
    tornadoed(0),
  ),
  start(
    "polite",
    "Polite Greetings",
    "Special",
    s("db+3", "i19 · high crush · T!", "T!"),
    "Launches on normal hit and is a Tornado. −11 on block. High crush from frame 6. Dash before df+4,2.",
    tornadoed(),
  ),
];

export const walls: Route[] = [
  r(
    "Tornado splat",
    [s("f,F+2", "Carnwennan", "T!"), s("4,3,2", "Delay the last 2")],
    "Tornado still unused? Carnwennan spins them on the wall, then Asterism of Benevolence with the last hit delayed.",
    { ref: "wiki" },
  ),
  r(
    "Tornado jab chain",
    [s("f,F+2", "Carnwennan", "T!"), s("1", "Jab"), s("df+1", "Mid"), s("df+3+4", "Llamrei")],
    "Same Tornado start. Jab, df+1 and the shoulder. Llamrei breaks balconies.",
    { ref: "wiki" },
  ),
  r(
    "Iridescence Tornado",
    [s("d+1+2", "Iridescence", "T!"), s("4,3,2", "Delay the last 2")],
    "d+1+2 also spins them. Use it when the dash for Carnwennan is awkward.",
    { ref: "wiki" },
  ),
  r(
    "No Tornado",
    [s("4,3,2", "Delay the last 2")],
    "The Tornado was spent in the combo. Asterism of Benevolence is the simple finish.",
    { ref: "wiki", reset: "Knockdown" },
  ),
  r(
    "Jab chain",
    [s("1", "Jab"), s("df+1", "Mid"), s("df+3+4", "Llamrei")],
    "No Tornado, but you want the shoulder for a balcony break.",
    { ref: "wiki" },
  ),
  r(
    "Gringolet Tornado",
    [s("uf+1,1", "Gringolet", "T!"), s("f+2,2,1,1", "Gorlagon")],
    "TekkenDocs' Tornado option. f+4,1 replaces Gorlagon to break a wall. df+3+4 breaks one after the Tornado.",
    { ref: "guide" },
  ),
  r(
    "Burst oki",
    [burst, s("1", "Jab"), s("f+4,2~D", "Intaglio → hold d"), s("H.IAI.d+2", "Longinus", "Heat only")],
    "Wavu's Heat wall oki. Burst on the splat, then jab and Carving Intaglio into Iai. Heat Longinus leaves him +8 in Iai with 18 chip damage.",
    { ref: "wiki", reset: "Iai at the wall" },
  ),
  r(
    "Floor break",
    [s("2,1~F", "Pair → hold f"), s("PRF.2,2,1+2", "Last Note")],
    "Wavu lists this against the bears and Jack-8. Last Note breaks floors but does less damage.",
    { ref: "wiki" },
  ),
];
export const carry: Distance[] = [
  {
    name: "At wall",
    tip: "Already touching",
    steps: [],
    wall: 0,
    why: "Stop the juggle. If the Tornado is still unused, use f,F+2 at the wall.",
  },
  {
    name: "Short",
    tip: "Instant ws2",
    steps: [s("ws2", "Baguette Cut", "W!")],
    wall: 3,
    why: "TekkenDocs' shortest carry ender. Take it when the wall is one step away.",
  },
  {
    name: "Mid",
    tip: "Gringolet",
    steps: [s("uf+1,1", "Gringolet", "W!")],
    wall: 3,
    why: "Medium carry. Use it in place of the Caval ender.",
  },
  {
    name: "Far",
    tip: "Caval",
    steps: [s("b+3,1", "Caval", "W!")],
    wall: 3,
    why: "The normal ender already carries far. Check whether they hit the wall on the second hit.",
  },
  {
    name: "Farthest",
    tip: "Gunshot",
    steps: [s("df+4,2", "Selfish Miranda", "W!")],
    wall: 6,
    why: "TekkenDocs: df+4,2 carries the farthest. The gunshot crushes them into the wall and puts him in Iai.",
  },
];
