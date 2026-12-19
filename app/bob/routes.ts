import {
  s,
  r,
  starter as start,
  type Route,
  type Starter,
  type Step,
  type Distance,
} from "../tekken/advanced-data";

export const sources = {
  field: "https://note.com/alriw/n/n539e29adf843",
  wiki: "https://wavu.wiki/t/Bob_combos",
  punish: "https://wavu.wiki/t/Bob_punishers",
  frames: "https://okizeme.gg/database/bob",
  zesty: "https://tekkendocs.com/t8/bob/b4%2C3",
  spin: "https://noko.gedow.net/2026/08/30/tekken8-vs-bob-spinner-ball/",
  video: "https://www.youtube.com/watch?v=ENqBIFECoA4",
};

// Zesty hits three times with or without the bonus input. Transition and miss
// cues have explicit counts so the Burst prompt follows the actual juggle.
const upper = s("db+2", "Scoop with the mid"),
  knee = s("d+2,3", "Let the knee lift"),
  cd = s("f,n,d,df+1", "Quick United Step"),
  flip = s("b+4,3", "Let all three hits land", "T!", 3),
  power = s("b+4,3:3", "Dash · tap 3 on impact", "T!", 3),
  spin = s("b+4,3:3~F", "Dash · extra 3 → hold f", "T!", 3),
  spent = s("b+4,3:3~F", "Extra 3 → hold f", undefined, 3),
  dashSpent = s("b+4,3:3~F", "Dash · extra 3 → hold f", undefined, 3),
  pancake = s("f,F+3~DF", "Deep dash → hold df"),
  finish = s("US.3,4", "Kick from United Step"),
  roll = s("f+3+4", "Roll forward", "Stance", 0),
  slicer = s("BAL.2", "Lift from the roll"),
  kebab = s("uf+3+4,4", "Let the last kick lift", undefined, 3),
  lock = s("BAL.1,2", "Finish from the roll"),
  head = s("u+1+2~F", "Headbutt → hold f"),
  burst = s("2+3", "Catch the float", "Heat Burst"),
  dash = s("BAL.1,2~F", "Hold f on the high", "Heat Dash"),
  run = s("f,f,F+3", "Run through the dash"),
  ground = s("b+3", "Hit before they rise"),
  stomp = s("d+3+4", "Flip onto the floor", undefined, 2),
  supermax = s("3+4,4,2", "Both kicks → punch", undefined, 4),
  rage = s("R.df+1+2", "Cash out Rage", "Rage Art"),
  launchBody = [upper, knee],
  staple = [...launchBody, flip],
  tail = [pancake, finish],
  jet = [s("df+4,3", "High pair pickup"), knee, power],
  extended = [cd, ...launchBody, power],
  splat = s("d+2,4", "Short dash → splat", "W!"),
  longWall = [pancake, s("uf+1,2", "Leave step → wall", "W!")],
  spike = [pancake, s("u+3~F", "Hold f on the spike")],
  ballDash = [slicer, burst, s("u+1+2~F", "Step right → hold f"), dash, run];

