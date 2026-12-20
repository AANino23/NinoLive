import {
  s,
  r,
  starter as start,
  type Route,
  type Distance,
  type Starter,
} from "../tekken/advanced-data";

export const sources = {
  field: "https://www.youtube.com/watch?v=uHgLbpdH-OY",
  wiki: "https://wavu.wiki/t/Xiaoyu_combos",
  guide: "https://tekkendocs.com/t8/xiaoyu/guide",
  frames: "https://okizeme.gg/database/xiaoyu",
};
const mid = s("df+2", "Mid pickup"),
  single = s("f+2", "Single mid"),
  chop = s("df+1", "Belly Chop pickup"),
  talons = s("f+3,1", "Dash → Talons pair"),
  turn = s("BT.1,2", "Back-turned pair", "T!"),
  hyp = s("ub+1+2", "Hypnotist left", "Stance", 0),
  orchid = s("HYP.3+4", "Deadly Orchid at once"),
  blaze = s("f,F+4", "Dash → Soaring Blaze"),
  sticker = s("HYP.2", "Spin Sticker"),
  ender = [hyp, orchid, blaze, sticker],
  raccoon = s("f,F+3", "Dash → Raccoon Swing"),
  reverse = s("BT.db+4", "Back-turned low kick"),
  peacock = s("b+3", "Peacock Kick"),
  btPunch = s("BT.2", "Back-turned punch"),
  cali = s("BT.f+3+4,3+4", "Cali Roll kick", undefined, 1),
  held = s("ws2*~F", "Hold 2 → release forward"),
  burst = s("2+3", "Dash → Burst", "Heat Burst"),
  rain = s("b+3+4", "Rain Dance", "Stance", 0),
  crescent = s("3+4", "Dash → Crescent Moon"),
  peak = s("f+1+2", "Clouded Peak"),
  dash = s("HYP.2~F", "Spin Sticker → hold f", "Heat Dash"),
  numbered = { numbered: true },
  full = { numbered: true, carry: true };

const hypTiming =
  "Dash before Talons so both hits reach. Take the Tornado with the back-turned pair, then go straight into left Hypnotist and press Deadly Orchid without walking. Dash fully for Soaring Blaze and finish with Spin Sticker.";
const tails = (pickup: Route["steps"], listed?: number): Route[] => [
  r("Damage", [...pickup, talons, turn, ...ender], hypTiming, {
    ...full,
    damage: listed,
  }),
  r(
    "Oki ender",
    [...pickup, talons, turn, hyp, orchid, blaze, s("HYP.3+4~B", "Orchid → hold back")],
    "Swap the last Spin Sticker for a second Deadly Orchid. Hold back to cancel into back turn, or stay close for a wake-up throw. Wavu lists this as the oki version of the same ender.",
    { ...numbered, ref: "wiki", reset: "Orchid oki" },
  ),
  r(
    "Wall carry",
    [...pickup, talons, turn, s("df+2,3", "Dash → carry pair")],
    "Drop the Hypnotist ender and send them with Moon Swallow. If the wall arrives during the pair, go to the post-Tornado wall finish.",
    { ...numbered, ref: "guide", wall: 0 },
  ),
  r(
    "Burst carry",
    [...pickup, talons, turn, single, burst, rain, s("BT.1,2", "Back-turned pair", "W!")],
    "After the Tornado, one f+2 then Heat Burst. Enter Rain Dance and repeat the back-turned pair for the longest carry. Only one Tornado is spent, on the first BT.1,2.",
    { ...numbered, ref: "guide", wall: 0 },
  ),
  r(
    "Already in Heat",
    [...pickup, talons, turn, hyp, orchid, blaze, dash, peak],
    "With Heat already active, hold forward on Spin Sticker to Heat Dash, then finish with Clouded Peak. TekkenDocs lists this as her usual best Heat Dash ending.",
    { ...numbered, ref: "guide" },
  ),
];
// Regular forward-facing launchers share Wavu's df+2 → f+2 pickup.
const basic = (listed?: number) => tails([mid, single], listed);
// Far launchers need Raccoon Swing to reach.
const far = (listed?: number): Route[] => [
  r(
    "Damage",
    [raccoon, reverse, s("f+3,1,4", "Full Talons", "T!"), ...ender],
    "Dash in for Raccoon Swing as they fall away. The back-turned low kick keeps them up for the full Talons string, which spends Tornado. Then take the Hypnotist ender.",
    { ...full, ref: "wiki", damage: listed },
  ),
  r(
    "Already in Heat",
    [raccoon, reverse, s("f+3,1,4", "Full Talons", "T!"), hyp, orchid, blaze, dash, peak],
    "Same pickup. Hold forward on Spin Sticker to Heat Dash and finish with Clouded Peak.",
    { ...numbered, ref: "guide" },
  ),
];
// Higher or longer floats keep the Talons pair and the back-turned Tornado.
const long = (listed?: number) => tails([raccoon, reverse], listed);
// Facing-away launches start with Peacock Kick. TekkenDocs: not on Xiaoyu or the bears.
const high = (listed?: number) =>
  tails([peacock, btPunch, cali, btPunch], listed);
