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
  field: "https://note.com/alriw/n/n20ef357ba1ee",
  wiki: "https://wavu.wiki/t/Kazuya_combos",
  guide: "https://tekkendocs.com/t8/kazuya/guide",
  frames: "https://okizeme.gg/database/kazuya",
};
const e = s("f,n,d,df:2", "Sync df and 2"),
  de = s("f,n,d,df:2", "Dash → electric"),
  pe = s("f,n,df:2", "1f forward · 1f neutral"),
  pair = s("b+2,2", "Double punch"),
  spin = s("df+1,df+2", "Keep df", "T!"),
  early = s("f,n,d,df+1+2", "Crouch dash", "T!"),
  triple = s("df+3,2,1", "Early flip", "T!"),
  step = s("SS.4,1", "Dash → step right"),
  pound = s("b+2,2,1+2", "Dash → finish"),
  send = s("df+1,4", "Dash → splat"),
  duck = s("3,1~DF", "Hold df on jab"),
  kick = s("CD.3", "Press 3 from glide"),
  pedal = s("f,F+4", "Hit grounded"),
  iws = s("ws1+2", "Dash → instant rise"),
  burst = s("2+3", "Burst", "Heat Burst"),
  hd = s("df+1,2~F", "Release df → hold f", "Heat Dash"),
  fist = s("f,n,d,df+1+2", "Buffer the motion"),
  rage = s("R.df+1+2", "Cash out", "Rage Art"),
  easy = s("3,1,4", "Three hits"),
  wall = s("df+3+4,1,2", "Wall string", undefined, 5),
  laser = s("DVK.u+1+2", "Air laser", "Heat only"),
  simple = [easy, spin],
  tail = [duck, kick],
  double = [e, pair, spin],
  sideTail = [step, pound],
  left = s("SS.4,1", "Dash → step left");
const full = { numbered: true, carry: true },
  wiki = { ...full, ref: "wiki" };
const sideTip =
  "Dash as the flip ends. Tap right relative to Kazuya, press 4,1, then dash again for the final string.";
const glide =
  "Hold down-forward during the jab. Press 3 as the glide starts, without entering another crouch dash.";
const after = (pre: Step[]) => [
  r(
    "Burst → Dash",
    [
      ...pre,
      step,
      burst,
      s("df+1,2~F", "Dash → release df → f", "Heat Dash"),
      fist,
    ],
    "After Tornado, dash into sidestep right 4,1. Burst on the punch. Dash deep, release df for the high 2 and hold forward. Buffer the last crouch dash during the run.",
    { numbered: true },
  ),
  r(
    "Rage Art",
    [...pre, step, rage],
    "Dash into the sidestep pair. Spend Rage on contact with the punch instead of dashing for the final string.",
    { numbered: true },
  ),
];
const fastHeat = (pre: Step[]) =>
  r(
    "Early Burst",
    [...pre, burst, hd, s("uf+3", "End immediately")],
    "Burst straight after the flip. Skip the sidestep. Release down-forward on the second punch and hold forward into the last kick.",
    { numbered: true, ref: "wiki" },
  );