function route(
  label: string,
  steps: Step[],
  why: string,
  info: Partial<Route> = {},
) {
  return r(label, steps, why, { numbered: true, ...info });
}
function standard(damage?: number): Route[] {
  return [
    route(
      "Staple",
      [...staple, ...tail],
      "Take this on a shallow pickup. Start the dash as they flip. Keep down-forward held out of Jumbo Pancake so the last two kicks come from United Step.",
      { ref: "wiki", damage, carry: true },
    ),
    route(
      "More damage",
      [...extended, ...tail],
      "On a clean, high launch, add the crouch dash punch first. Dash a fraction before the three-hit flip. If the knee catches them too low, remove the first punch.",
      { damage: damage === 72 ? 80 : undefined, carry: true },
    ),
    route(
      "Fast pickup",
      [...jet, ...tail],
      "Skip the crouch dash execution. Use the high kicks while they are high enough, then microdash into the flip.",
      { damage: damage === 72 ? 77 : undefined, carry: true },
    ),
    route(
      "Wall carry",
      [...staple, ...longWall],
      "Replace both United Step kicks with the rising punch pair. If the first punch already touches the wall, stop and go straight to the splat finish.",
      { wall: 0 },
    ),
    route(
      "Near wall",
      [...staple, splat],
      "Once the flip puts them a short dash from the wall, leave out Jumbo Pancake. The kick in d+2,4 gives the splat. If the flip itself hits the wall, skip both hits.",
      { wall: 1 },
    ),
    route(
      "Burst → Dash",
      [...launchBody, spin, ...ballDash],
      "Hold forward out of Zesty and take the rolling mid. Burst the instant it connects. Step right before the headbutt. Hold forward again on both the headbutt and the last high, then run in.",
      {},
    ),
    route(
      "Oki",
      [...staple, ...spike],
      "Trade the kick ender for a spike. Hold forward on Pepperoni Fall to roll in. Watch the get-up before committing to a slow low.",
      { reset: "Roll-in" },
    ),
    route(
      "Rage Art",
      [...launchBody, spin, slicer, rage],
      "Roll through the flip and catch the lift with Rage Art. Leave Heat unspent if this kills.",
    ),
  ];
}