const counter = (pickup = held, listed?: number): Route[] => [
  r("Damage", [pickup, single, talons, turn, ...ender], hypTiming, {
    ...full,
    ref: "wiki",
    damage: listed,
  }),
];
const knock = (
  follow: Route["steps"][number],
  why: string,
  damage?: number,
  label = "Guaranteed",
) => r(label, [follow], why, { ref: "wiki", damage, reset: "Knockdown" });

export const starters: Starter[] = [
  start(
    "palms",
    "Cross Lifting Palms",
    "Launch",
    s("b+1+2", "i15 · tracks both sides"),
    "Her best −15 punish and main whiff punish. −13 if blocked. It tracks well, so use it on a step read.",
    basic(73),
  ),
  start(
    "rise",
    "Bolting Rabbit",
    "Launch",
    s("uf+3", "Rise at −16"),
    "Her fastest launch from crouch. After a blocked −16 low, release down and press up-forward 3 together.",
    basic(66),
  ),
  start(
    "delayed",
    "Delayed toe kick",
    "Launch",
    s("uf,n,4", "Jump → neutral → 4"),
    "Low crush from frame 9. −18 if blocked. Use it against a predictable low, not as a punish.",
    basic(),
  ),
  start(
    "mistrust",
    "Mistrust",
    "Launch",
    s("BT.4", "Back turned · i13"),
    "Her fast back-turned launcher. −18 on block. Shares the normal-launch routes.",
    basic(),
  ),
  start(
    "cloud",
    "Cloud Kick",
    "Launch",
    s("3", "i14 high · long range"),
    "Launches a −14 standing punish or a long whiff. It is high, so a crouching recovery needs b+4,1 instead.",
    far(57),
  ),
  start(
    "birds",
    "Birds Flock",
    "Launch",
    s("1+2", "i20 · −7 on block"),
    "Safe launcher from a sidestep. Mix it with SS.4 against defenders who wait for the low. The same route follows 1,d+2,1+2.",
    long(69),
  ),
  start(
    "ashes",
    "From the Ashes",
    "Launch",
    s("ub+3", "i20 · into Phoenix"),
    "Her most damaging punish at −20 from standing or crouch. She lands in Phoenix. The first follow-up is a jump from Phoenix.",
    [
      r(
        "Damage",
        [
          s("AOP.uf", "Jump → neutral → 4 on landing", undefined, 1),
          single,
          talons,
          turn,
          ...ender,
        ],
        "Wavu writes the pickup as AOP.UF,n+4. Jump up-forward from Phoenix, return to neutral and press 4 as she lands. Then f+2 into the standard ender.",
        { ...full, ref: "wiki", damage: 83 },
      ),
    ],
  ),
  start(
    "wave",
    "Wave Crest",
    "Launch",
    s("AOP.d+1+2", "Phoenix mid · −8"),
    "The safe mid launcher from Phoenix. Mix it with the sliding low.",
    high(),
  ),
  start(
    "jasmine",
    "Jasmine Blossom",
    "Launch",
    s("ws2*~B", "Hold 2 · back"),
    "Held rising 2 launches high and is only −3 on block. Hold back as it hits to turn around for the high-launch route.",
    high(80),
  ),
  start(
    "cannon",
    "Phoenix Cannon",
    "Counter hit",
    s("AOP.1+2", "CH · −1 on block"),
    "Long-range Phoenix mid. It splats on normal hit and launches on counter hit.",
    counter(held),
  ),
  start(
    "axe",
    "Rising Axe Kick",
    "Counter hit",
    s("ws3", "CH · +3 on block"),
    "Plus on block, and launches on counter hit. Hold down after it to return to crouch and fish for ws2.",
    counter(held),
  ),
  start(
    "tiger",
    "Falling Tiger Kick",
    "Counter hit",
    s("HYP.4", "CH from Hypnotist"),
    "The fast high from Hypnotist. Use it when they press during the stance.",
    counter(held),
  ),
  start(
    "spot",
    "X Marks the Spot",
    "Counter hit",
    s("f,F+1+2,1+2", "CH on hit two"),
    "The second hit is delayable. Use the delay to catch a button.",
    counter(held),
  ),
  start(
    "crescent",
    "Crescent Moon Kick",
    "Counter hit",
    s("3+4", "CH · low crush"),
    "Crushes lows from frame 10. Normal hit is +3c. On counter hit use the normal-launch pickup.",
    basic(),
  ),
  start(
    "flare",
    "Flare Kick",
    "Counter hit",
    s("uf+4", "CH · low crush"),
    "Jumping mid that launches on counter hit. Belly Chop replaces the mid pickup.",
    tails([chop, single]),
  ),
  start(
    "chRise",
    "Sunflower",
    "Counter hit",
    s("ws2", "CH · −3 on block"),
    "Unheld rising 2. −3 on block, and launches on counter hit. She faces away, so start with instant ws2.",
    [
      r(
        "Damage",
        [s("ws2~F", "Instant ws2 from BT → f"), talons, btPunch, turn, ...ender],
        "Rise immediately from back turn with 2 and hold forward. Then Talons, a back-turned punch and the Tornado pair.",
        { ...full, ref: "wiki" },
      ),
    ],
  ),
  start(
    "chBT1",
    "Back-turned elbow",
    "Counter hit",
    s("BT.1", "CH · −5 on block"),
    "Safe back-turned mid that launches on counter hit.",
    [
      r(
        "Damage",
        [held, talons, btPunch, turn, ...ender],
        "Rising held 2 from back turn, released forward. Then Talons, one punch and the Tornado pair.",
        { ...full, ref: "wiki" },
      ),
    ],
  ),
  start(
    "blaze",
    "Soaring Blaze",
    "Counter hit",
    s("f,F+4", "CH · +9 on block"),
    "Normal hit and block both put her in Hypnotist. Counter hit launches.",
    [
      r(
        "Damage",
        [orchid, talons, btPunch, turn, blaze, sticker],
        "Deadly Orchid straight from the Hypnotist transition, then Talons and the Tornado pair. A second Soaring Blaze and Spin Sticker end it.",
        { ...full, ref: "wiki" },
      ),
    ],
  ),
  start(
    "sweeper",
    "Street Sweeper",
    "Counter hit",
    s("SS.4", "CH low · −13 on block"),
    "Low from a sidestep that launches on counter hit. Normal hit is −2.",
    far(),
  ),
  start(
    "chJab",
    "Counter-hit kick",
    "Counter hit",
    s("4", "CH i11 high"),
    "A counter-hit 4 gives a guaranteed grounded hit.",
    [
      knock(s("ub+4", "Born of Fire"), "Wavu's guaranteed follow-up. Use 3+4 instead for two more damage.", 34),
      knock(crescent, "Slightly more damage than Born of Fire.", 36, "More damage"),
    ],
  ),
  start(
    "feather",
    "Feathered Fan",
    "Counter hit",
    s("db+2", "CH low · high crush"),
    "Her long-range low. On counter hit the back-turned pair is guaranteed.",
    [knock(s("BT.2,1", "Back-turned pair"), "Use the pair and transition to Hypnotist with back for more pressure.", 32)],
  ),
  start(
    "crack",
    "Nutcracker",
    "Counter hit",
    s("db+4", "CH low · +4c on hit"),
    "Plus on normal hit. A counter hit guarantees an i14 follow-up.",
    [knock(s("df+2,1+2", "Shoulder pair"), "Two mids that splat at the wall. Against Jack-8 and the bears, TekkenDocs launches with 3.", 43)],
  ),
  start(
    "moonhare",
    "Moonhare Palm",
    "Heat",
    s("b+4,1~F", "In Heat · hold f", "Heat Dash"),
    "Her fastest Heat Engager at i13. When Heat is active, hold forward for +43d.",
    [knock(peak, "Wavu's guaranteed follow-up after the Dash.", 49)],
  ),
  start(
    "palm",
    "Phoenix Double Palm",
    "Heat",
    s("AOP.2,1~F", "In Heat · hold f", "Heat Dash"),
    "Phoenix Heat Engager. Twitch-confirm the second hit, then hold forward.",
    [knock(peak, "Wavu's guaranteed follow-up after the Dash.", 49)],
  ),
  start(
    "storm",
    "Storming Flower",
    "Heat",
    s("db+1~F", "In Heat · hold f", "Heat Dash"),
    "Slow mid engager at i18. Use it as a long-range Heat check.",
    [
      knock(peak, "Clouded Peak after the Dash. db+1 again deals the same damage.", 34),
    ],
  ),
  start(
    "yan",
    "Bai Yang Yan Di Po",
    "Heat",
    s("H.f+2,1,2~F", "Heat string · hold f", "Heat only"),
    "Natural combo for 46 and +6 on block. SSR beats the last hit, so mix in f+2,1,4.",
    [
      r(
        "Grounded hit",
        [crescent],
        "Hold forward on the last hit and dash in for the grounded Crescent Moon Kick. TekkenDocs lists 64 in total.",
        { ref: "guide", damage: 64, reset: "Knockdown" },
      ),
    ],
  ),
  start(
    "lian",
    "Bai Lian Yan Di Po",
    "Heat",
    s("H.f,F+1,2~F", "Heat string · hold f", "Heat only"),
    "+6 on block. Hold forward to stay facing them.",
    [
      r(
        "Grounded hit",
        [crescent],
        "Same follow-up as the f+2 Heat string. Dash and take the grounded Crescent Moon Kick.",
        { ref: "guide", reset: "Knockdown" },
      ),
    ],
  ),
  start(
    "parry",
    "Low parry",
    "Special",
    s("df", "Parry", "T!", 0),
    "The parry already counts as the Tornado. Count contacts from the pickup.",
    [
      r(
        "Damage",
        [peacock, s("BT.d+3,4", "Back-turned low → high"), single, single, s("f+3,1,1+2", "Wings of Fury")],
        "Peacock Kick, then the back-turned low-high. Dash for two f+2s and finish with Wings of Fury. Do not try another Tornado.",
        { ...numbered, ref: "guide" },
      ),
    ],
  ),
  start(
    "tail",
    "Phoenix Tail",
    "Special",
    s("df+3", "i29 low · instant T!", "T!"),
    "Instant Tornado low. −23 on block. Hold back to cancel into back turn.",
    [
      r(
        "Damage",
        [peacock, s("BT.d+3,4", "Back-turned low → high"), single, single, s("f+3,1,1+2", "Wings of Fury")],
        "Same pickup as the low parry. The Tornado is gone, so end on Wings of Fury.",
        { ...numbered, ref: "guide" },
      ),
    ],
  ),
  start(
    "hyp3",
    "Blue Luan Sweep",
    "Special",
    s("HYP.3", "3rd step · T!", "T!"),
    "On the third Hypnotist step, the homing low spends Tornado. On the second step only 3+4 is guaranteed.",
    [
      r(
        "Damage",
        [held, s("db+2", "Feathered Fan"), s("BT.d+3,4", "Back-turned low → high"), s("df+2,1+2", "Dash → shoulder pair")],
        "Rising held 2 forward, then two lows to keep them low. Finish with the shoulder pair.",
        { ...numbered, ref: "wiki" },
      ),
    ],
  ),
  start(
    "cali",
    "Cali Roll",
    "Special",
    cali,
    "Crushes highs and evades many mids. Use it after a blocked 1,d+2. −11 if blocked.",
    [
      r(
        "Damage",
        [cali, btPunch, s("ws2", "Instant ws2 · uf,f,df,n+2"), btPunch, turn, ...ender],
        "Roll again in the juggle. Use instant ws2 from back turn between the punches before the Tornado pair.",
        { ...full, ref: "wiki" },
      ),
    ],
  ),
  start(
    "diving",
    "Diving Falcon",
    "Special",
    s("f,f,F+3", "Running · +7 on block"),
    "Plus on block and leaves her in Phoenix. On hit, start the juggle from Phoenix.",
    [
      r(
        "Damage",
        [s("AOP.1,2", "Phoenix pair"), btPunch, btPunch, turn, ...ender],
        "Phoenix pair, two back-turned punches and the Tornado pair.",
        { ...full, ref: "guide" },
      ),
    ],
  ),
  start(
    "layout",
    "Front Layout",
    "Special",
    s("f,F+3+4", "Slow spike · −3"),
    "Slow, crushes lows and spikes. Born of Fire spends the Tornado.",
    [
      r(
        "Damage",
        [s("ub+4", "Born of Fire", "T!"), s("ws2*", "Dash → held ws2"), btPunch, s("BT.2,2", "Back-turned pair"), s("BT.4", "Mistrust")],
        "Born of Fire takes the Tornado. Dash for held ws2, then the back-turned punches and Mistrust.",
        { ...numbered, ref: "wiki" },
      ),
    ],
  ),
  start(
    "throw",
    "Wang's Waning Moon",
    "Special",
    s("f+2+3", "Throw · 1+2 break", undefined, 0),
    "Command throw. The first numbered contact is the pickup. 16 extra damage if it splats at a wall.",
    [
      r(
        "Damage",
        [talons, btPunch, turn, s("f,F+3+4", "Front Layout"), crescent],
        "Talons pair, one back-turned punch and the Tornado pair. Finish with Front Layout and the grounded Crescent Moon Kick.",
        { ...numbered, ref: "wiki" },
      ),
    ],
  ),
];

