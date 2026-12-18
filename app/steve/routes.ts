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
  field: "https://note.com/alriw/n/n3272a677184b",
  wiki: "https://wavu.wiki/t/Steve_combos",
  guide: "https://tekkendocs.com/t8/steve/guide",
  frames: "https://okizeme.gg/database/steve",
};
const duck = s("f+3", "Duck in", "Stance", 0),
  long = s("f+3", "Hold 3 for EXD", "Stance", 0),
  cancel = s("db,n", "Cancel duck", "Cancel", 0),
  fox = s("DCK.1", "Punch from duck"),
  extended = s("EXD.1", "Wait for deep duck"),
  punisher = s("DCK.f+2", "Forward punch"),
  bounty = s("ub+2", "Enter Lion Heart"),
  hook = s("df+1,2~1", "Slide 2 into 1"),
  flk = s("df+1,2~1~B", "Slide → hold back"),
  pair = s("f+2,2", "Lion Heart entry"),
  flip = s("LNH.2", "Flip", "T!"),
  dashWeave = s("LWV.1,2", "Dash → 3 → 1,2"),
  end = s("LNH.2", "Finish on 2"),
  fang = s("1+2", "Dash → Sonic Fang", undefined, 2),
  jab = s("FLK.1", "Flicker jab"),
  weave = s("LWV.1,1", "3 → double body"),
  burst = s("2+3", "Burst on contact", "Heat Burst"),
  hd = s("1+2~F", "Hold forward", "Heat Dash", 2),
  run = s("f,f,F+2", "Buffer the run"),
  rage = s("R.df+1+2", "Cash out", "Rage Art"),
  gatling = s("DCK.1+2,1+2,1+2,1+2", "Both fists ×4", undefined, 8),
  rise = s("WS.1", "Rise with 1"),
  easy = [duck, fox, hook, pair, flip],
  lift = [bounty, ...easy],
  short = [hook, s("f+2,1", "Body → hook"), pair, flip],
  finish = [dashWeave, end],
  carryTail = [dashWeave, duck, fox],
  loop = [flk, duck, cancel, rise, pair, flip],
  charged = [long, extended, flk, jab, pair, flip],
  triple = [duck, punisher, duck, fox];
const full = { numbered: true, carry: true },
  wiki = { ...full, ref: "wiki" };
const timing =
  "Slide the second punch into 1 without pausing. After the flip, dash, tap 3 for left weave and press 1,2. Finish with 2 from Lion Heart.";
const cancelTip =
  "Hold back on the hook for Flicker. Duck with f+3, tap down-back and release to neutral. Press 1 as Steve rises.";
const spend = (pre: Step[]) => [
  r(
    "Burst → Dash",
    [...pre, duck, punisher, burst, hd, run],
    "After the flip, enter Ducking and hit forward 2. Burst on that hit. Hold forward through Sonic Fang, then buffer the running punch during the dash.",
    { numbered: true },
  ),
  r(
    "Rage Art",
    [...pre, s("ub+2~B", "Cancel Lion Heart"), rage],
    "After the flip, hold back on the high to stay out of Lion Heart. Spend Rage before they land.",
    { numbered: true },
  ),
];
const normal = (damage?: number) => [
  r(
    "Weave finish",
    [...lift, ...finish],
    "Cancel Bounty Hunter into Ducking immediately. " + timing,
    { ...full, damage },
  ),
  r(
    "Short finish",
    [...lift, s("b+1+2", "Dash → Fox Fury")],
    "Use the two-hit mid-high instead of a weave when you are late on the dash.",
    { ref: "guide", numbered: true, wall: 1 },
  ),
  r(
    "Wall carry",
    [...lift, ...carryTail],
    "After the weave pair cancel Lion Heart with f+3. Finish with the ducking mid. Stop if the pair already splats.",
    { ...wiki, wall: 0 },
  ),
  ...spend(lift),
];
const chHooks = (input: string, id: string, name: string) =>
  start(
    id,
    name,
    "Counter hit",
    s(input, "CH last punch", undefined, 1),
    "Watch the final hook. If it hits normally, stay in pressure. On a counter hit chase the falling body.",
    [
      r("Quick pickup", [...easy, ...finish], timing, full),
      r(
        "More damage",
        [weave, s("df+1,2~1", "Dash → slide"), pair, flip, ...finish],
        "Enter weave immediately. You need a dash after the second body punch before the sliding hook.",
        full,
      ),
    ],
  );