function instant(damage?: number): Route[] {
  return [
    route(
      "Stable",
      [upper, knee, spent, lock],
      "Tornado is already gone. Hold forward on the last Zesty hit and go straight into the rolling one-two. A second flip will not save a late dash.",
      { damage },
    ),
    route(
      "Max carry",
      [roll, slicer, kebab, dashSpent, lock],
      "Roll straight out of recovery and take the lift. Let all three kicks connect before chasing with Zesty. The last high reaches further than a grounded jab.",
      { damage: damage ? 74 : undefined, wall: 0 },
    ),
    route(
      "Pancake",
      [
        pancake,
        s("US.1", "Tap 1 from step"),
        s("df+1", "Keep them close"),
        spent,
        lock,
      ],
      "Use the stance punch instead of a manual crouch dash. Hold forward on Zesty to link the high finish.",
      { ref: "wiki" },
    ),
    route(
      "Burst → Dash",
      [
        roll,
        slicer,
        kebab,
        s("2+3", "Dash before Burst", "Heat Burst"),
        dashSpent,
        dash,
        run,
      ],
      "Burst after Rolling Kebab and before Zesty. Dash again to reach the kicks. Hold forward on the rolling high, then run through them.",
      { damage: damage ? 80 : undefined },
    ),
  ];
}
const singleFlip = [kebab, power, ...tail];
const mini = (near = true): Route[] => [
  route(
    "Ground hit",
    [ground],
    "Take the quick grounded kick on the knockdown. Stop after one hit and watch their recovery.",
    { ref: "wiki", reset: "Open ground" },
  ),
  ...(near
    ? [
        route(
          "Wall close",
          [stomp],
          "Use the flip when the wall stops them sliding away. Check the angle first. A late attempt is punishable.",
          { reset: "Pinned" },
        ),
      ]
    : []),
];
const dashKnockdown = () => [
  route(
    "Running kick",
    [run],
    "Buffer the run during Heat Dash. This is a grounded chase, so skip the juggle pickup.",
    { reset: "Open ground" },
  ),
  route(
    "Stay close",
    [s("u+3~F", "Spike → roll in")],
    "Use the spike when you want another close decision instead of pushing them out.",
    { reset: "Roll-in" },
  ),
];
export const starters: Starter[] = [
  start(
    "snipe",
    "Abats Snipe",
    "Launch",
    s("db+1+2", "i17 mid"),
    "Buffer this after a large whiff or a close −17. If they recover crouching, this mid still reaches. You risk −13 on a bad read.",
    standard(72),
  ),
  start(
    "rising",
    "Spinach Upper",
    "Launch",
    s("ws2,1", "i14 rising punish"),
    "The payoff for a grounded −14 low. Input both hits promptly. A blocked slide needs the float in Special.",
    [
      ...standard(76),
      route(
        "Burst → Parade",
        [
          s("df+2", "Mid catch"),
          knee,
          flip,
          s("2+3", "Dash into Burst", "Heat Burst"),
          supermax,
        ],
        "Use the forward diagonal punch here. Dash after the eighth contact, Burst, then start Supermax Parade immediately. Keep the rest of Heat.",
        { ref: 2625, damage: 85, reset: "Open ground" },
      ),
    ],
  ),
  start(
    "jump",
    "Flying Jambon",
    "Launch",
    s("uf+3", "Read the low"),
    "The jumping mid takes 20 frames. Use it on a low read or delayed whiff. At −13 on block it costs a real punish.",
    standard(),
  ),
  start(
    "tail",
    "Langouste Tail",
    "Launch",
    s("uf+4", "Slow jumping mid"),
    "Use the extra height at close range. The long startup rules this out as a normal hopkick punish.",
    [
      route(
        "Double scoop",
        [upper, upper, knee, power, ...tail],
        "Repeat db+2 while their hips are high. Dash under the knee pop before the enhanced flip.",
        { damage: 80, carry: true },
      ),
      route(
        "Safe pickup",
        [...launchBody, power, ...tail],
        "Drop the extra scoop at the tip. The powered flip still gives time for the dash.",
        { damage: 76, carry: true },
      ),
      route(
        "Wall carry",
        [upper, upper, knee, power, splat],
        "Two scoops use up distance. Cut the dash ender down to two hits for a wall just beyond the flip.",
        { wall: 0 },
      ),
    ],
  ),
  start(
    "washer",
    "Langue Washer",
    "Launch",
    s("f,n,d,df+1", "Fast high", "T!"),
    "Use a crisp crouch dash against −16 standing recovery. The high flips immediately. At −17 the buffered mid is easier.",
    instant(70),
  ),
  start(
    "rocky",
    "Spiral Rocky",
    "Launch",
    s("f,n,d,df+2", "Big mid read"),
    "Commit only on a big recovery or a hard crouch read. This mid is −23. Let the launch rise before the pickup.",
    [
      route(
        "Knee only",
        [
          s("d+2,3", "Punch misses · knee hits", undefined, 1),
          upper,
          knee,
          power,
          ...tail,
        ],
        "Start the string while they are above the punch. Only the first knee connects. Use a full second string after the scoop.",
        { damage: 92, carry: true },
      ),
      route(
        "Wall carry",
        [
          s("f,n,d,df+1", "Dash · step right → punch"),
          upper,
          knee,
          spin,
          pancake,
          s("b,n", "Cancel into rising", "Cancel", 0),
          s("ws1,2", "Elbow splat", "W!"),
          supermax,
        ],
        "For a long, straight wall. Step right before United Step 1. Cancel the following Pancake stance with back, neutral. The listed total includes the wall hits.",
        { ref: 2495, damage: 112, finish: 0 },
      ),
      route(
        "Already in Heat",
        [
          s("f,n,d,df+2", "Repeat the uppercut", "T!"),
          upper,
          s("b+4,3~F", "Three hits → roll", undefined, 3),
          dash,
          supermax,
        ],
        "Spend Heat on the rolling high. The second Spiral Rocky spends the flip. Let the dash bring you back in range of Parade.",
        { damage: 100, ref: 2486 },
      ),
    ],
  ),
  start(
    "darne",
    "Slash Darne",
    "Counter hit",
    s("df+2", "CH mid check"),
    "At +6, this i15 mid beats a jab. On ordinary hit take +3. Only take the full pickup on the high launch.",
    [
      ...standard(72),
      route(
        "Already in Heat",
        [
          s("df+4,3~F", "High pair → roll"),
          slicer,
          s("ws2,1", "Rise as the roll ends", "T!"),
          head,
          dash,
          s("3,2", "Immediate pair"),
        ],
        "Use the rolling lift before the rising pair. Spend the dash on the second roll only. This version starts with Heat active.",
        { damage: 68, ref: 2483 },
      ),
    ],
  ),
  start(
    "matzo",
    "Rising Matzo",
    "Counter hit",
    s("ws1+2", "CH on rising"),
    "Rise under a high and catch the next button. Normal hit sends them away. The counter launch gives the same pickup as Slash Darne.",
    standard(),
  ),
  start(
    "shrimp",
    "Shrimp Turnover",
    "Counter hit",
    s("df+3", "CH mid", "T!"),
    "The opponent spins immediately on counter hit. Use the same short finish as Langue Washer. No delayed Tornado here.",
    instant(),
  ),
  start(
    "cutter",
    "Gaufrettes Cutter",
    "Counter hit",
    s("3,1,1", "Last hit only", undefined, 1),
    "The final mid catches a retaliation after the high. Confirm the launch before starting the kicks. The last mid is −13.",
    [
      route(
        "Rolling Kebab",
        singleFlip,
        "Start the kick sequence immediately, dash into the flip, then chase with United Step.",
        { damage: 77, carry: true },
      ),
      route(
        "Wall carry",
        [kebab, power, splat],
        "Shorten after the flip if the opponent will hit the wall before Jumbo Pancake can finish.",
        { wall: 0 },
      ),
    ],
  ),
  start(
    "whopper",
    "Whopping Kick",
    "Counter hit",
    s("b+3", "CH from standing"),
    "Only take this route when the kick catches an attack. A grounded kick after a knockdown does not relaunch.",
    [
      route(
        "Rolling Kebab",
        singleFlip,
        "Catch the lift with the whole rolling string. Dash into Zesty and choose the wall distance.",
        { damage: 77, carry: true },
      ),
      route(
        "More damage",
        [s("b+2", "Single mid"), upper, knee, power, ...tail],
        "Use a single back punch before the scoop. The extra contact demands a quick microdash.",
        { damage: 82, carry: true },
      ),
    ],
  ),
  start(
    "magic",
    "Hopping Monsieur",
    "Counter hit",
    s("4,3", "First kick CH"),
    "Commit to the second kick immediately. The opener must counter hit. Stop before the third kick so they stay airborne.",
    [
      route(
        "Roll link",
        [s("b+2,2", "Catch with the pair"), flip, roll, slicer, head, lock],
        "After the flip enter Spinner Ball manually. Let the second roll come from the headbutt. No Heat required.",
        { damage: 72 },
      ),
    ],
  ),
  start(
    "steal",
    "Stealing Home",
    "Counter hit",
    s("BAL.4", "CH low · sides swap"),
    "Follow the camera. The sliding low crosses under them and leaves Bob crouched. Use the new forward direction.",
    [
      route(
        "Switch sides",
        [kebab, power, s("f,F+3~DF", "Step right → dash"), finish],
        "Step to Bob’s right after the flip to correct the axis before dashing.",
        { damage: 69 },
      ),
    ],
  ),
  start(
    "chop",
    "Coupe Chop",
    "Counter hit",
    s("d+1", "CH chop"),
    "If they crumple at your feet, take the grounded hit. On a regular hit they are crouching at −7.",
    mini(),
  ),
  start(
    "gourmand",
    "Gourmand Swing",
    "Counter hit",
    s("FC.df+4", "CH low"),
    "Look for the fall on counter hit. A plain low hit leaves you at +3. Recover into guard if you miss the cue.",
    mini(false),
  ),
  start(
    "pound",
    "Escalope Pound",
    "Counter hit",
    s("df+1,d+1", "Last hit CH", undefined, 1),
    "The second mid forces crouch on counter hit. Take the immediate rising pair before the opponent can guard.",
    [
      route(
        "Engage Heat",
        [s("ws1,2", "Immediate rising pair")],
        "The rising elbow can activate Heat. Remember the mid extension is −13 on block.",
        { damage: 47, ref: "wiki" },
      ),
    ],
  ),
  start(
    "pepper",
    "Pepperoni Fall",
    "Counter hit",
    s("u+3~F", "CH → roll"),
    "Hold forward as the spike lands. The counter stun allows the fast rolling pair. A blocking opponent can still move.",
    [
      route(
        "Engage Heat",
        [lock],
        "Use 1,2 immediately for the confirmed engager. On ordinary hit use the Roll-in reads instead.",
        { ref: "wiki", reset: "Roll-in" },
      ),
    ],
  ),
  start(
    "heatLow",
    "Breaking Villain",
    "Heat",
    s("H.df+3+4", "Low · CH only", "T!"),
    "On normal hit Bob rolls at +7. On counter hit, take the automatic roll into 2. Do not input another stance.",
    [
      route(
        "FC pickup",
        [slicer, s("FC.df+2,1", "Stay down for the pair"), spent, lock],
        "Wait for the end of Spinner Ball. Take the crouching mid pair and hold forward through Zesty.",
        { damage: 73 },
      ),
      route(
        "Knee pickup",
        [slicer, s("d+2,3", "Tap down again → knee"), spent, lock],
        "Tap down twice into d+2,3 to get the standing knee string instead of the crouching punch.",
        { damage: 76 },
      ),
    ],
  ),
  start(
    "zip",
    "Zip Cutter",
    "Heat",
    s("f,F+2~F", "Mid → dash", "Heat Dash"),
    "Spend Heat on a mid whiff punish. The airborne dash gives a full juggle. Without the dash, take the Heat entry.",
    [
      route(
        "Full launch",
        [...extended, ...tail],
        "Start the crouch dash punch as Heat Dash ends. The opponent is still high enough for a scoop and a knee.",
        { damage: 60, carry: true },
      ),
      route(
        "Wall carry",
        [...extended, splat],
        "If the wall is close after the flip, use a short kick splat. Heat has already been spent.",
        { wall: 0 },
      ),
    ],
  ),
  start(
    "ring",
    "Spicy Ring",
    "Heat",
    s("df+4,4~F", "i13 punish → dash", "Heat Dash"),
    "The high into knee gives a grounded Heat Dash chase. Use this only when the initial high will connect.",
    dashKnockdown(),
  ),
  start(
    "slash",
    "Slash Butcher",
    "Heat",
    s("ws1,2~F", "Rise → dash", "Heat Dash"),
    "Cash out an i13 low punish. At −14 take the full rising launch instead.",
    [
      ...dashKnockdown(),
      route(
        "Simple",
        [s("b+3+4", "Hip check")],
        "Use the fast forward travel when the run input is unreliable.",
        { ref: "wiki" },
      ),
    ],
  ),
  start(
    "chJab",
    "Appetizer Break",
    "Heat",
    s("1,2,2~F", "First jab CH", "Heat Dash"),
    "The last mid is guaranteed from the first jab counter hit with a tight input. A normal jab punish gives 1,1,2 instead.",
    dashKnockdown(),
  ),
  start(
    "lyon",
    "Lyonnaise Pressure",
    "Heat",
    s("BAL.1,2~F", "Roll → dash", "Heat Dash"),
    "Take the dash from a confirmed rolling high. If they have started ducking the second hit, switch to the Heat mid branch.",
    [
      route(
        "Running kick",
        [run],
        "Buffer the run during the dash to reach the grounded opponent.",
        { ref: "wiki", reset: "Open ground" },
      ),
      route(
        "Simple",
        [s("b+3+4", "Hip check")],
        "Take the grounded chase without a running input.",
        { ref: "wiki" },
      ),
    ],
  ),
  start(
    "float",
    "Slide float",
    "Special",
    s("ws4", "Block slide → float"),
    "After Law or Shaheen slides, the opponent is airborne. Stand into one fast kick. The same kick against a small grounded low only gives +5.",
    [
      route(
        "Float pickup",
        [upper, knee, power, ...tail],
        "Float immediately and scoop close to the floor. Dash before the powered flip to keep the last kick in range.",
        { damage: 60, carry: true },
      ),
      route(
        "Wall carry",
        [upper, knee, power, splat],
        "After the flip, cut straight to the splatting kick if the wall is close.",
        { wall: 0 },
      ),
    ],
  ),
  start(
    "parry",
    "Low parry",
    "Special",
    s("df", "Low parry", "T!", 0),
    "Treat the parry as a spent Tornado. It gives no damage itself. Keep the first punch low to catch the fall.",
    [
      route(
        "Stable",
        [upper, knee, spent, lock],
        "Hold forward after the third Zesty contact. Finish from Spinner Ball without trying a second Tornado.",
        { damage: 49 },
      ),
      route(
        "Axis adjust",
        [s("db+2", "Step right → scoop"), kebab, dashSpent, lock],
        "Step right immediately, then scoop into Rolling Kebab. Take the simpler route if the alignment looks wrong.",
        { damage: 50 },
      ),
    ],
  ),
  start(
    "apicius",
    "Apicius Special",
    "Special",
    s("d+1+2,2,1", "i14 · four hits", undefined, 4),
    "Bob’s practical standing punish at −14 and −15. The first hits are high. Confirm the knockdown before spending the ground hit.",
    [
      route(
        "Ground kick",
        [ground],
        "Take the quick follow-up for a reliable finish. Keep the next dash short enough to guard a wake-up kick.",
        { reset: "Open ground" },
      ),
      route(
        "Extra damage",
        [s("f,n,d,df+2", "Immediate ground punch")],
        "Go straight into the crouch dash mid for the listed 57 total. A late input can be blocked and launched.",
        { ref: "wiki", damage: 57 },
      ),
      route(
        "Wall close",
        [stomp],
        "Take the grounded flip when they cannot slide back.",
        { reset: "Pinned" },
      ),
    ],
  ),
  start(
    "linguine",
    "Spinning Linguine",
    "Special",
    s("f+4", "Homing high"),
    "Use the normal knockdown for these follow-ups. A frontal counter hit starts an automatic throw instead.",
    mini(),
  ),
  start(
    "pancake",
    "Jumbo Pancake",
    "Special",
    s("f,F+3", "Dash high"),
    "The high catches advancing lows. Choose the stance branch as the kick lands or let it recover for the short dash.",
    [
      route(
        "United Step",
        [s("US.2", "Hold df from kick → 2")],
        "Hold down-forward on the kick and take the ground punch. Commit only when the kick connected.",
        { opener: pancake, damage: 37, ref: "wiki" },
      ),
      route(
        "No stance",
        [s("b+3", "Dash → ground kick")],
        "Release the kick and dash into the grounded hit. Less execution for three less damage.",
        { damage: 34, reset: "Open ground" },
      ),
    ],
  ),
  start(
    "backRoll",
    "Back exposure",
    "Special",
    s("b+2,1~F", "Their back facing you"),
    "They must be facing away. A frontal hit gives guarded advantage and they can still defend the roll.",
    [
      route(
        "Engage Heat",
        [lock],
        "Hold forward as the second mid hits their back. The rolling one-two is guaranteed here.",
        { damage: 72, ref: "punish" },
      ),
    ],
  ),
  start(
    "back",
    "Back string",
    "Special",
    s("b+2,2,4,4", "Their back facing you"),
    "Use the full string only on a confirmed back exposure. Against a standing guard the high is duckable.",
    [
      route(
        "No stance",
        [],
        "All four hits give the listed 57. Use the two-mid route if you want to engage Heat.",
        { damage: 57, ref: "punish" },
      ),
    ],
  ),
];

