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
  field: "https://note.com/alriw/n/n03f8bef97d0f",
  wiki: "https://wavu.wiki/t/Feng_combos",
  guide: "https://tekkendocs.com/t8/feng/guide",
  frames: "https://okizeme.gg/database/feng",
};
const spin = s("CD.2", "Slide punch", "T!"),
  knee = s("b+3~DF", "Hold into CD"),
  tap = s("1", "Jab"),
  delayed = s("f,F+4,3", "Delay the 3"),
  side = s("uf+3", "Dash → kick"),
  twin = s("df+4,3", "Long splat"),
  cross = s("3,1+2", "Dash → finish"),
  shoulder = s("b+1+2", "Shoulder"),
  crush = s("df+4,2,1+2", "String", "T!"),
  burst = s("2+3", "Catch the float", "Heat Burst"),
  hd = s("b+1+2~F", "Hold forward", "Heat Dash"),
  stomp = s("f,F+3", "Stomp"),
  heatSpike = s("H.b+4,3+4", "Knee → spike", "Heat only"),
  backKick = s("BT.3", "Back turn"),
  sweep = s("BT.d+3", "Low finish"),
  wallKicks = s("f+3,4", "Send to wall"),
  chain = s("db+1,2,4", "Wall string"),
  rage = s("R.df+1+2", "Cash out", "Rage Art");
const usual = [s("df+1", "Pick up"), delayed, tap, knee, spin];
const early = [side, delayed],
  turn = s("f+3,2", "Knee → high");
const delayTip =
  "Tap the second kick late enough for the powered hit. Hold down-forward during the knee, then press 2 from Lingering Shadow.";
