import {
  s,
  r,
  starter as start,
  type Route,
  type Step,
  type Distance,
  type Starter,
} from "../tekken/advanced-data";
export const sources = {
  field: "https://note.com/alriw/n/n6d97f382f6cf",
  wiki: "https://wavu.wiki/t/Dragunov_combos",
  guide: "https://tekkendocs.com/t8/dragunov/guide",
  frames: "https://okizeme.gg/database/dragunov",
};
const mid = s("df+1", "Mid pickup"),
  kicks = s("4,4", "Let both kicks hit"),
  hook = s("4,1", "Quick pair"),
  slicer = s("FC.df+1:4", "Time 4 → Sneak", undefined, 2),
  cancel = s("u,n", "Tap up → neutral", "Cancel", 0),
  enter = s("3,1~DF", "Hold df on 1"),
  short = s("2,1~DF", "Dash → hold df"),
  flip = s("SNK.2", "Press 2 in Sneak", "T!"),
  punchFlip = s("b+1,2", "Early flip", "T!"),
  reaper = s("df+3+4", "Reaper"),
  knee = s("SNK.3+4", "Quarter circle → both kicks"),
  roll = s("3+4", "Pigeon Roll", "Stance", 0),
  scythe = s("PGR.2", "Punch from roll"),
  slide = s("SNK.3", "Quarter circle → 3"),
  tackle = s("SNK.1+2", "Quarter circle → both punches"),
  splat = s("b+4,3", "Dash → splat"),
  burst = s("2+3", "Heat on contact", "Heat Burst"),
  dash = s("f+3,1+2~F", "Hold forward", "Heat Dash"),
  rage = s("R.df+1+2", "Cash out", "Rage Art"),
  ground = s("OTG.db+3", "Grounded sweep"),
  catchLow = s("d+1+3", "Crouch throw"),
  shoulder = s("ws1+2", "Rise → tackle"),
  wallEnd = s("d+3,2,1+2", "Wall string"),
  running = s("f,f,F+4", "Running knee", "T!"),
  float = [s("ws4", "Rising kick"), s("1", "Jab"), kicks, slicer, flip],
  noCancel = [kicks, slicer, flip],
  long = [kicks, slicer, cancel, enter, flip],
  tail = [roll, scythe, slide],
  side = [s("df+3+4", "Dash → step right"), splat],
  full = { numbered: true, carry: true },
  wiki = { ...full, ref: "wiki" },
  guide = { ...full, ref: "guide" };
const cancelTip =
  "Time 4 on the low punch for the powered knee. Tap up during Sneak and release to neutral before 3,1. Hold down-forward on the jab and press 2 in the new Sneak.";
const direct =
  "After 4,4 use the crouching low into knee. Press 2 directly out of Sneak. No up tap here.";
const last =
  "Roll with both kicks, punch with 2 and input a fresh quarter circle forward for the slide.";
const branches = (core: Step[]) => [
  r(
    "Burst → Dash",
    [...core, roll, scythe, burst, dash, tackle],
    "After the flip, roll and let the punch connect. Burst before the next hit. Hold forward through Crushing Blizzard, then enter Sneak again with a quarter circle and press both punches.",
    { numbered: true },
  ),
  r(
    "Oki",
    [...core, roll, scythe, s("uf+1", "Eye Blast")],
    "Take the high after the roll punch instead of sliding. Dash to follow their roll, then check the wake-up.",
    { numbered: true, reset: "Eye Blast" },
  ),
  r(
    "Rage Art",
    [...core, roll, scythe, rage],
    "Spend Rage after the roll punch. Leave out the slide and input Rage Art as they turn.",
    { numbered: true },
  ),
];
const burstCarry = (pre: Step[], damage?: number) =>
  r(
    "Burst before flip",
    [
      ...pre,
      kicks,
      slicer,
      cancel,
      enter,
      cancel,
      burst,
      short,
      flip,
      s("FC.df+1:4", "Dash → crouch link", undefined, 2),
    ],
    "Cancel twice. The first up tap gives 3,1. The second cancels its Sneak into Burst. Dash into 2,1 and hold df for the actual flip. Finish low into knee if the wall is still ahead.",
    { numbered: true, damage, wall: 0 },
  );