export const walls: Route[] = [
  r(
    "Carry · Parade",
    [supermax],
    "After a straight wall carry with Tornado spent, get square and start as the feet slide down. Press both kicks together, then 4, then 2. Skip a second flip.",
    { ref: "wiki" },
  ),
  r(
    "Carry · low splat",
    [s("3,1,1", "Fast spike")],
    "If their shoulders are already dropping, take the i15 string in place of the slower Parade. On a very low slump take one ground hit instead.",
    { ref: "wiki" },
  ),
  r(
    "Carry · grounded",
    [s("b+2,2", "Catch early"), stomp],
    "At a clean, level splat take the punch pair, then let the flip hit them low. This needs room for both punches. On a side splat shorten it.",
    { ref: "wiki" },
  ),
  r(
    "Raw · easy",
    [s("3,2", "Immediate high", "T!"), s("3,1,1", "Spike into oki")],
    "Use when a standing punish splats with Tornado still available. Press the high promptly for the flip and finish the spike before they slump.",
    { ref: "wiki" },
  ),
  r(
    "Raw · mid",
    [s("df+3", "Mid flip", "T!"), s("b+2,2", "Catch the drop"), stomp],
    "With a fresh Tornado and a high splat, use Shrimp Turnover, both punches and the low flip. Switch to Carry if the juggle already used Tornado.",
    { ref: "wiki" },
  ),
  r(
    "Raw · United Step",
    [s("f,n,d,df+2", "Uppercut at the wall", "T!"), supermax],
    "Only on a fresh, square splat. Start the motion during recovery so the uppercut flips them high enough for Parade. The uppercut is launch punishable if the splat was missed.",
    { ref: "wiki" },
  ),
  r(
    "Wall bound",
    [s("db+2", "Backdash → scoop"), s("3,2", "Flip them back", "T!"), supermax],
    "After the wall throws them back towards you, make space with one backdash before the scoop. Use only with Tornado available.",
  ),
  r(
    "Wall blast",
    [
      s("f,n,d,df+3,4", "Trigger the blast"),
      s("ws1+2", "Rising catch", "W!"),
      supermax,
    ],
    "For a long juggle carried into an intact blast panel. Use the kick pair to trigger it, then catch their return with Rising Matzo before Parade. On a plain wall use the carry finish.",
  ),
];