const main = (opening: Step[] = usual) => [
  r(
    "Open floor",
    [...opening, side, cross],
    delayTip +
      " Dash deep for the final two hits. If the jab is off axis, shorten to a direct spin string.",
    { numbered: true, carry: true, ref: "guide" },
  ),
  r(
    "Wall carry",
    [...opening, side, twin],
    "After Tornado, dash into the side kick. Use the long mid-high to splat. If the wall is already behind their feet, cut the ender and take the wall string.",
    { numbered: true, carry: true, wall: 0 },
  ),
  r(
    "Burst → Dash",
    [...opening, side, burst, side, hd, stomp],
    "Burst immediately after the first post-Tornado kick. Dash into another kick, hold forward on shoulder and buffer the stomp during Heat Dash. This spends both resources.",
    { numbered: true, wall: 0 },
  ),
  r(
    "Rage Art",
    [...opening, side, rage],
    "Save Burst. Cancel the usual dash ender and take Rage Art directly after the kick.",
    { numbered: true },
  ),
];
const reliable = r(
  "Short route",
  [s("df+1", "Lift"), twin, crush, side, cross],
  "Skip the delayed kick and stance transition. Finish both strings, chase the spin and dash again if the last punch would fall short.",
  { ref: "guide", numbered: true, carry: true },
);
const used = () => [
  r(
    "Open floor",
    [...early, tap, s("db+1,2,4", "Dash → string")],
    "Tornado is gone. Let the first kick send them out, then dash and delay the follow-up 3. If the first hit of the dash kick passes underneath, start it later.",
    { ref: "field", numbered: true },
  ),
  r(
    "Oki",
    [...early, s("3,3", "Leave close")],
    "Trade the jab and long ender for a timed stomp. Start the dash as the pair recovers. The opponent’s landing is your cue.",
    { ref: "wiki", reset: "After 3,3" },
  ),
  r(
    "Burst → Dash",
    [...early, s("3,3", "Two kicks"), burst, side, hd, stomp],
    "Burst after the pair, before they land. Use the second uf+3 to line up the shoulder and hold forward for the dash.",
    { numbered: true },
  ),
  r(
    "Keep Heat",
    [...early, s("3,3", "Two kicks"), burst, side, heatSpike, backKick],
    "Burst after 3,3 and dash again after the side kick. Finish the Heat extension in back turn with the standing stomp. At a wall use the low finish instead.",
    { numbered: true },
  ),
];
const short = (why: string) => [
  r("Shoulder", [shoulder], why, { ref: "guide" }),
];
const fullDash = () => [
  r(
    "Full juggle",
    [side, delayed, tap, knee, spin, side, cross],
    "Hold forward on the engager in active Heat. Start the kick as the dash ends. Delay the second kick and jab once before the knee.",
    { numbered: true, carry: true },
  ),
];
const shortDash = () => [
  r(
    "Damage",
    [stomp],
    "The dash leaves them grounded. Buffer the forward inputs and time the stomp as they land.",
  ),
  r(
    "Fast finish",
    [shoulder],
    "Use the immediate shoulder if you are close. This dash does not give you time for the full airborne pickup.",
  ),
];
const chainCH = [s("df+4,3", "Float"), tap, knee, spin, side, twin];
const common = [...main(), reliable];
export const starters: Starter[] = [
  start(
    "hop",
    "Soaring Eagle",
    "Launch",
    s("uf+4", "Lift"),
    "i15 · close standing punish",
    [
      ...main(),
      r(
        "72 · compact",
        [twin, crush, side, cross],
        "Skip the df+1 pickup. Tornado is the shoulder on hit six. Dash into uf+3 and finish without spending Heat.",
        { damage: 72, ref: 2641, numbered: true, carry: true },
      ),
    ],
  ),
  start(
    "rising",
    "Bow Kick",
    "Launch",
    s("ws3", "Rise"),
    "i15 · blocked low or ducked high",
    common,
  ),
  start(
    "climb",
    "Climbing Dragon",
    "Launch",
    s("f+3,4", "Both kicks"),
    "i21 · long whiff or stagger",
    [
      r(
        "Open floor",
        [turn, crush, side, cross],
        "Use the high second kick for the pickup. Chase the Tornado immediately. Save Heat when the last two hits will kill.",
        { ref: 2639, numbered: true, damage: 79, carry: true },
      ),
      r(
        "92 · Burst → Dash",
        [
          twin,
          crush,
          side,
          burst,
          s("f,F+2~F", "Dash punch", "Heat Dash"),
          shoulder,
        ],
        "Burst after hit eight. Hold forward through the impact of the dash punch. Finish with shoulder as the dash ends.",
        { ref: 2643, numbered: true, damage: 92 },
      ),
      r(
        "Break the wall",
        [turn, crush, side, burst, s("f+2,1,2", "Break")],
        "Burst after the side kick. Use all three mids if the last shoulder will reach a breakable wall. Keep Heat after the break.",
        { ref: 2642, numbered: true, damage: 78 },
      ),
      { ...main()[0], label: "Shared pickup" },
      ...main().slice(1, 2),
      reliable,
    ],
  ),
  start(
    "wing",
    "Dash kick",
    "Launch",
    s("f,F+4", "Stop at 4"),
    "First kick hits alone · no extension",
    main(),
  ),
  start(
    "wings",
    "Spreading Wings",
    "Launch",
    s("f,F+4,3", "Both kicks"),
    "Both kicks hit · different height",
    [
      r(
        "Carry",
        [delayed, crush, side, twin],
        "Repeat the dash pair, delaying the 3 on the repeat. Go straight into the Tornado string and use the long kick pair to reach the wall.",
        { numbered: true, carry: true, damage: 71, wall: 0 },
      ),
    ],
  ),
  start(
    "turn",
    "Wheel to BT",
    "Launch",
    s("f+4~B", "Hold back"),
    "High whiff punish · turn away",
    [
      r(
        "Turn left",
        [
          s("df+4,3", "SSL → turn"),
          tap,
          s("b+4,2~DF", "Dash → CD"),
          spin,
          side,
          cross,
        ],
        "Tap left to face them again. Dash after the jab so both hits of the knee string reach before the slide.",
        { damage: 73, numbered: true, carry: true },
      ),
      r(
        "Rise",
        [s("ws1", "Crouch → rise"), delayed, tap, knee, spin, side, cross],
        "Turn by briefly crouching. Take the rising punch as you face forward, then delay the dash pair.",
        { damage: 76, numbered: true },
      ),
    ],
  ),
  start(
    "monkey",
    "Monkey Strike",
    "Launch",
    s("FC.df+2", "Full crouch"),
    "i18 · long low block",
    [
      r(
        "Carry",
        [
          s("uf+3", "Lift"),
          s("b+3", "Knee"),
          tap,
          s("f+4,2", "High → mid", "T!"),
          side,
          twin,
        ],
        "Stay crouched through the punish. The first uf+3 sets up the knee. Spend Tornado on the wheel extension, then chase with a second uf+3.",
        { damage: 69, carry: true, numbered: true, wall: 0 },
      ),
    ],
  ),
  start(
    "lift",
    "Lift Kick",
    "Launch",
    s("df+3", "Lift", "T!"),
    "i18 mid · instant Tornado",
    used(),
  ),
  start(
    "knp",
    "Kenpo kick",
    "Launch",
    s("KNP.3", "Whiff read", "T!"),
    "Deceptive Step · under a missed approach",
    used(),
  ),
  start(
    "slide",
    "Mountain Crusher",
    "Launch",
    s("CD.2", "Slide", "T!"),
    "Lingering Shadow · mid launch",
    used(),
  ),
  start(
    "bt",
    "Reverse sweep",
    "Launch",
    s("BT.d+3", "Clean hit", "T!"),
    "Point blank only · check the launch",
    used(),
  ),
  start(
    "ss",
    "Swift Sweep",
    "Launch",
    s("SS.4", "Clean hit", "T!"),
    "Close step low · a tip hit won’t lift",
    used(),
  ),
  start(
    "db",
    "Mighty Sweep",
    "Launch",
    s("db+4", "Low", "T!"),
    "Slow homing low · normal hit",
    used(),
  ),
  start(
    "palm",
    "Iron Palm",
    "Counter hit",
    s("b+1", "CH only"),
    "i10 · interrupt a high challenge",
    short(
      "Confirm the knockdown before pressing shoulder. On a regular hit, stay at +1. A blocked palm is −12.",
    ),
  ),
  start(
    "elbow",
    "Dash elbow",
    "Counter hit",
    s("CD.1+2", "CH only"),
    "Elbow catches a challenge",
    short(
      "Confirm the counter hit and take the immediate i13 shoulder. A normal hit leaves them crouching at +7 for Feng.",
    ),
  ),
  start(
    "upper",
    "Rising uppercut",
    "Counter hit",
    s("ws2", "CH only", "T!"),
    "i15 · use ws3 to punish a block",
    used(),
  ),
  start(
    "jab",
    "Second punch",
    "Counter hit",
    s("1,1", "Second hit CH"),
    "Last jab catches movement",
    [
      r(
        "Carry",
        [s("df+1", "Dash → lift"), delayed, tap, knee, spin, side, twin],
        "Dash before the first mid. Wait for the powered second kick, then use a single jab into knee and slide.",
        { damage: 76, wall: 0, carry: true },
      ),
    ],
  ),
  start(
    "lowCH",
    "Second low",
    "Counter hit",
    s("db+2,2", "First low CH"),
    "Commit to the second low on a counter",
    [
      r(
        "Carry",
        chainCH,
        "Pick up the falling opponent with the mid-high pair. Use one jab before entering the stance.",
        { damage: 70, wall: 0, carry: true },
      ),
    ],
  ),
  start(
    "hPalm",
    "Heat Palm",
    "Heat",
    s("H.b+1", "Standing hit", "Heat only"),
    "i10 · high knockdown in Heat",
    short(
      "Heat gives the palm its knockdown on normal hit. Take the shoulder immediately. Hold forward only if spending the rest of Heat is worth it.",
    ),
  ),
  start(
    "hd",
    "Exploding Dagger",
    "Heat",
    s("f,F+2~F", "Hold forward", "Heat Dash"),
    "Active Heat · long-range launch",
    fullDash(),
  ),
  start(
    "btHD",
    "Slashing Tiger",
    "Heat",
    s("BT.2~F", "Back turn", "Heat Dash"),
    "Mid covers the reverse sweep duck",
    fullDash(),
  ),
  start(
    "shoulder",
    "Iron Fortress",
    "Heat",
    s("b+1+2~F", "i13 punish", "Heat Dash"),
    "Short grounded follow-up",
    shortDash(),
  ),
  start(
    "wsHD",
    "Rising pair",
    "Heat",
    s("ws1,3~F", "i13 rising", "Heat Dash"),
    "Both hits connect · short follow-up",
    shortDash(),
  ),
  start(
    "parry",
    "Low parry",
    "Special",
    s("df", "Parry", "T!", 0),
    "No extra Tornado · start on the bounce",
    used(),
  ),
  start(
    "side",
    "Side Swipe",
    "Special",
    s("uf+3", "Raw mid"),
    "Grounded normal hit",
    [
      r(
        "Knockdown",
        [s("4~3", "Slide buttons")],
        "Use the sliding kick input as soon as you recover. Do not wait for a dash pickup.",
        { ref: "guide" },
      ),
    ],
  ),
  start(
    "catch",
    "Clouds parry",
    "Special",
    s("STC.P", "Absorb two"),
    "Automatic strike after two absorbed hits",
    [
      r(
        "Carry",
        [delayed, crush, side, wallKicks],
        "Check that the automatic strike actually came out. Delay the second dash kick, spin with the string and push to the wall.",
        { damage: 70, wall: 0 },
      ),
    ],
  ),
  start(
    "cloud",
    "Clouds mid",
    "Special",
    s("STC.1", "Mid hit"),
    "Shifting Clouds · high commitment",
    [
      r(
        "Carry",
        [turn, crush, side, twin],
        "Use the knee into high immediately. A single jab is unnecessary here. The mid opener is −15 on block.",
        { damage: 62, wall: 0 },
      ),
    ],
  ),
  start(
    "sabaki",
    "Iron Shield",
    "Special",
    s("1+2", "Punch parry"),
    "Only after absorbing the punch",
    [
      r(
        "Shoulder",
        [shoulder],
        "The successful punch parry gives enough time for a shoulder. A raw normal hit has a different result.",
      ),
    ],
  ),
];
export const walls: Route[] = [
  r(
    "Regular splat",
    [turn, shoulder],
    "Tornado spent. Start with f+3,2 while the body is upright. Delay the shoulder just enough to hit during the slide.",
    { ref: "wiki" },
  ),
  r(
    "Sliding low",
    [s("df+1", "One mid"), shoulder],
    "Use this when one wall contact has already been used. If they are almost down, skip the mid and take the shoulder.",
  ),
  r(
    "Burst ready",
    [burst, s("df+1", "One mid"), heatSpike, sweep],
    "Spend Burst at the wall before the jab. The Heat extension turns Feng around. Use the LOW back-turn kick on the grounded body.",
    { ref: "wiki" },
  ),
  r(
    "Heat active",
    [s("df+1", "One mid"), heatSpike, sweep],
    "Already in Heat, skip Burst. Use the knee extension immediately after df+1. Keep down held for the back-turn low.",
    { ref: "guide" },
  ),
  r(
    "T! available",
    [s("df+3", "Lift", "T!"), shoulder, chain],
    "On a high, square splat, use the unspent spin first. Stay close for shoulder into the complete three-hit string.",
    { ref: "wiki" },
  ),
  r(
    "T! + Heat",
    [
      s("df+3", "Lift", "T!"),
      shoulder,
      s("df+1", "Re-align"),
      heatSpike,
      sweep,
    ],
    "Heat is already running. Release forward during the first shoulder so you keep the resource for the spike.",
  ),
  r(
    "Right side",
    [s("d+1+2,1", "Spin", "T!"), s("f,F+4,3", "SSL → delay"), cross],
    "For a right-side wall with Tornado intact, step left after the spin to straighten the kick pair. Too far around the back, use the short shoulder finish.",
  ),
  r(
    "Re-splat",
    [
      s("uf+3", "Backdash → step", "W!"),
      s("df+3", "Lift", "T!"),
      shoulder,
      chain,
    ],
    "Needs a high initial wall stun and room to move. Backdash and step to realign before the kick re-splats. Abandon the setup on a low slide.",
    { ref: "wiki" },
  ),
];
export const carry: Distance[] = [
  {
    name: "At wall",
    tip: "Stop",
    steps: [],
    why: "If the spin itself splats, drop all the travelling hits and use the wall string immediately.",
    wall: 0,
  },
  {
    name: "Close",
    tip: "One hit",
    steps: [s("b+3", "Short splat")],
    why: "Replace the entire post-spin section with the knee. If the wall catches a hit early, shorten the finish.",
    wall: 1,
  },
  {
    name: "Mid",
    tip: "Two hits",
    steps: [twin],
    why: "Use both kicks directly after the spin. If the first kick splats, the second spends one wall contact.",
    wall: 0,
  },
  {
    name: "Far",
    tip: "Three hits",
    steps: [side, wallKicks],
    why: "Keep the side kick and push with both advancing kicks. If uf+3 already reaches, stop there and run up.",
    wall: 0,
  },
  {
    name: "Burst",
    tip: "Save for wall",
    steps: [side, twin],
    why: "If these three hits are enough, carry without spending Heat. On a clean wall splat use Burst before df+1 for the Heat spike.",
    wall: 2,
  },
];