const regular = (standing: boolean) => [
  r("Damage", [mid, ...long, ...tail], cancelTip + " " + last, {
    ...full,
    damage: standing ? 73 : undefined,
  }),
  r(
    "No cancel",
    [mid, ...noCancel, reaper, s("b+4,3", "Wall punch → high")],
    direct +
      " Catch them with Reaper after the flip, then use the Heat Engager string as the ender.",
    guide,
  ),
  r(
    "Wall carry",
    [mid, ...long, ...side],
    "After the flip dash and step right to line up Reaper. Dash again before the wall string. Cut the last pair when Reaper reaches the wall.",
    { numbered: true, wall: 0, damage: standing ? 68 : undefined },
  ),
  r(
    "Off axis",
    [hook, punchFlip, s("3,1,4", "Straight finish")],
    "Skip Hail Slicer when the launcher catches them side-on. Flip early and finish with the kick string.",
    { ref: "wiki", numbered: true, wall: 1 },
  ),
  r("Simple roll", [hook, ...noCancel, ...tail], direct + " " + last, wiki),
  ...branches([mid, ...long]),
  burstCarry([mid], standing ? 62 : undefined),
  r(
    "Already in Heat",
    [
      mid,
      ...long,
      s("f+3~DF", "Dash → Sneak"),
      s("SNK.1+2~F", "Hold forward", "Heat Dash"),
      reaper,
      slide,
    ],
    "Begin in Heat. After the flip dash into the step-in knee and hold df. Press both punches and hold forward. Use Reaper after the Dash, then slide.",
    { numbered: true, damage: standing ? 75 : undefined },
  ),
];
const big = (first: Step = knee, damage?: number, wallDamage?: number) => [
  r("Damage", [first, ...long, ...tail], cancelTip + " " + last, {
    ...full,
    damage,
  }),
  r(
    "No cancel",
    [first, ...noCancel, roll, scythe, splat],
    direct +
      " Enter Pigeon Roll and press 2. Use the dash pair to stick them to the wall.",
    guide,
  ),
  r(
    "Wall carry",
    [first, ...long, ...side],
    "Cancel into 3,1 for height. Dash and step right before Reaper. Cut the high if they hit the wall on the first punch.",
    { numbered: true, wall: 0, damage: wallDamage },
  ),
  ...branches([first, ...long]),
  burstCarry([first]),
];
const early = (parry: boolean) => {
  const opener = [
    knee,
    kicks,
    s("ws1~DF", "Rise → hold df"),
    s("SNK.3+4", "Press both kicks"),
  ];
  return [
    r(
      "Slide finish",
      [knee, kicks, slicer, cancel, enter, s("SNK.3", "Press 3 in Sneak")],
      "Enter Sneak manually for the first knee. Cancel after Hail Slicer. Hold down-forward during 3,1 and use 3 directly. Tornado was spent on entry.",
      { numbered: true, damage: parry ? 50 : undefined, ref: "wiki" },
    ),
    r(
      "Wall carry",
      [knee, kicks, slicer, cancel, s("3,1,4", "Stop at the wall")],
      "Use the standing kick ender after the cancel. Leave out the second Sneak for the clean wall splat.",
      { numbered: true, wall: 0 },
    ),
    r(
      "Burst → Dash",
      [
        ...opener,
        burst,
        s("df+3+4", "Dash → Reaper"),
        s("2,1~DF", "Hold df"),
        s("SNK.1+2~F", "Dash through", "Heat Dash"),
        tackle,
      ],
      "Replace Hail Slicer with the rising punch into Sneak. Burst after the second knee. Use 2,1 to enter Sneak and dash through Frost Tackle. Repeat the tackle with a fresh quarter circle.",
      { numbered: true, damage: parry ? 63 : undefined },
    ),
    r(
      "Rage Art",
      [...opener, rage],
      "Use the rising punch link. As soon as the second knee connects, input Rage Art. Save Burst.",
      { numbered: true },
    ),
  ];
};
const knock = r(
  "Ground hit",
  [ground],
  "Use the grounded version while the body is still down. Watch for a side roll after the hit.",
  { ref: "wiki", reset: "Grounded sweep" },
);
const close = r(
  "Crouch throw",
  [catchLow],
  "They are forced down on hit. Press down and 1+3 immediately. If you were at the tip, prioritise the quick mid.",
  { ref: "wiki", reset: "After throw" },
);
const poke = r(
  "Quick mid",
  [s("df+4", "Take the kick")],
  "Use the single i12 mid if you want the simpler confirmation at range.",
  { ref: "wiki" },
);
const skid = [
  r(
    "Rising pickup",
    [...float, ...tail],
    "Let go of down for the first kick. Add one jab for height. " +
      direct +
      " " +
      last,
    full,
  ),
  r(
    "Wall carry",
    [...float, roll, scythe, splat],
    "Replace the slide after the roll punch when the wall is within a dash.",
    { numbered: true, wall: 0 },
  ),
  r(
    "Quick flip",
    [
      s("d+2", "Low pickup"),
      s("ws4", "Rise"),
      punchFlip,
      reaper,
      enter,
      s("SNK.2", "Press 2 to end"),
    ],
    "Use the low to catch the fall, then flip with the early pair. The last elbow is an ender here.",
    wiki,
  ),
];
const hd = [
  r(
    "Dash launch",
    [knee, ...noCancel, ...tail],
    "Start in Heat. Enter Sneak manually after the Dash. " +
      direct +
      " " +
      last,
    { numbered: true },
  ),
  r(
    "Extra lift",
    [
      knee,
      kicks,
      s("ws1~DF", "Rising punch → hold df"),
      s("SNK.3+4", "Knee"),
      ...noCancel,
      ...tail,
    ],
    "Repeat the double kick only after the second knee. Finish in the roll. Leave out the extra lift when off axis.",
    { ref: "wiki", numbered: true },
  ),
];
const shortHD = [
  r(
    "Elbow",
    [s("SNK.2", "Quarter circle → 2")],
    "The Dash gives a short knockdown. Use the advancing elbow as the follow-up.",
    { numbered: true },
  ),
  r(
    "Hammer",
    [s("b+1+2", "Both punches")],
    "Use the hammer immediately at close range. A fresh grounded hammer hit has a different follow-up.",
    { numbered: true },
  ),
];
const stagger = [
  r(
    "Engage Heat",
    [s("b+4,3", "No delay")],
    "Use the mid into high during the stun. Save the input until the last hit confirms.",
    { ref: "guide" },
  ),
  close,
];
export const starters: Starter[] = [
  start(
    "scimitar",
    "Scimitar",
    "Launch",
    s("df+2", "i15 standing"),
    "Use at −15 or on a confirmed miss. Pick the direct Sneak route first if you are late. Add the cancel for more carry and damage.",
    regular(true),
  ),
  start(
    "ballistic",
    "Ballistic Upper",
    "Launch",
    s("ws2", "i15 rising"),
    "After a blocked stagger or a long ducked high, rise with 2. Use the same pickups as Scimitar.",
    regular(false),
  ),
  start(
    "elbow",
    "Stinger Elbow",
    "Launch",
    s("SNK.2", "Quarter circle → 2"),
    "Mid launch from Sneak. At −14 on guard, commit after a miss or a hard crouch read.",
    [
      ...big(knee, 89, 84),
      r(
        "Fast flip",
        [
          s("f+2,4", "Catch high"),
          s("f+4,3", "Flip", "T!"),
          roll,
          scythe,
          enter,
          s("SNK.3", "Slide"),
        ],
        "Use the two high pickups before the roll. Hold down-forward on the jab to slide straight from the transition.",
        { ref: "wiki", damage: 83, numbered: true },
      ),
    ],
  ),
  start(
    "cocked",
    "Cocked Hammer",
    "Launch",
    s("SNK.1", "Quarter circle → 1"),
    "Safe high launcher from Sneak. Tap left first to realign for the knee.",
    big(s("SNK.3+4", "Step left → quarter circle"), 84, 79),
  ),
  start(
    "jump",
    "Under Pressure",
    "Launch",
    s("uf+2", "Jumping mid"),
    "Slow jump over a low. On an upright launch take the same knee pickup as the running counter hit.",
    [
      r("Knee pickup", [knee, ...long, ...tail], cancelTip + " " + last, wiki),
      r("No cancel", [knee, ...noCancel, reaper, hook], direct, wiki),
    ],
  ),
  start(
    "hop",
    "Delayed hopkick",
    "Launch",
    s("uf,n,4", "Release before 4"),
    "For a long stagger. Release the direction before pressing 4. Immediate up-forward 4 gives the short knockdown instead.",
    [
      r("Knee pickup", [knee, ...long, ...tail], cancelTip + " " + last, wiki),
      r("No cancel", [knee, ...noCancel, reaper, hook], direct, wiki),
    ],
  ),
  start(
    "sickle",
    "Hammer and Sickle",
    "Launch",
    s("1,3,2", "Final mid", undefined, 1),
    "Convert when the final punch launches. The first jab does not guarantee the string.",
    big(knee, 84, 79),
  ),
  start(
    "door",
    "Death’s Door",
    "Launch",
    s("db+2,1,2", "Final mid", undefined, 1),
    "Confirm the last punch. Instant rising 4 picks up the low float.",
    skid,
  ),
  start(
    "sweep",
    "Clean sweep",
    "Launch",
    s("db+3", "Clean hit", "T!"),
    "Only a clean close hit or counter hit gives the flip. A tip hit can leave you crouched without the launch. Blocked is −26.",
    early(false),
  ),
  start(
    "avalanche",
    "Karnov Avalanche",
    "Launch",
    s("4,4", "Second kick", undefined, 1),
    "If the delayed second kick launches on normal hit, start the crouching link immediately. The gap after the first kick is interruptible.",
    [
      r(
        "Wall carry",
        [slicer, cancel, ...noCancel, roll, scythe, splat],
        "Cancel the first knee with up, repeat 4,4 and take the direct elbow from the second knee. Roll and chase the splat.",
        { numbered: true, damage: 73, wall: 0 },
      ),
    ],
  ),
  start(
    "hammer",
    "Blizzard Hammer",
    "Launch",
    s("b+1+2", "Hit → crouch stun"),
    "On block you have +6 pressure. On hit take the crouch catch.",
    [close, poke],
  ),
  start(
    "eye",
    "Eye Blast",
    "Launch",
    s("uf+1", "i14 high"),
    "Use on a tall recovery. Crouch throw on hit or take the quick mid.",
    [close, poke],
  ),
  start(
    "sword",
    "Scabbard",
    "Launch",
    s("f+1+2", "High knockdown"),
    "Confirm the wall distance before chasing.",
    [
      r(
        "Ground hit",
        [s("OTG.db+3", "Dash → sweep")],
        "Dash in to reach the grounded target. Do not buffer a second standing sweep.",
        { ref: "wiki", reset: "Grounded sweep" },
      ),
    ],
  ),
  start(
    "sobat",
    "Slicing Sobat",
    "Launch",
    s("uf+4", "Immediate kick"),
    "This kick gives a small follow-up. Delay 4 from the jump for the full launcher.",
    [
      r(
        "Damage",
        [wallEnd],
        "Start the low kick immediately. Finish with both punches.",
        { ref: "wiki", damage: 48 },
      ),
      r(
        "Short",
        [s("d+4,1,3", "Low string")],
        "Use the faster low string when you need a simpler input.",
        { ref: "wiki", damage: 41 },
      ),
    ],
  ),
  start(
    "assault",
    "Running 2",
    "Counter hit",
    s("f,f,F+2", "CH running punch"),
    "The launch needs a counter hit. A blue spark increases the reward. On guard use the +4 pressure options instead.",
    big(),
  ),
  start(
    "ripper",
    "Switchblade Ripper",
    "Counter hit",
    s("df+1,4", "CH on high", undefined, 1),
    "The high kick itself must counter hit. A counter on the first mid can guarantee the high without a launch.",
    big(),
  ),
  start(
    "gun",
    "Stun Gun",
    "Counter hit",
    s("f+2,4", "CH kick", undefined, 1),
    "Confirm the second hit and use the rising pickup. The low punch route works as a simpler alternative.",
    skid,
  ),
  start(
    "counter",
    "Counterstrike",
    "Counter hit",
    s("ub+2", "CH high"),
    "On a counter hit catch the float with Reaper before the knee.",
    [
      r(
        "Reaper pickup",
        [reaper, knee, ...noCancel, reaper, hook],
        "Enter the first knee with a fresh quarter circle. " + direct,
        wiki,
      ),
    ],
  ),
  start(
    "ear",
    "Ear Grab",
    "Counter hit",
    s("b+4,2,1", "CH last high", undefined, 1),
    "Wait for the last high to counter hit. Choose the Heat Engager for reach or the throw up close.",
    stagger,
  ),
  start(
    "kick",
    "Karnov Kick",
    "Counter hit",
    s("4,3", "CH string"),
    "On the crouch stun take the follow-up. Confirm the distance before reaching for the throw.",
    stagger,
  ),
  start(
    "bunker",
    "Bunker Buster",
    "Counter hit",
    s("d+1", "CH elbow"),
    "The elbow gives pressure on guard. Take the grounded follow-up only on the knockdown.",
    [knock],
  ),
  start(
    "scorpion",
    "Deadly Scorpion",
    "Counter hit",
    s("db+3+4", "CH low"),
    "Normal hit gives a guardable advantage. On a counter knockdown take the ground hit.",
    [knock],
  ),
  start(
    "sweepCH",
    "Sweep at range",
    "Counter hit",
    s("db+3", "CH sweep", "T!"),
    "The counter-hit flip opens the same pickup as a close clean hit. Confirm it before entering Sneak.",
    early(false),
  ),
  start(
    "blizzard",
    "Crushing Blizzard",
    "Heat",
    s("f+3,1+2~F", "Hold forward", "Heat Dash"),
    "Two mids into a full Heat Dash launch.",
    hd,
  ),
  start(
    "switch",
    "Ignition Switch",
    "Heat",
    s("SNK.4~F", "Hold forward", "Heat Dash"),
    "Use the quarter circle mid from neutral or press 4 in Sneak. Hold forward on contact.",
    hd,
  ),
  start(
    "salvo",
    "Salvo",
    "Heat",
    s("1,2,1~F", "Confirm CH → hold f", "Heat Dash"),
    "Confirm the counter before committing to the last punch. This Dash gives a short knockdown.",
    shortHD,
  ),
  start(
    "slash",
    "Tundra Slash",
    "Heat",
    s("b+4,3~F", "Hold forward", "Heat Dash"),
    "After a −14 punish in Heat, dash through the high for the short finish.",
    shortHD,
  ),
  start(
    "frost",
    "Frost Tackle",
    "Heat",
    s("ws1+2~F", "Hold forward", "Heat Dash"),
    "Rising punish in Heat. The tackle now gives a short Dash follow-up. Save the long juggle for Ignition Switch.",
    shortHD.map((route) => ({
      ...route,
      ref: "frames",
      why:
        "The listed +35 knockdown matches Tundra Slash. Check reach after the Dash. " +
        route.why,
    })),
  ),
  start(
    "parry",
    "Low parry",
    "Special",
    s("df", "Parry", "T!", 0),
    "Tornado already spent. Go directly into the quarter circle knee.",
    early(true),
  ),
  start(
    "slide",
    "Blocked slide",
    "Special",
    s("ws4", "Airborne pickup"),
    "If the slide floats in front, take one kick and jab. A real stagger gives ws2.",
    [
      r("Slide pickup", [...float.slice(1), ...tail], direct + " " + last, {
        ...full,
        damage: 53,
      }),
    ],
  ),
];
export const walls: Route[] = [
  r(
    "Clean splat",
    [wallEnd],
    "Square to the wall, start with the low kick and finish with both punches. The last hit can miss on a side splat and against Fahkumram.",
    { ref: "wiki" },
  ),
  r(
    "One hit spent",
    [s("3,1,2", "Short wall string")],
    "If the carry tagged them after the splat, take the three quick hits before the slide.",
  ),
  r(
    "Side / Fahkumram",
    [s("b+2", "Body shot"), shoulder],
    "Use the crouching recovery of the body shot for Frost Tackle. This avoids relying on the last hit of the standard ender.",
    { ref: "wiki" },
  ),
  r(
    "Roll setup",
    [s("f+3~DF", "Hold df"), s("SNK.2", "Elbow ender")],
    "Use when you want a Pigeon Roll wake-up choice. Complete the elbow in Sneak. Read their wake-up before committing to tackle.",
    { ref: "wiki" },
  ),
  r(
    "Heat active",
    [running, dash, s("b+2", "Body shot"), shoulder],
    "Fresh high splat with Heat already active. Use the running knee to flip. Hold forward through Crushing Blizzard, then take the short body shot into tackle.",
  ),
  r(
    "Flip available",
    [running, wallEnd],
    "After a raw wall punish, run into the knee to spend Tornado. Stay square for the full wall string. Skip the knee if the flip is already spent.",
    { ref: "wiki" },
  ),
  r(
    "Close fresh flip",
    [s("SNK.2", "Quarter circle → 2", "T!"), kicks, shoulder],
    "With Tornado available at close range, use the Sneak elbow to flip, then double kick into rising tackle.",
    { ref: "wiki" },
  ),
  r(
    "Bears only",
    [s("ws1", "Instant rise"), s("1", "Jab"), s("1,3,2", "Hammer finish")],
    "The extra rising punch fits the bears. For an easier pickup start with a standing 2.",
    { ref: "wiki" },
  ),
];
export const carry: Distance[] = [
  {
    name: "At wall",
    tip: "No filler",
    steps: [],
    why: "If the elbow flip puts them on the wall, stop. Check the angle before choosing the wall string.",
    wall: 0,
  },
  {
    name: "Short",
    tip: "Jab pair",
    steps: [hook],
    why: "Use the kick into jab alone when a full roll would hit the wall too early. If the jab lands after the splat, shorten the wall string.",
    wall: 1,
  },
  {
    name: "Medium",
    tip: "Reaper",
    steps: [reaper, s("4,1", "Short splat")],
    why: "Use the kick to move up. If Reaper itself sticks them, skip the pair and take the clean wall combo.",
    wall: 0,
  },
  {
    name: "Long",
    tip: "Roll → pair",
    steps: [roll, scythe, splat],
    why: "Enter Pigeon Roll, press 2 and dash to the mid-high pair. If the roll punch splats, run in without the extra pair.",
    wall: 0,
  },
  {
    name: "Burst",
    tip: "Keep Heat",
    steps: [roll, scythe, burst, reaper],
    why: "Burst after the roll punch. If Reaper sticks them, keep Heat for wake-up. If it falls short, use a quarter circle into both punches and hold forward to spend the Dash.",
    wall: 0,
  },
];