const wind = (listed = false) => [
  r(
    "Double electric",
    [...double, ...sideTail],
    "Keep the second electric close. " + sideTip,
    { ...full, damage: listed ? 82 : undefined },
  ),
  r(
    "One electric",
    [s("b+4", "High pickup"), pair, spin, ...tail],
    "Replace the second electric with the high kick. " + glide,
    wiki,
  ),
  r(
    "Short pickup",
    [...simple, ...sideTail],
    "Use the three-hit string immediately. " + sideTip,
    { ...full, damage: listed ? 74 : undefined },
  ),
  r(
    "Wall carry",
    [e, s("b+2,2", "Microdash → pair"), spin, step, send],
    "After the second electric microdash into b+2,2. Change the last string to the mid and high when you can see the wall behind them.",
    { numbered: true, wall: 0, damage: listed ? 78 : undefined },
  ),
  ...(listed
    ? [
        r(
          "Burst to wall",
          [
            ...double,
            left,
            s("2+3", "Dash → Burst", "Heat Burst"),
            s("df+1,df+2", "Wall contact", "W!"),
            wall,
          ],
          "Step left after the flip. Dash into Burst after hit eight. The repeated punch string splats here. Finish at the wall.",
          { ref: 2463, numbered: true, finish: 0 },
        ),
        r(
          "Burst → Smash",
          [
            ...double,
            s("2+3", "Dash → Burst", "Heat Burst"),
            s("SS.4,1", "Step → pair"),
            s("H.2+3", "Dash → Smash", "Heat only"),
          ],
          "Burst immediately after Tornado. Sidestep for the elbow string, then dash into Smash to close the round.",
          { ref: 2442, numbered: true, damage: 80 },
        ),
      ]
    : []),
  ...after(double),
  fastHeat([s("b+4", "High pickup"), pair, spin]),
  r("Knockdown", [...double, ...tail], glide, { ...wiki, reset: "Glide kick" }),
];
const launch = [s("ws1+2", "Rising pickup"), pair, spin];
const fromRise = (ws = false) => [
  r(
    "Glide kick",
    [...launch, ...tail],
    "Tap down then release for the rising pickup. " + glide,
    { ...wiki, reset: "Glide kick" },
  ),
  r(
    "Damage",
    [
      ...(ws ? [s("ws1+2", "Step left → rise"), pair, spin] : launch),
      ...sideTail,
    ],
    (ws ? "Step left before the rising punch. " : "") + sideTip,
    { ...full, damage: ws ? 85 : undefined, ref: ws ? "field" : "guide" },
  ),
  ...(ws
    ? [
        r(
          "Wall carry",
          [...launch, left, send],
          "After the flip, dash and step left. Choose the shorter kick string as soon as you see the wall.",
          { numbered: true, wall: 0, damage: 81 },
        ),
      ]
    : []),
  fastHeat(launch),
];
const twin = (ws = false) => {
  const pre = [
    iws,
    s("b+2,4", "Change to kick"),
    burst,
    s("SS.4,1", "Step → 4,1"),
  ];
  return [
    r(
      "Rising pickup",
      [iws, pair, s("b+2,2,1+2", "Repeat → finish")],
      "Dash in, tap down and release into 1+2. Repeat the back punch string and add both punches only on the second pass.",
      { numbered: true, ref: "wiki", damage: ws ? 63 : 41 },
    ),
    r(
      "No instant rise",
      [
        s("1,2,4,3", "Stay in place"),
        de,
        s("b+2,2,1+2", "Dash → delay second 2"),
      ],
      "Do the four-hit string in place. Dash electric, chase and delay the second punch so the last hit connects.",
      { numbered: true, damage: ws ? 68 : undefined },
    ),
    r(
      "Keep Heat",
      [...pre, pound],
      "Change the second punch to a kick. Burst there, then step into 4,1. Dash to finish. Keep the Heat bar for wake-up.",
      { numbered: true, damage: ws ? 66 : undefined },
    ),
    r(
      "Burst → Dash",
      [...pre, s("df+1,2~F", "Dash → release df → f", "Heat Dash"), fist],
      "After the rising pickup go to b+2,4. Burst on the kick. Step into 4,1, then dash for the high Heat Dash string.",
      { numbered: true, damage: ws ? 77 : undefined },
    ),
  ];
};
const ch = (id: string, name: string, input: string) =>
  start(
    id,
    name,
    "Counter hit",
    s(input, "CH knockdown"),
    "Confirm the knockdown before entering the dash. Watch the range on a tip hit.",
    [
      r(
        "Ground hit",
        [pedal],
        "Chase immediately. If they tech away after the pedal, realign before running the next mix.",
        { ref: "wiki", reset: "Steel Pedal" },
      ),
    ],
  );