const instant = (parry: boolean) => [
  r(
    "No second flip",
    [...triple, hook, pair, end],
    "Tornado is already used. Enter a second duck straight after the high. The last Lion Heart punch ends the juggle.",
    { numbered: true, damage: parry ? undefined : 67 },
  ),
  r(
    "Wall carry",
    [...triple, flk, ...triple],
    "Hold back on the hook. Enter a second duck sequence from Flicker and stop when they stick.",
    { numbered: true, wall: 0 },
  ),
  r(
    "Oki",
    [
      ...triple,
      s("df+1", "Single mid"),
      s("f+2,1~B", "Hold back"),
      jab,
      s("3+4", "Spin", "Stance", 0),
      s("ALB.2", "Turn punch"),
    ],
    "Take only the single mid before the body string. Enter Albatross from the Flicker jab to send them down in front.",
    { numbered: true, reset: "Turn punch", ref: "wiki" },
  ),
  r(
    "Burst → Dash",
    [
      ...triple,
      flk,
      ...triple,
      burst,
      s("H.df+3+4", "Heat duck", "Stance", 0),
      extended,
      s("d,df,f+1~F", "Hold forward", "Heat Dash"),
      run,
    ],
    "Burst after the second duck sequence. Use the Heat shortcut to extended duck and press 1. Dash through Rocket Launcher and buffer the running punch.",
    { numbered: true },
  ),
];
const ground = r(
  "Ground hit",
  [s("f,F+2", "Beat Down")],
  "Start the dash as soon as you confirm the knockdown. Recheck the distance before starting another duck.",
  { ref: "wiki", reset: "Beat Down" },
);
const sonic = r(
  "Engage Heat",
  [s("1+2", "Sonic Fang")],
  "Use both punches immediately while they are stunned. Take the Heat run-in if available.",
  { ref: "wiki" },
);
const lowCheck = [
  r(
    "Direct pickup",
    [...short, fang],
    "Keep the two middle strings distinct. Press 1 after the first forward 2, then use 2 after the second.",
    wiki,
  ),
  r(
    "Damage",
    [
      s("LWV.1,1", "Dash → 3 → 1,1"),
      s("df+1,2~1", "Dash again → slide"),
      pair,
      flip,
      ...finish,
    ],
    "Use a dash on both sides of the weave. On an awkward angle take the short finish instead.",
    full,
  ),
];
const heatLaunch = [
  r(
    "Dash launch",
    [...lift, ...finish],
    "Heat has already been spent. Use the high into duck as soon as Steve reaches them. " +
      timing,
    { numbered: true },
  ),
];
const heatShort = [
  r(
    "Running finish",
    [run],
    "The Dash leaves a short knockdown. Buffer the running punch and watch for the wall.",
    { numbered: true, wall: 1 },
  ),
];
export const starters: Starter[] = [
  start(
    "hook",
    "Quick Hook",
    "Counter hit",
    s("b+1~B", "CH → hold back"),
    "Hold back into Flicker. Confirm the crumple before extending the duck. On a regular hit, stay in Flicker at +10. On guard you are −1.",
    [
      r(
        "Damage",
        [...charged, ...finish],
        "Hold 3 until Steve dips into extended duck. Use the extra Flicker jab only after the slide into back. " +
          timing,
        { ...full, damage: 72 },
      ),
      r(
        "Reliable",
        [long, extended, hook, pair, flip, ...finish],
        "Skip the Flicker jab. Go straight from the sliding hook into the two mids and the flip.",
        wiki,
      ),
      r(
        "Short finish",
        [...easy, fang],
        "Duck straight into 1. Skip the extended duck and end with Sonic Fang if the weave dash is late.",
        { ...full, ref: "guide" },
      ),
      r(
        "Duck cancel",
        [long, extended, ...loop, ...finish],
        cancelTip + " Return to forward 2,2 after the standing jab.",
        wiki,
      ),
      r(
        "Wall carry",
        [...charged, ...carryTail],
        "Dash after Tornado and enter weave. Replace the final Lion Heart punch with a ducking 1 for distance.",
        wiki,
      ),
      ...spend(charged),
      r(
        "Early Burst",
        [
          long,
          extended,
          flk,
          ...triple,
          burst,
          s("H.df+3+4", "Heat duck", "Stance", 0),
          extended,
          bounty,
          flip,
          s("b+1,2", "Dash → splat"),
        ],
        "Burst after Ducking 1, before Tornado. Use the special duck to pick up, then flip with Bounty Hunter into Lion Heart 2. Keep Heat for the next exchange.",
        { numbered: true, damage: 70, wall: 0 },
      ),
    ],
  ),
  start(
    "fly",
    "Fly Swatter",
    "Counter hit",
    s("FLK.2", "CH from Flicker"),
    "Normal hit floors them. On the higher counter-hit bounce use the juggle.",
    [
      ...lowCheck,
      r(
        "Short finish",
        [...easy, fang],
        "Duck in, complete the two mids and use Sonic Fang after the flip.",
        { ...full, ref: "guide" },
      ),
    ],
  ),
  start(
    "psych",
    "Psyche-out Hook",
    "Counter hit",
    s("df+1,2~1", "CH hook", undefined, 1),
    "The feinted high has to catch a button. On a duck read stop after the opening mid.",
    [
      r(
        "Straight pickup",
        [...short, ...finish],
        "Repeat the hook immediately, then use the body blow into jab before the flip.",
        { ...full, damage: 77 },
      ),
      r(
        "Weave pickup",
        [weave, s("df+1,2~1", "Dash → slide"), pair, flip, ...finish],
        "When aligned, tap 3 immediately. Use a small step left first if the double body shot misses.",
        { ...full, damage: 82 },
      ),
    ],
  ),
  start(
    "crescent",
    "Crescent Hook",
    "Counter hit",
    s("df+2", "Buffer duck"),
    "Enter Ducking on the mid. Check for the counter hit before you finish. A regular hit gives pressure.",
    [
      r(
        "Gatling",
        [duck, gatling],
        "Rapidly press both punches four times on confirmation. A blocked final pair is −12.",
        { damage: 42, ref: "wiki" },
      ),
      r(
        "Duck cancel",
        [duck, cancel, s("WS.1,2", "Rise → Wildman")],
        "Tap down-back in the duck and let go. Finish both rising punches without delay.",
        { damage: 44, ref: "wiki" },
      ),
      r(
        "Lion Heart",
        [duck, cancel, s("WS.2,2", "Rise → Lion Heart")],
        "Tight confirm. Use both 2s to enter Lion Heart and make a guard read.",
        { ref: "wiki" },
      ),
    ],
  ),
  ...[
    ["d+2,1,2", "wild", "Wildman string"],
    ["b+1,2~1", "swindle", "Swindler"],
    ["ub+2~1", "feint", "Bounty feint"],
    ["LWV.1,2~1", "left", "Left weave hook"],
    ["RWV.1,2~1", "right", "Right weave hook"],
    ["PAB.1,2,1", "albion", "Albion"],
  ].map(([input, id, name]) => chHooks(input, id, name)),
  start(
    "spite",
    "Spite Hook",
    "Counter hit",
    s("PAB.2", "CH homing high"),
    "From Peekaboo, confirm the counter stun. Take the duck pickup before trying the cancel.",
    [
      r("Damage", [...easy, ...finish], timing, { ...full, damage: 75 }),
      r("Duck cancel", [duck, fox, ...loop, ...finish], cancelTip, {
        ...full,
        damage: 78,
      }),
    ],
  ),
  start(
    "plow",
    "Knuckle Plow",
    "Counter hit",
    s("PAB.d+2", "CH low"),
    "Use the crouching recovery. The normal hit gives +7 instead of the bounce.",
    [
      r("Rising pickup", [rise, hook, pair, flip, ...finish], timing, {
        ...full,
        damage: 80,
      }),
      r("Duck cancel", [rise, ...loop, ...finish], cancelTip, {
        ...full,
        damage: 83,
      }),
    ],
  ),
  start(
    "power",
    "Ducking high",
    "Counter hit",
    s("DCK.f+2", "CH from short duck"),
    "The short duck version needs counter hit. A fully extended duck can launch with the same punch on normal hit.",
    [
      r(
        "Weave pickup",
        [weave, s("df+1,2~1", "Dash → slide"), pair, flip, ...finish],
        "Tap 3 as they fall. Dash for the sliding hook before entering Lion Heart.",
        wiki,
      ),
    ],
  ),
  start(
    "upper",
    "Dreadnought",
    "Launch",
    s("u+2", "i17 standing"),
    "Use straight up. Up-forward gives the slower hammer. In a tighter window take Shotgun or Sonic Fang.",
    normal(71),
  ),
  start(
    "fc",
    "Finishing Blow",
    "Launch",
    s("FC.df+2", "i16 from crouch"),
    "Stay crouched after a stagger or a long high whiff. The first punch launches without spending Tornado on a grounded target.",
    normal(77),
  ),
  start(
    "hammer",
    "Burst Hammer",
    "Launch",
    s("uf+2", "Slow low crush"),
    "On a low read or a huge recovery, take the full pickup. A blocked hammer is −14.",
    normal(77),
  ),
  start(
    "peek",
    "Peekaboo upper",
    "Launch",
    s("PAB.uf+2", "From Peekaboo"),
    "Launch from Peekaboo after they miss. Entry into the stance adds time.",
    normal(),
  ),
  start(
    "sky",
    "Skyscraper",
    "Launch",
    s("DCK.2", "Short duck"),
    "Release the forward direction for 2. Holding forward gives the high.",
    [
      r(
        "Double duck",
        [...triple, hook, pair, flip, ...finish],
        "After the launch re-enter duck. Press forward 2, then duck straight into 1.",
        { ...full, damage: 75 },
      ),
      r("Weave finish", [...lift, ...finish], timing, { ...full, damage: 72 }),
    ],
  ),
  start(
    "elbow",
    "Cutting Elbow",
    "Launch",
    s("PAB.df+2", "From Peekaboo"),
    "Use the mid in stance. Pick up while still in Peekaboo.",
    [
      r(
        "Nimrod",
        [
          s("PAB.f+1+2", "Both fists", undefined, 2),
          s("b+1,2~B", "Hold back"),
          pair,
          flip,
          ...finish,
        ],
        "Use the double high before cancelling Lion Heart with back. Then enter Lion Heart again through the two mids.",
        { ...wiki, damage: 72 },
      ),
      r(
        "Short finish",
        [s("PAB.f+1+2", "Both fists", undefined, 2), pair, flip, fang],
        "Skip Quick Draw if they are drifting away.",
        { ref: "guide", numbered: true },
      ),
    ],
  ),
  start(
    "sway",
    "Snake Charmer",
    "Launch",
    s("SWY.2", "Back sway"),
    "Use after a confirmed miss. The swing is −18 if guarded.",
    [
      r(
        "Flicker flip",
        [
          hook,
          s("f+2,1~B", "Hold back"),
          s("FLK.b+2", "Flip", "T!"),
          ...finish,
        ],
        "After the hook, take the body punch into Flicker. Flip from stance and dash into the weave.",
        wiki,
      ),
    ],
  ),
  start(
    "deep",
    "Power Punisher",
    "Launch",
    s("EXD.f+2", "Extended duck"),
    "Hold f+3 through the dip and use the high. On block keep +5.",
    [
      r(
        "Re-duck",
        [...easy, ...finish],
        "Cancel to a fresh duck for the first punch. " + timing,
        { ...full, damage: 81 },
      ),
      r(
        "Weave pickup",
        [weave, s("df+1,2~1", "Dash → slide"), pair, flip, ...finish],
        "Use the double body pickup instead of ducking again.",
        wiki,
      ),
    ],
  ),
  start(
    "lion",
    "Bloodhound",
    "Launch",
    s("LNH.2", "Lion Heart mid", "T!"),
    "The stance mid launches a ducking opponent and spends Tornado. It is −13 on guard.",
    instant(false),
  ),
  start(
    "bomb",
    "Body Bomb",
    "Launch",
    s("b+2", "i17 mid"),
    "At +14 on hit take the guaranteed follow-up instead of attempting a juggle.",
    [
      sonic,
      r(
        "Damage",
        [s("f+3+4", "Peekaboo", "Stance", 0), s("PAB.f+1+2", "Nimrod")],
        "Enter Peekaboo instantly. Use Sonic Fang when late or outside jab range.",
        { ref: "wiki", damage: 55 },
      ),
    ],
  ),
  start(
    "club",
    "Billy Club",
    "Launch",
    s("SWY.1", "Sway into mid"),
    "Hit confirm the stun before spending the follow-up.",
    [
      sonic,
      r(
        "Flicker cancel",
        [
          s("b+3+4", "Flicker", "Stance", 0),
          cancel,
          s("WS.1,2", "Rise → two mids"),
        ],
        "Enter Flicker, tap down-back and release immediately. Take both punches on the rise.",
        { ref: "wiki" },
      ),
    ],
  ),
  start(
    "fox",
    "Fox Hunt",
    "Launch",
    s("DCK.1", "Normal hit"),
    "On a grounded normal hit take the chase.",
    [ground],
  ),
  start(
    "armor",
    "British Lancer",
    "Launch",
    s("FLK.b+2", "Flicker armour"),
    "Check for the knockdown before chasing. This is high.",
    [ground],
  ),
  start(
    "hunt",
    "Bounty Hunter",
    "Launch",
    s("ub+2", "Homing high"),
    "On a clean hit you can enter Lion Heart or cancel with back.",
    [
      r(
        "Engage Heat",
        [s("LNH.1", "Immediate mid")],
        "Let the stance happen and press 1 for the Heat Engager.",
        { ref: "wiki" },
      ),
      r(
        "Cancel to Fang",
        [s("1+2", "Sonic Fang")],
        "Hold back on the high, then input Sonic Fang immediately.",
        { ref: "wiki", opener: s("ub+2~B", "Hold back") },
      ),
    ],
  ),
  start(
    "eraser",
    "Running mid",
    "Heat",
    s("f,f,F+2~F", "Hold forward", "Heat Dash"),
    "Spend the Dash on hit for a full launch.",
    heatLaunch,
  ),
  start(
    "rocket",
    "Rocket Launcher",
    "Heat",
    s("d,df,f+1~F", "Hold forward", "Heat Dash"),
    "Enter the quarter circle before holding forward on the punch.",
    heatLaunch,
  ),
  start(
    "turn",
    "Cyclone Punch",
    "Heat",
    s("ALB.2~F", "Hold forward", "Heat Dash"),
    "After the spin lands, keep forward held to dash.",
    heatLaunch,
  ),
  start(
    "fang",
    "Sonic Fang",
    "Heat",
    s("1+2~F", "Both hits", "Heat Dash", 2),
    "Use at −14 in Heat. This is the short knockdown conversion.",
    heatShort,
  ),
  start(
    "vigil",
    "Vigilant Blow",
    "Heat",
    s("LNH.1~F", "Hold forward", "Heat Dash"),
    "Dash through the homing mid on hit.",
    heatShort,
  ),
  start(
    "parry",
    "Low parry",
    "Special",
    s("df", "Parry", "T!", 0),
    "Use the same pickup as Bloodhound. A second flip is unavailable.",
    instant(true),
  ),
  start(
    "slide",
    "Slide float",
    "Special",
    s("WS.1", "Single rising jab"),
    "If the slide leaves them airborne, use one punch. A deep standing stagger gives Finishing Blow instead.",
    [
      r("Duck cancel", [...loop, ...finish], cancelTip, {
        ...full,
        damage: 53,
      }),
    ],
  ),
  start(
    "break",
    "Guard break",
    "Special",
    s("LNH.1+2", "Blocked high", undefined, 0),
    "When the high breaks guard you have 12 frames. Finish during the stagger.",
    [
      r(
        "Damage",
        [s("2,2", "Take the mid")],
        "Choose the stronger pair if the round ends here.",
        { ref: "wiki" },
      ),
      r(
        "Peekaboo",
        [s("2,1~F", "Hold forward")],
        "Give up a little damage for a Peekaboo decision.",
        { ref: "wiki" },
      ),
    ],
  ),
];
const wallBody = s("f+2,1~B", "Hold back"),
  wallJab = s("2,1~B", "Hold back"),
  wallBurst = [burst, weave, hd, duck, gatling];