export const carry: Distance[] = [
  {
    name: "Touching",
    tip: "The flip itself hits the wall",
    steps: [],
    why: "Skip the carry input entirely. Use the short spike if the opponent is falling. If still high and square, take Parade instead.",
    wall: 1,
  },
  {
    name: "One step",
    tip: "One short dash or less",
    steps: [s("1,4", "Jab into kick", "W!")],
    why: "Tap the quick pair while they are still high. Stop immediately on the splat. Do not run under the body.",
    wall: 1,
  },
  {
    name: "Close",
    tip: "The knee and flip used most of the space",
    steps: [splat],
    why: "Dash just enough for the punch. The kick carries the last stretch without adding the long Pancake animation.",
    wall: 0,
  },
  {
    name: "Far",
    tip: "Room for a deep dash and two punches",
    steps: longWall,
    why: "After a clean flip use Pancake to close the gap. Pick the punch pair instead of United Step 3,4 to leave a usable splat.",
    wall: 0,
  },
  {
    name: "Long",
    tip: "Straight wall beyond the normal splat",
    steps: [
      s("f,F+3~DF", "Step right → hold df"),
      s("b,n", "Cancel", "Cancel", 0),
      s("ws1,2", "Rise into splat", "W!"),
    ],
    why: "Start aligned, adjust right, then cancel United Step with back and release. Stand into the elbow pair. If they are too low for the elbow, shorten the pre-flip filler on the next launch.",
    wall: 0,
  },
];