export const walls: Route[] = [
  r(
    "High splat",
    [s("f+2,1~B", "Pair → hold back"), sticker],
    "Works before or after the Tornado. Take f+2,1 into Hypnotist, then Spin Sticker. 2,1 into Clouded Peak is the simpler ender.",
    { ref: "guide" },
  ),
  r(
    "Jab splat",
    [s("2,1", "April Showers"), peak],
    "Lower but quicker. Use it when f+2 would hit them too low on the wall.",
    { ref: "guide" },
  ),
  r(
    "Burst splat",
    [burst, s("H.f+2,1,2~F", "Delay last hit → f", "Heat only"), crescent],
    "Burst on the splat. Delay the last hit of the Heat string, hold forward and take the grounded Crescent Moon Kick. Wavu lists +32 spike.",
    { ref: "wiki" },
  ),
  r(
    "Tornado splat",
    [s("ub+4", "Born of Fire", "T!"), s("2,1", "April Showers"), peak],
    "Tornado still unused? Born of Fire spins them on the wall. Follow with 2,1 and Clouded Peak.",
    { ref: "guide" },
  ),
  r(
    "Tornado → HYP",
    [s("ub+4", "Born of Fire", "T!"), hyp, sticker, peak],
    "Same Tornado start. Enter Hypnotist and finish with Spin Sticker into Clouded Peak.",
    { ref: "guide" },
  ),
  r(
    "Tornado + Burst",
    [s("ub+4", "Born of Fire", "T!"), burst, s("H.f+2,1,2~F", "Delay last hit → f", "Heat only"), crescent],
    "Spend Heat Burst after the wall Tornado for the most damage. Same Heat string and grounded kick.",
    { ref: "guide" },
  ),
  r(
    "Low splat",
    [peak],
    "They are already sliding down. Clouded Peak is guaranteed. db+1 deals the same damage.",
    { ref: "wiki", reset: "Wall" },
  ),
  r(
    "Phoenix splat",
    [s("d+1+2", "Phoenix", "Stance", 0), s("AOP.2,1", "Phoenix Double Palm", "W!")],
    "Neutral wall play. Manual Phoenix makes their highs and linear mids miss, then Phoenix Double Palm splats and engages Heat.",
    { ref: "guide", reset: "Wall" },
  ),
];
export const carry: Distance[] = [
  {
    name: "At wall",
    tip: "Already touching",
    steps: [],
    wall: 0,
    why: "Stop the juggle and take the high splat. If the Tornado is still unused, choose Born of Fire.",
  },
  {
    name: "Close",
    tip: "One pair",
    steps: [s("f+2,1", "Pair", "W!")],
    wall: 0,
    why: "Replace the ender with f+2,1. Wavu lists the pair at +8 before the wall hit.",
  },
  {
    name: "Mid",
    tip: "Moon Swallow",
    steps: [s("df+2,3", "Mid → high", "W!")],
    wall: 0,
    why: "Moon Swallow carries a little farther than the pair. On a high splat, finish with f+2,1 into Hypnotist.",
  },
  {
    name: "Far",
    tip: "Rain Dance",
    steps: [rain, s("BT.1,2", "Back-turned pair", "W!")],
    wall: 1,
    why: "Turn with Rain Dance, then send with the back-turned pair. If they land low on the wall, take the low splat.",
  },
  {
    name: "Extend",
    tip: "Burst ready",
    steps: [single, burst, rain, s("BT.1,2", "Back-turned pair", "W!")],
    wall: 0,
    why: "After the Tornado, f+2 then Heat Burst gives the longest carry. Save Heat if the wall is already close.",
  },
];