export const walls: Route[] = [
  r(
    "Clean splat",
    [wallBody, duck, gatling],
    "Hold back during the jab. Cancel Flicker straight into Ducking. Start pressing both punches as Steve leans in. Four presses give eight punches.",
    { ref: "wiki" },
  ),
  r(
    "Late arrival",
    [wallJab, duck, gatling],
    "When the slow body blow will miss, use the faster jab pair into Flicker. If they are already low, take Sonic Fang alone.",
    { ref: "wiki" },
  ),
  r(
    "One hit spent",
    [s("b+1~B", "Hook → Flicker"), duck, gatling],
    "If your carry hit them after the splat, shorten the entry to one hook. Duck straight into the flurry.",
  ),
  r(
    "Low splat",
    [s("1+2", "Sonic Fang")],
    "Take both punches immediately when there is no time for a stance transition.",
    { ref: "wiki" },
  ),
  r(
    "Heat active",
    [
      s("PAB.uf+2", "f+3+4 → upper", "T!"),
      s("2", "Single jab"),
      weave,
      hd,
      s("2,2", "Quick pair"),
    ],
    "Fresh high splat with Heat running and Tornado available. Enter Peekaboo first. After the flip use one jab, weave left and dash through Sonic Fang. Skip this if Tornado is spent.",
  ),
  r(
    "Flip available",
    [
      s("b+3+4", "Flicker", "Stance", 0),
      s("FLK.1,2", "Flip", "T!"),
      wallJab,
      duck,
      gatling,
    ],
    "Raw wall splat. Enter Flicker manually for the flip. Use the fast pair to get back to Flicker and finish with the duck flurry.",
  ),
  r(
    "Burst ready",
    wallBurst,
    "Tornado spent but Heat unactivated. Burst on a clean splat, left weave into the double mid and hold forward on Sonic Fang. Duck into the flurry from the Dash.",
  ),
  r(
    "Large bodies",
    [flk, s("FLK.1,1,1,2", "Three jabs → 2")],
    "Use the extended Flicker string only on a big, square target. Change to the shorter duck flurry on a side splat.",
  ),
];
export const carry: Distance[] = [
  {
    name: "At wall",
    tip: "Stop",
    steps: [],
    why: "If the flip leaves them on the wall, skip the weave and start the wall combo. Check whether a stray hit used a wall count.",
    wall: 0,
  },
  {
    name: "Short",
    tip: "Duck mid",
    steps: [duck, fox],
    why: "Catch the body with the first ducking mid. Run up behind the splat.",
    wall: 0,
  },
  {
    name: "Medium",
    tip: "Sonic Fang",
    steps: [fang],
    why: "When the mid pair will carry, stop here. If they stick on the first hit and take the next on the wall, shorten.",
    wall: 2,
  },
  {
    name: "Long",
    tip: "Weave → duck",
    steps: carryTail,
    why: "Dash, weave left and use the jab pair. Only add the ducking punch when the wall is still behind them.",
    wall: 1,
  },
  {
    name: "Burst",
    tip: "Extra distance",
    steps: [duck, punisher, burst, hd, run],
    why: "Use the forward high after the flip, Burst and dash through Sonic Fang. If Burst reaches the wall, switch to the regular wall string. The running punch uses the long gap.",
    wall: 1,
  },
];
