import {
  s,
  r,
  starter as start,
  type Route,
  type Distance,
  type Starter,
} from "../tekken/advanced-data";

// Wavu Nina_combos (edited 18 July 2026) and TekkenDocs' Season 3 guide
// (v3.01), checked 21 December 2026. Wavu lists routes either as +N after
// the opener or as a full total. Totals add Wavu's starter damage where it
// gives one. Wavu's CD.x is a crouch dash move, written here as its qcf input.
export const sources = {
  field: "https://www.youtube.com/watch?v=dtO5RgN1Y80",
  wiki: "https://wavu.wiki/t/Nina_combos",
  guide: "https://tekkendocs.com/t8/nina/guide",
  frames: "https://okizeme.gg/database/nina",
};
const qcf1 = s("d,df,f+1", "qcf+1 · Hellbringer"),
  qcf2 = s("d,df,f+2", "qcf+2 · Shut Up"),
  ice = s("d,db,b+4", "Sway 4 · Ice Pick", "T!"),
  lks = s("d,df,f+4,3,1+2", "Lapwing Kiss Shot"),
  bomb = s("f+1+2", "Blonde Bomb"),
  filler = s("uf+4", "Filler kick"),
  catapult = s("uf+3", "Catapult Kick"),
  snake = s("df+3,2", "Creeping Snake"),
  snakeSway = s("df+3,2~B", "Creeping Snake → hold b"),
  snakeCrouch = s("df+3,2~F", "Creeping Snake → hold f"),
  backhand = s("db+2", "Backhand"),
  swallow = s("f+2,1,3", "Swallowtail", "T!"),
  somersault = s("b+3+4,3", "Out of Sight → Somersault", "T!"),
  geyser = s("db+3+4", "Geyser Cannon", "T!"),
  ws1 = s("ws1", "Instant ws1"),
  ss1 = s("SS.1~B", "Snakeshot · hold b"),
  flip = s("d,df,f+2", "qcf+2 · flip over");
const jabs = [ws1, ws1, ws1, ws1];