const spinCH = [
  r(
    "Dash pickup",
    [s("df+3,2,1", "Dash → flip", "T!"), ...sideTail],
    "Dash before the kick and complete the three-hit string. " + sideTip,
    full,
  ),
];
const shortHD = [
  r(
    "Ground hit",
    [pedal],
    "The Heat Dash leaves a short follow-up. Take the grounded kick, then approach behind guard.",
    { reset: "Steel Pedal" },
  ),
  r(
    "Damage",
    [fist],
    "Buffer the crouch dash during the run and finish with both punches.",
    { numbered: true },
  ),
];
const longHD = [
  r(
    "Electric pickup",
    [...double, ...sideTail],
    "Heat was spent on the launcher. Return to neutral before the electric. " +
      sideTip,
    full,
  ),
];
export const starters: Starter[] = [
  start(
    "electric",
    "Electric",
    "Launch",
    e,
    "Upright whiff or manual block punish. Press 2 on the exact frame down-forward begins. If the second electric is inconsistent, use the high kick pickup.",
    wind(true),
  ),
  start(
    "wind",
    "Wind God Fist",
    "Launch",
    s("f,n,d,df+2", "Late 2"),
    "A late punch gives the normal uppercut. On hit use the same pickup as electric. On guard the normal version is punishable.",
    wind(),
  ),
  start(
    "split",
    "Left Splits Kick",
    "Launch",
    s("f,F+3", "Wavedash mid"),
    "Use against crouch or a low guard read. The dash after the launch matters more than the speed of the first punch.",
    [
      r(
        "Damage",
        [de, pair, spin, ...sideTail],
        "Dash electric as they rise. " + sideTip,
        { ...full, damage: 80 },
      ),
      r(
        "No electric",
        [s("db+4", "Dash → low pickup"), pair, spin, ...tail],
        "Close the gap with a dash before the low. " + glide,
        { ...full, damage: 68, reset: "Glide kick" },
      ),
      r(
        "Oki",
        [de, pair, spin, step, e],
        "Replace the long string with an electric after the sidestep punch. Chase the knockdown while watching for a delayed rise.",
        { numbered: true, ref: "guide", reset: "Electric ender" },
      ),
      ...after([de, pair, spin]),
    ],
  ),
  start(
    "twin",
    "Twin Pistons",
    "Launch",
    s("ws1,2", "i13 rising", "T!"),
    "Launch a −13 low or a ducked high. The second punch spends Tornado. Go straight to the pickup.",
    twin(true),
  ),
  start(
    "fist",
    "Demon God Fist",
    "Launch",
    s("ws2", "i16 rising"),
    "Save Tornado on a big stagger. If you only have 13–15 frames, choose Twin Pistons.",
    fromRise(true),
  ),
  start(
    "highkick",
    "Slaughter High Kick",
    "Launch",
    s("df+1,4", "i15 knockdown"),
    "No electric needed. Take the grounded follow-up on the knockdown.",
    [
      r(
        "Stomp",
        [s("OTG.d+3+4", "Dash → stomp")],
        "Dash close enough for the stomp before they can recover.",
        { damage: 51 },
      ),
      r("Oki", [pedal], "Chase with the longer kick for wake-up pressure.", {
        ref: "guide",
        reset: "Steel Pedal",
      }),
    ],
  ),
  start(
    "abolish",
    "Abolishing Fist",
    "Counter hit",
    s("df+2", "CH crumple"),
    "The homing mid only launches on counter hit. On normal hit you get +5. Use the crouch dash punch route before attempting the perfect electric.",
    [
      r(
        "Crumple pickup",
        [early, s("1,2,4,3", "Stay in place"), pound],
        "Flip with both punches. Stay still for the four-hit string and only dash after the last kick.",
        { numbered: true, damage: 81 },
      ),
      r("Simple", [...simple, ...tail], glide, { ...full, damage: 69 }),
      r(
        "Burst finish",
        [...simple, s("2+3", "Dash → Burst", "Heat Burst"), pair, wall],
        "After the three-hit string and flip, dash into Burst. The double punch sets up the jumping kick finish on open ground.",
        { numbered: true, damage: 85, ref: 2623 },
      ),
      r(
        "Perfect electric",
        [pe, ...double, ...tail],
        "One frame forward, one neutral, then df and 2 together at the first opportunity. A clean launch lets you add a second electric. " +
          glide,
        { ...wiki, damage: 100 },
      ),
      r(
        "Keep Heat",
        [
          early,
          s("1,2,4,3", "Stay in place"),
          burst,
          s("SS.4,1", "Step → 4,1"),
          pound,
        ],
        "The first punch pair already used Tornado. Burst after the last kick. Step before 4,1, then dash into the finish.",
        { numbered: true, damage: 85 },
      ),
    ],
  ),
  start(
    "crush",
    "High crush low",
    "Counter hit",
    s("d+1+2", "CH low"),
    "Rise straight out of the low. On normal hit stay crouched and use the pressure options.",
    fromRise(),
  ),
  start(
    "pedal",
    "Steel Pedal",
    "Counter hit",
    s("f,F+4", "CH wake-up"),
    "Look for the float when the pedal catches a get-up attack. Grounded contact alone gives no juggle.",
    [
      r(
        "Quick spin",
        [triple, ...tail],
        "Take the flip immediately. " + glide,
        wiki,
      ),
      r(
        "Electric pickup",
        [...double, ...tail],
        "Electric before the double punch. Keep the last dash short. " + glide,
        { ...full, damage: 77 },
      ),
    ],
  ),
  start(
    "two",
    "Second punch",
    "Counter hit",
    s("2,2", "CH second 2", undefined, 1),
    "Dash when the second punch catches a challenge.",
    [
      ...spinCH,
      r(
        "Short",
        [triple, s("df+3,2,1", "Repeat to finish")],
        "Use the same string twice and spend the flip on the first pass.",
        { numbered: true, ref: "wiki" },
      ),
    ],
  ),
  start(
    "ss",
    "Shattered Spine",
    "Counter hit",
    s("SS.3", "CH after step"),
    "The side angle decides whether the dash pickup reaches. Adjust before starting the string.",
    spinCH,
  ),
  start(
    "string",
    "Last kick",
    "Counter hit",
    s("1,2,4,3", "CH final 3", undefined, 1),
    "The last kick must counter hit. Take a tiny step to line up the punches.",
    [
      r(
        "Electric pickup",
        [s("f,n,d,df:2", "Microstep → electric"), pair, spin, ...tail],
        "Step before the electric so the flip connects. " + glide,
        wiki,
      ),
    ],
  ),
  ch("back", "Backswing", "db+2"),
  ch("heel", "Right Splits Kick", "f+4"),
  ch("four", "Standing kick", "4"),
  ch("last", "Glide string", "3,1,4"),
  start(
    "rising",
    "Rising check",
    "Counter hit",
    s("ws1+2", "CH rising mid"),
    "Use the kick if they fall far away. At close range take the sweep for more damage.",
    [
      r("Ground hit", [pedal], "Dash into the grounded kick as they fall.", {
        ref: "wiki",
        reset: "Steel Pedal",
      }),
      r(
        "Sweep",
        [s("f,n,d,DF+4,4", "Close only")],
        "Use only when the low kick reaches cleanly. Start the dash on recovery.",
        { damage: 53 },
      ),
    ],
  ),
  start(
    "heatTwin",
    "Twin Pistons",
    "Heat",
    s("ws1,2", "i13 rising", "T!"),
    "Use this if you already have Heat before the low block. Dash on the high punch after the pickup.",
    [
      r(
        "Already in Heat",
        [iws, pair, hd, ...tail],
        "You have Heat on entry. Use the double punch, hold forward on the engager and finish from the glide.",
        { numbered: true, ref: "wiki", reset: "Glide kick" },
      ),
    ],
  ),
  start(
    "twister",
    "Devil Twister",
    "Heat",
    s("DVK.SS.2", "Devil only", "Heat only"),
    "Step in Devil form. Use the air laser immediately and watch the Heat gauge before extending.",
    [
      r(
        "Laser",
        [laser, de, spin, ...tail],
        "Dash electric after the airborne laser. " + glide,
        wiki,
      ),
      r(
        "No electric",
        [laser, s("df+1", "Dash → mid"), spin, ...tail],
        "Use one mid as the pickup before repeating it into Tornado.",
        wiki,
      ),
      r(
        "Heat Dash",
        [
          laser,
          de,
          spin,
          s("b+3,1", "Carry pair"),
          s("f,F+2~F", "Hold forward", "Heat Dash"),
          ...tail,
        ],
        "If enough Heat remains after the laser, add the two-hit carry before dashing through Devil Fist.",
        { numbered: true, ref: "wiki" },
      ),
    ],
  ),
  start(
    "hook",
    "Slaughter Hook",
    "Heat",
    s("df+1,2~F", "Hold forward", "Heat Dash"),
    "Release df for the high punch. On a hit, dash through for the full launch.",
    longHD,
  ),
  start(
    "smash",
    "Goutsuiken",
    "Heat",
    s("db+1,2~F", "Hold forward", "Heat Dash", 3),
    "Short follow-up from a confirmed −13 punish in Heat.",
    shortHD,
  ),
  start(
    "evade",
    "Evading punch",
    "Heat",
    s("b+1+2~F", "Hold forward", "Heat Dash"),
    "Spend Heat on a confirmed evasive counter.",
    shortHD,
  ),
  start(
    "homing",
    "Flash Tornado",
    "Heat",
    s("b+4~F", "Hold forward", "Heat Dash"),
    "Use the homing high to catch a step. The Heat Dash gives a knockdown, so keep the follow-up short.",
    shortHD,
  ),
  start(
    "perfect",
    "Perfect punish",
    "Special",
    pe,
    "Standing −13 only with a perfect input. Forward on the first free frame, one neutral frame, then df and 2 together. Skip down. Use db+1,2 if the window is uncertain.",
    wind(),
  ),
  start(
    "parry",
    "Low parry",
    "Special",
    s("df", "Parry", "T!", 0),
    "Same pickup as Twin Pistons. The parry has used Tornado and adds no hit to the count.",
    twin(),
  ),
  start(
    "slide",
    "Blocked slide",
    "Special",
    s("ws4", "Airborne punish"),
    "Use the first rising kick only if the slide leaves them floating. Stop before the second kick.",
    [
      r(
        "Float",
        [pair, spin, ...sideTail],
        "Take the two punches before the flip. " + sideTip,
        { ...full, damage: 52 },
      ),
    ],
  ),
];
export const walls: Route[] = [
  r(
    "Clean splat",
    [wall],
    "Tornado already spent. Get close and start the jumping kick string before they slide. Complete both punches.",
    { ref: "wiki" },
  ),
  r(
    "Close & square",
    [s("df+1,4", "Mid → high"), s("1+2", "Double mid")],
    "Use the high kick while they are upright. At a shallow angle take the single wall string instead.",
    { ref: "wiki" },
  ),
  r(
    "Arriving late",
    [s("b+2,4", "Reach with the kick"), s("df+2", "Final mid")],
    "If the carry leaves you far away, reach with the pair as you arrive and catch the slide with one mid.",
  ),
  r(
    "Flip available",
    [spin, wall],
    "Raw splat from a wall punish. Keep down-forward held for the flip. Step in if necessary for the full wall string.",
    { ref: "guide" },
  ),
  r(
    "Fresh & high",
    [early, wall],
    "A high splat gives time for the crouch dash mid to flip. If they have started sliding, use the faster down-forward pair.",
  ),
  r(
    "Side wall",
    [s("SS.4,1", "Step towards wall"), send],
    "Use the sidestep elbow to peel them off the wall. Dash after the punch and use the kick if they come back in front.",
  ),
  r(
    "Heat active",
    [
      s("b+2,4", "Mid → kick"),
      s("db+1,2~F", "Hold forward", "Heat Dash", 3),
      s("1,2,4", "Jab string"),
    ],
    "Use on a clean carry splat with Heat still active. Commit the dash on the second punch. After a mid-combo Heat Dash, stick to the normal wall string.",
    { ref: 2434 },
  ),
  r(
    "Bears only",
    [triple, wall],
    "Spend a fresh Tornado with the three-hit string on Kuma or Panda. For smaller bodies, flip with df+1,df+2.",
  ),
];
export const carry: Distance[] = [
  {
    name: "At wall",
    tip: "Stop here",
    steps: [],
    why: "Once the flip reaches the wall, start the wall string. Omit the sidestep pair entirely.",
    wall: 0,
  },
  {
    name: "Short",
    tip: "Two hits",
    steps: [s("b+3,1", "Kick → jab")],
    why: "When the wall is just behind the flip, use a short pair. Stop at the first wall spark.",
    wall: 0,
  },
  {
    name: "Medium",
    tip: "Step pair",
    steps: [step],
    why: "Dash to the flip and step right. If the elbow sticks them, run in for the wall combo. Leave out the long finisher.",
    wall: 0,
  },
  {
    name: "Long",
    tip: "Add the kick",
    steps: [step, send],
    why: "After the step pair, dash again for the two-hit splat. Use the reaching wall finish if the second dash leaves you behind.",
    wall: 2,
  },
  {
    name: "Burst",
    tip: "Extra reach",
    steps: [step, burst, left],
    why: "On a long electric carry, spend Burst after the right-step pair. Dash and step left for the next pair. Stop on the splat and keep Heat if you can reach the wall.",
    wall: 0,
  },
];