// Wavu's standard Tornado staples after the 15-frame launchers. They are a
// full list in the source, so each one keeps its own listed damage.
const staples = (start?: number): Route[] => {
  const total = (route: number) =>
    start === undefined ? undefined : start + route;
  return [
    r(
      "Damage",
      [qcf1, qcf1, ice, filler, ...jabs, bomb],
      "Two qcf+1 pickups, then Sway 4 spends the Tornado. Step right so the four instant ws1s all connect, then f+1+2.",
      { numbered: true, carry: true, ref: "wiki", damage: total(65) },
    ),
    r(
      "Swallowtail",
      [filler, catapult, snakeSway, backhand, swallow, filler, bomb],
      "Wavu's other +65. Cancel Creeping Snake into Sway, take db+2, then Swallowtail spends the Tornado. It whiffs off-axis left.",
      { numbered: true, ref: "wiki", damage: total(65) },
    ),
    r(
      "Somersault",
      [filler, catapult, snake, somersault, filler, lks],
      "Wavu's +63. Somersault spends the Tornado and Lapwing Kiss Shot ends it. The ender carries them too far for the wall.",
      { numbered: true, ref: "wiki", damage: total(63) },
    ),
    r(
      "qcf+1 loop",
      [qcf1, qcf1, qcf1, somersault, filler, lks],
      "Three qcf+1 pickups and the same Somersault finish. Wavu lists +61.",
      { numbered: true, ref: "wiki", damage: total(61) },
    ),
    r(
      "Simple",
      [filler, catapult, s("df+3,2~F", "Creeping Snake → hold f"), ws1, s("1", "Jab"), geyser, filler, bomb],
      "Wavu's +59 without the sway cancel. Release into ws1 after the Snake, then jab and db+3+4 spends the Tornado.",
      { numbered: true, ref: "wiki", damage: total(59) },
    ),
  ];
};
// Counter-hit launches share one list of pickups in the source.
const heated: Route[] = [
  r(
    "Heat Dash",
    [qcf1, qcf1, qcf1, ice, filler, ws1, ws1, ws1, bomb],
    "TekkenDocs: Heat Dash combos are the same as the f+3 counter hit. Wavu lists +66 after that launch.",
    { numbered: true, carry: true, ref: "guide" },
  ),
  r(
    "Somersault",
    [qcf1, qcf1, qcf1, somersault, ws1, lks],
    "The same pickups as the f+3 counter hit. Somersault spends the Tornado.",
    { numbered: true, ref: "guide" },
  ),
];
const microdash = (step: ReturnType<typeof s>) => ({
  ...step,
  cue: "Dash first · " + step.cue,
});
export const starters: Starter[] = [
  start(
    "uppercut",
    "Silent Uppercut",
    "Launch",
    s("df+2", "i15 · −7"),
    "Her standard launcher at −15 and her safe mid in neutral. It does not launch crouching opponents and has the shortest reach of any df+2. Wavu lists 12 damage.",
    staples(12),
  ),
  start(
    "ivory",
    "Reverse Ivory Cutter",
    "Launch",
    s("b+1+4", "i15 · −15 · long reach"),
    "Long-range launcher that also hits crouching. −15 on block, so only throw it when it is guaranteed. Wavu lists 18 damage.",
    [
      r(
        "Swallowtail",
        [filler, catapult, snakeSway, backhand, swallow, lks],
        "Wavu's +65. Sway cancel, db+2, then Swallowtail for the Tornado. It whiffs off-axis left.",
        { numbered: true, ref: "wiki", damage: 83 },
      ),
      r(
        "Sway 4",
        [filler, ...jabs, snakeSway, ice, filler, bomb],
        "Wavu's +65. Four instant ws1s, then a sway cancel into Sway 4. They must be off-axis right for the ws1s.",
        { numbered: true, ref: "wiki", damage: 83 },
      ),
      r(
        "Somersault",
        [filler, qcf1, qcf1, somersault, filler, lks],
        "Wavu's +63.",
        { numbered: true, ref: "wiki", damage: 81 },
      ),
      r(
        "Simple",
        [filler, catapult, snake, somersault, ws1, lks],
        "Wavu's +62 with an instant ws1 before the ender.",
        { numbered: true, ref: "wiki", damage: 80 },
      ),
    ],
  ),
  start(
    "geyser",
    "Geyser Cannon",
    "Launch",
    s("db+3+4", "i18 · long reach · −17"),
    "Long mid for large whiffs and the i18 punish. Wavu lists totals for this launch, not a +N after it.",
    [
      r(
        "Damage",
        [filler, qcf1, ice, filler, ...jabs, bomb],
        "Wavu's highest list at 88. One qcf+1 pickup, Sway 4 for the Tornado, then four instant ws1s.",
        { numbered: true, ref: "wiki", damage: 88 },
      ),
      r(
        "Sway carry",
        [filler, catapult, snakeSway, backhand, ice, filler, lks],
        "Wavu's 86. A sway cancel and db+2 into Sway 4, ending on Lapwing Kiss Shot.",
        { numbered: true, ref: "wiki", damage: 86 },
      ),
      r(
        "Somersault",
        [filler, qcf1, qcf1, somersault, filler, lks],
        "Wavu lists 84 for two qcf+1 pickups and Somersault.",
        { numbered: true, ref: "wiki", damage: 84 },
      ),
      r(
        "Knee",
        [filler, catapult, snake, somersault, filler, lks],
        "Wavu's other 84 with the knee in place of the qcf+1 pickups.",
        { numbered: true, ref: "wiki", damage: 84 },
      ),
    ],
  ),
  start(
    "skull",
    "Skull Splitter",
    "Launch",
    s("uf+1", "i26 · slow · −5"),
    "Slow mid that launches with a floating state from frame 10. Wavu lists 20 damage and a ws1 pickup.",
    [
      r(
        "Damage",
        [ws1, catapult, snakeSway, backhand, microdash(snakeSway), ice, filler, bomb],
        "Wavu's +60: ws1 pickup, knee, a sway cancel into db+2, then a dash and Sway 4 for the Tornado.",
        { numbered: true, ref: "wiki", damage: 80 },
      ),
      r(
        "Somersault",
        [ws1, catapult, snake, somersault, ws1, lks],
        "Wavu's +57. Somersault spends the Tornado.",
        { numbered: true, ref: "wiki", damage: 77 },
      ),
    ],
  ),
  start(
    "binding",
    "Binding Whip",
    "Launch",
    s("uf+2,1", "i18 · −13 · twitch confirm"),
    "Two mids with a hit confirm. Wavu lists 20 damage and the same qcf+1 pickups as df+2.",
    [
      staples(20)[0],
      r(
        "Sway pair",
        [backhand, qcf1, snakeSway, backhand, snake, ice, lks],
        "Wavu's +63: db+2 and qcf+1 first, then a sway cancel, db+2 and Sway 4.",
        { numbered: true, ref: "wiki", damage: 83 },
      ),
      r(
        "Somersault",
        [qcf1, qcf1, snake, somersault, filler, lks],
        "Wavu's +61 with Somersault for the Tornado.",
        { numbered: true, ref: "wiki", damage: 81 },
      ),
    ],
  ),
  start(
    "palm",
    "Palm Uppercut",
    "Launch",
    s("ws2", "i15 · rising · −13"),
    "Classic rising launch after a blocked −13 low. Wavu lists totals.",
    [
      r(
        "Damage",
        [qcf1, qcf1, snakeSway, backhand, microdash(geyser), filler, lks],
        "Wavu's 78. Two qcf+1 pickups, a sway cancel into db+2, then a dash into db+3+4, which spends the Tornado.",
        { numbered: true, ref: "wiki", damage: 78 },
      ),
      r(
        "qcf+1 loop",
        [qcf1, qcf1, qcf1, somersault, filler, lks],
        "Wavu's 76. Three qcf+1 pickups and Somersault.",
        { numbered: true, ref: "wiki", damage: 76 },
      ),
      r(
        "Knee pickup",
        [catapult, snakeCrouch, ws1, s("df+1", "Uppercut"), geyser, filler, lks],
        "Wavu's 72. Knee, Snake into ws1, df+1 and db+3+4.",
        { numbered: true, ref: "wiki", damage: 72 },
      ),
    ],
  ),
  start(
    "ice",
    "Ice Pick",
    "Launch",
    s("d,db,b+4", "i19 · Sway · −12", "T!"),
    "Her Sway 4 spins them at once, so the Tornado is spent. Wavu lists totals for the routes that follow.",
    [
      r(
        "Damage",
        [filler, ...jabs, ws1, lks],
        "Wavu's 78. Uf+4, five instant ws1s and Lapwing Kiss Shot. They must be off-axis right for the ws1s to hit.",
        { numbered: true, ref: "wiki", damage: 78 },
      ),
      r(
        "Blonde Bomb",
        [filler, s("df+1,2~F", "Uppercut → jab · hold f"), ws1, ...jabs, bomb],
        "Wavu's other 78 with f+1+2 at the end.",
        { numbered: true, carry: true, ref: "wiki", damage: 78 },
      ),
      r(
        "Sidestep ender",
        [filler, s("df+1,2~D", "Uppercut → jab · hold d"), s("SS.1~F", "Sidestep Snakeshot"), ws1, lks],
        "Wavu's 68. Cancel the string into sidestep, Snakeshot and ws1, then Lapwing Kiss Shot.",
        { numbered: true, ref: "wiki", damage: 68 },
      ),
    ],
  ),
  start(
    "sidestep",
    "Sidestep Spiral",
    "Counter hit",
    s("SS.1+2", "CH · −8 on block"),
    "Sidestep mid that launches on counter hit and is +3 on hit. Sidestepping adds nine frames. Wavu lists totals.",
    [
      r(
        "Damage",
        [s("d+2", "Low pickup"), ...jabs, snakeSway, ice, lks],
        "Wavu's 80. A low pickup into four instant ws1s, then a sway cancel and Sway 4 for the Tornado.",
        { numbered: true, ref: "wiki", damage: 80 },
      ),
      r(
        "Slitter",
        [s("d+2,2", "Vertical Slitter", "T!"), filler, s("df+1,2~F", "Uppercut → jab · hold f"), lks],
        "Wavu's 69. Vertical Slitter spends the Tornado, so no second one.",
        { numbered: true, ref: "wiki", damage: 69 },
      ),
      r(
        "Geyser combo",
        [s("db+4,3", "Geyser Cannon Combo", "T!"), filler, snakeCrouch, lks],
        "Wavu's 63. The low-mid starter also spins them.",
        { numbered: true, ref: "wiki", damage: 63 },
      ),
    ],
  ),
  start(
    "tranq",
    "Tranquilizer",
    "Counter hit",
    s("SS.4,2", "CH · i20 low · −7"),
    "Sidestep low into a mid. A counter hit on the low launches. Wavu lists totals.",
    [
      r(
        "Damage",
        [s("f+4~D", "Knee → hold d"), ss1, filler, ...jabs, bomb],
        "Wavu's 77. The knee into sidestep, Snakeshot and four instant ws1s. They must be off-axis right.",
        { numbered: true, ref: "wiki", damage: 77 },
      ),
      r(
        "Simple",
        [catapult, snakeCrouch, ws1, lks],
        "Wavu's 67.",
        { numbered: true, ref: "wiki", damage: 67 },
      ),
    ],
  ),
  start(
    "bermuda",
    "Bermuda Triangle",
    "Counter hit",
    s("1,2,4", "CH on the 4 · +20a"),
    "TekkenDocs: the 4 extension is uninterruptible on immediate timing, so a duck is the only answer. A counter hit launches. Wavu lists 26 damage.",
    [
      r(
        "Damage",
        [backhand, snake, somersault, lks],
        "Wavu's +47 after the launch. Somersault spends the Tornado.",
        { numbered: true, ref: "wiki", damage: 73 },
      ),
    ],
  ),
  start(
    "siren",
    "Siren's Kiss",
    "Counter hit",
    s("f+3", "CH i14 · +3 on block"),
    "High-high with great tracking. Counter hit launches. It does not jail, so it is punished hard if they expect it. Wavu lists 32 damage.",
    [
      r(
        "Damage",
        [qcf1, qcf1, qcf1, ice, filler, ws1, ws1, ws1, bomb],
        "Wavu's +66. Three qcf+1 pickups and Sway 4 for the Tornado.",
        { numbered: true, carry: true, ref: "wiki", damage: 98 },
      ),
      r(
        "Sway pair",
        [backhand, qcf1, snakeSway, backhand, snakeSway, ice, lks],
        "Wavu's +63. A pair of sway cancels before Sway 4 spins them.",
        { numbered: true, ref: "wiki", damage: 95 },
      ),
      r(
        "Somersault",
        [qcf1, qcf1, qcf1, somersault, ws1, lks],
        "Wavu's +60 with Somersault for the Tornado.",
        { numbered: true, ref: "wiki", damage: 92 },
      ),
    ],
  ),
  start(
    "backhand",
    "Backhand Body Blow",
    "Counter hit",
    s("db+2", "CH · i24 · +61a"),
    "Slow homing mid, only −5 on block, and her main combo tool. Wavu lists 24 damage.",
    [
      r(
        "Sway pair",
        [backhand, qcf1, snakeSway, backhand, snakeSway, ice, lks],
        "Wavu's +63. A pair of sway cancels before Sway 4.",
        { numbered: true, ref: "wiki", damage: 87 },
      ),
      r(
        "Somersault",
        [backhand, qcf1, qcf1, somersault, filler, lks],
        "Wavu's +61. Somersault for the Tornado.",
        { numbered: true, ref: "wiki", damage: 85 },
      ),
    ],
  ),
  start(
    "hellbringer",
    "Hellbringer",
    "Counter hit",
    s("d,df,f+1", "CH i14~16 · +47a"),
    "The fastest of her counter-hit fishing buttons. Wavu lists totals.",
    [
      r(
        "Damage",
        [qcf2, s("f+4~D", "Knee → hold d"), ss1, backhand, qcf1, ice, filler, lks],
        "Wavu's 92. qcf+2 and the knee into sidestep, Snakeshot and db+2, then qcf+1 and Sway 4.",
        { numbered: true, ref: "wiki", damage: 92 },
      ),
      r(
        "Microdash",
        [microdash(filler), filler, snakeSway, backhand, swallow, lks],
        "Wavu's 91. A microdash into two uf+4s, then Swallowtail for the Tornado.",
        { numbered: true, ref: "wiki", damage: 91 },
      ),
      r(
        "db+3+4",
        [filler, qcf1, qcf1, geyser, filler, ws1, lks],
        "Wavu's 89. Two pickups and db+3+4 for the Tornado.",
        { numbered: true, ref: "wiki", damage: 89 },
      ),
      r(
        "Somersault",
        [filler, catapult, snake, somersault, ws1, lks],
        "Wavu's 87.",
        { numbered: true, ref: "wiki", damage: 87 },
      ),
    ],
  ),
  start(
    "sideslip",
    "Sideslip",
    "Counter hit",
    s("d,df,f+3", "CH slide · high crush"),
    "Long-range slide that high crushes. Launch punishable on block, 0 on hit, +21a on counter hit. Wavu lists 20 damage.",
    [
      r(
        "Slitter",
        [s("d+2,2", "Vertical Slitter", "T!"), filler, ws1, ws1, ws1, ws1, ws1, bomb],
        "Wavu's +60. Vertical Slitter spends the Tornado, then five instant ws1s.",
        { numbered: true, ref: "wiki", damage: 80 },
      ),
      r(
        "Sway pair",
        [s("d+2", "Low pickup"), catapult, snakeSway, backhand, snakeSway, ice, lks],
        "Wavu's +58. A pair of sway cancels before Sway 4.",
        { numbered: true, ref: "wiki", damage: 78 },
      ),
      r(
        "Swallowtail",
        [s("d+2", "Low pickup"), catapult, snakeSway, backhand, swallow, lks],
        "Wavu's other +58. Swallowtail spends the Tornado.",
        { numbered: true, ref: "wiki", damage: 78 },
      ),
    ],
  ),
  start(
    "wipe",
    "Wipe the Floor",
    "Counter hit",
    s("d,DF+4", "CH low · i20"),
    "20-frame low knockdown that gives a guaranteed follow-up and launches on counter hit. Wavu lists 24 damage.",
    [
      r(
        "Damage",
        [catapult, snakeSway, backhand, snakeSway, ice, lks],
        "Wavu's +55. Knee, two sway cancels, Sway 4 for the Tornado and Lapwing Kiss Shot.",
        { numbered: true, ref: "wiki", damage: 79 },
      ),
    ],
  ),
  start(
    "shutUp",
    "Shut Up",
    "Heat",
    s("d,df,f+2~F", "In Heat · hold f", "Heat Dash"),
    "Safe wall-splatting Heat Engager that tracks to her weak side. It also hits grounded. Heat Dash +5.",
    heated,
  ),
  start(
    "palmBomb",
    "Reverberation Palm Bomb",
    "Heat",
    s("db+1+2~F", "In Heat · hold f", "Heat Dash"),
    "Her i11 Heat Engager and the go-to punish. Heat Dash +5 and +43a on hit.",
    heated,
  ),
  start(
    "impact",
    "Impact Palm Bomb",
    "Heat",
    s("f+3+4,1~F", "In Heat · hold f", "Heat Dash"),
    "Her i14 mid-mid Heat Engager and a stronger −14 punish. The second hit is parryable.",
    heated,
  ),
  start(
    "spiral",
    "Spiral Bombshell Blast",
    "Heat",
    s("f,f,F+1+2~F", "In Heat · hold f", "Heat Dash"),
    "Running Heat Engager at +4 on block. Linear, so a step right beats it.",
    heated,
  ),
  start(
    "aconite",
    "Aconite",
    "Heat",
    s("f+4,2~F", "In Heat · hold f", "Heat Dash"),
    "Natural Heat Engager at i21~22 that can be hit-confirmed and cancelled into sidestep.",
    heated,
  ),
  start(
    "parry",
    "Low parry",
    "Special",
    s("df", "Parry", "T!", 0),
    "The low parry already counts as the Tornado. Wavu lists totals from the first pickup.",
    [
      r(
        "Damage",
        [filler, ...jabs, ws1, lks],
        "Wavu's 58. Step right for the five instant ws1s and finish with Lapwing Kiss Shot.",
        { numbered: true, ref: "wiki", damage: 58 },
      ),
      r(
        "Sway chain",
        [backhand, snakeSway, backhand, microdash(snakeSway), backhand, s("f,F+1+2", "Bombshell Blast")],
        "Wavu's 49. Three db+2s with sway cancels between them, then f,F+1+2.",
        { numbered: true, ref: "wiki", damage: 49 },
      ),
      r(
        "ws1 pickup",
        [ws1, catapult, snakeCrouch, ws1, lks],
        "Wavu's 47. Starts with an instant ws1, then knee and Snake into ws1.",
        { numbered: true, ref: "wiki", damage: 47 },
      ),
      r(
        "Simple",
        [filler, s("df+1", "Uppercut"), s("df+1,2~F", "Uppercut → jab · hold f"), lks],
        "Wavu's 43. The easiest low parry combo.",
        { numbered: true, ref: "wiki", damage: 43 },
      ),
    ],
  ),
];
export const walls: Route[] = [
  r(
    "No Tornado · damage",
    [ss1, s("df+1,2", "Uppercut → jab · finish with 1+2")],
    "Wavu's 21 when the Tornado is already spent.",
    { ref: "wiki", damage: 21 },
  ),
  r(
    "No Tornado · oki",
    [ss1, s("SS.1,2", "Double Shot"), s("1+4", "Ivory Cutter")],
    "Wavu's 21 that ends in 1+4 for position.",
    { ref: "wiki", damage: 21, reset: "Wall oki" },
  ),
  r(
    "Flip over",
    [snakeCrouch, flip],
    "Wavu's 18. Creeping Snake, release into qcf+2. It flips them over and gives a mix of damage and position.",
    { ref: "wiki", damage: 18, reset: "Flip over" },
  ),
  r(
    "Short",
    [snake, bomb],
    "Wavu's 18 for a short wall.",
    { ref: "wiki", damage: 18 },
  ),
  r(
    "Tornado · damage",
    [s("SS.1", "Snakeshot"), s("b+3+4,3", "Out of Sight → Somersault", "T!"), s("1,2,1+2", "Double Explosion")],
    "Wavu's 29 when the Tornado is still unused. The splat must be high and the first jab must hit while their feet are off the ground.",
    { ref: "wiki", damage: 29 },
  ),
  r(
    "Geyser Tornado",
    [s("db+3+4", "Geyser Cannon", "T!"), s("2", "Jab"), s("2", "Jab"), s("df+1,2", "Uppercut → jab · finish with 1+2")],
    "Wavu's 28. db+3+4 cannot hit too low on the wall, and the 4 must hit while their feet are off the ground.",
    { ref: "wiki", damage: 28 },
  ),
  r(
    "Tornado · oki",
    [s("db+3+4", "Geyser Cannon", "T!"), s("4", "Kick"), snakeCrouch, flip],
    "Wavu's 27 for the flip-over position.",
    { ref: "wiki", damage: 27, reset: "Flip over" },
  ),
  r(
    "Somersault",
    [s("b+3+4,3", "Out of Sight → Somersault", "T!"), ss1, s("u+4", "Leaping Axe Kick")],
    "Wavu's 23. Somersault splat, Snakeshot and the axe kick.",
    { ref: "wiki", damage: 23 },
  ),
];
export const carry: Distance[] = [
  {
    name: "At wall",
    tip: "Already touching",
    steps: [],
    wall: 4,
    why: "Stop the juggle. Use the Tornado route if you still have it.",
  },
  {
    name: "Short",
    tip: "Blonde Bomb",
    steps: [s("f+1+2", "Blonde Bomb", "W!")],
    wall: 0,
    why: "Wavu's usual ender. Splats a near wall and keeps the no-Tornado route.",
  },
  {
    name: "Mid",
    tip: "Snakeshot → qcf+2",
    steps: [s("SS.1", "Snakeshot"), s("d,df,f+2", "qcf+2 · Shut Up", "W!")],
    wall: 2,
    why: "TekkenDocs' carry ender. Flips them over and gives position.",
  },
  {
    name: "Far",
    tip: "Lapwing Kiss Shot",
    steps: [s("d,df,f+4,3,1+2", "Lapwing Kiss Shot", "W!")],
    wall: 0,
    why: "TekkenDocs' wall break ender. Wavu: it carries too far for a wall combo, so only use it when you will not reach the wall.",
  },
  {
    name: "Floor",
    tip: "db+2 → dash 1+4",
    steps: [s("db+2", "Backhand"), s("1+4", "Dash first · Ivory Cutter", "W!")],
    wall: 1,
    why: "TekkenDocs' floor break ender. Use it when the floor is the next target.",
  },
];
