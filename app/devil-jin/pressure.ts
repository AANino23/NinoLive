import { drill, toolsFor, type Guide, type Position } from "../tekken/advanced-data";
import { TEKKEN_ROSTER, getMatchupDataName } from "../tekken/matchup-roster";
import { defence } from "../tekken/advanced-defence";

export const positions: Position[] = [
  {
    name: "Wavedash fork", state: "Electric high · ff+2 mid · hellsweep low",
    entries: ["f,n,d,df:2", "f,F+2", "f,n,d,DF+4"],
    rule: "Take one wave step and watch their guard. Electric taxes a standing swing, ff+2 reaches a pre-duck and hellsweep is the committed low. The low is -23c on block: never turn one guess into an automatic second sweep.",
    choices: [
      ["They jab after the dash", "f,n,d,df:2", "Whiff-punish the jab with the electric high; a ducking opponent makes this miss.", "electric"],
      ["They crouch on the wave", "f,F+2", "Demon Paw is the reaching mid Heat Engager. Buffer the dash in recovery; unbuffered startup is slower."],
      ["They stand and freeze", "f,n,d,DF+4", "Confirm the low before 1+2. On block accept the launch punish rather than pressing another button.", "sweep"],
      ["They step right and crouch", "b+4", "Pedal reaches grounded and checks the side after you realign. Do not chase the first step with a blind electric."],
    ],
  },
  {
    name: "Crow entry test", state: "uf+1 leaves MCR plus · Crow 2,2 is punishable outside Heat",
    entries: ["uf+1", "MCR.2,2", "H.MCR.1+2"],
    rule: "After uf+1 is guarded, pause for the defender's choice. In Heat, the Crow high unblockable is a real threat but loses to a crouch. Crow 2,2 checks ducking and can Dash; without Heat it is -14c. Cancel the stance into guard when they have shown a jab or lateral escape.",
    choices: [
      ["They stand still in Heat", "H.MCR.1+2", "High unblockable throw; only while Heat remains. Crouch beats it."],
      ["They duck the Crow high", "MCR.2,2", "Homing two-mid Heat Engager. Hold F on contact only in Heat for Dash; on a plain block it is punishable.", "heatDash"],
      ["They swing into stance", "MCR.3", "Low-crushing mid projectile. Check timing; the normal block state does not make your next press airtight.", "crowCounter"],
      ["They backdash out", "f,F+2", "End the Crow attempt, re-space and use the reaching mid on the next approach."],
    ],
  },
  {
    name: "Plus-frame guard", state: "Electric +5 · b+1+2 +3c · Heat Smash Crow on block",
    entries: ["f,n,d,df:2", "b+1+2", "H.2+3"],
    rule: "Electric pushback changes reach. After Heat Smash on guard, MCR is +11 but an empty stance transition has a punishable cancel; hold back for the guarded +2 to +12 cancel window instead of assuming a free mix at every distance.",
    choices: [
      ["They retaliate at electric tip", "f,F+2", "Reach with the mid only after confirming the jab whiffs; +5 alone does not guarantee it."],
      ["They hard duck the electric", "df+2", "i15 safe mid check. This is not a launch on normal hit."],
      ["They armour into Crow", "H.MCR.1+2", "The Heat high beats armour but loses to crouch. Spend meter only after the armour read."],
      ["They sidewalk after Smash", "MCR.2,2", "Homing pair tracks the lateral exit. On a blocked non-Dash pair you are still punishable."],
    ],
  },
  {
    name: "Wall and wake", state: "b+4 grounded · Crow spike · side tech",
    entries: ["b+4", "MCR.3", "f,F+2"],
    rule: "The wall splat height determines the finish. A high splat supports delayed Crow 3 into pedal; a low splat gets one grounded check. Re-square after a side tech rather than claiming a guaranteed repeat.",
    choices: [
      ["High splat slides", "MCR.3", "Delay the spike until the body begins to fall, then try the pedal only if height remains.", "counterPedal"],
      ["They lie still", "b+4", "Single grounded check, then wait for their next rise."],
      ["They spring kick", "d+3+4", "Backdash to make it whiff before launching; a raw can-can is unsafe.", "canCan"],
      ["They side tech", "f,F+2", "Re-align first. The dash mid catches a late stand but is not a guaranteed oki hit."],
    ],
  },
  {
    name: "Defence and escape", state: "Strong i10, i11 WS and i14 WS punishers",
    entries: ["1,1,2", "ws4,4", "ws2"],
    rule: "Guard long enough to see the final string hit, then take the actual ladder. A ducked high is a whiff, so rise only after the high passes. SSR into immediate crouch is a useful mirror answer to wave pressure, but a realigned dash changes the angle.",
    choices: [
      ["Close standing -10", "1,1,2", "Fast high-high-mid punish. Final mid is -17 if blocked outside a true punish."],
      ["Blocked small low", "ws4,4", "i11 pair; the second hit is slow if the first is guarded. Finish only on a punish."],
      ["Blocked grounded -14 low", "ws2", "Instant Tornado launch. Check pushback before committing.", "rising"],
      ["Their high whiffs over crouch", "ws3", "Rise on the actual whiff, hold F after contact for Crow. Do not pre-commit into a mid."],
    ],
  },
];

export const wake: Guide["wake"] = {
  Wall: [
    ["High wall slide", "MCR.3", "Delay the Crow spike until the fall starts. Recheck height before b+4."],
    ["Low wall slide", "b+4", "Single grounded pedal; stop if a side roll leaves range."],
    ["Side tech", "f,F+2", "Realign first, then cover the stand with the mid."],
    ["Spring kick", "d+3+4", "Backdash to make the kick miss, then punish its recovery.", "canCan"],
  ],
  "Hell's Gate": [
    ["Quick stand", "f,F+2", "Re-space before the mid; Hell's Gate does not grant a guaranteed second strike."],
    ["Stay grounded", "b+4", "Pedal only after confirming they are still close."],
    ["Side roll", "f,F+4", "Track their new position before dashing; do not swing at the original axis."],
  ],
  Hellsweep: [
    ["Immediate rise", "f,F+2", "Mid callout once the opponent respects the next low."],
    ["Stay down", "b+4", "Grounded pedal at close range; compare the wall distance."],
    ["Spring kick", "d+3+4", "Bait the kick with a backdash before punishing.", "canCan"],
  ],
  "Heat Dash": [
    ["They block", "df+2", "Take the mid check at real range. Heat Dash advantage is not unlimited reach."],
    ["They duck", "f,F+2", "Use the mid Heat Engager while meter remains."],
    ["They step", "MCR.2,2", "Homing pair only if still in stance; confirm before holding F."],
  ],
  "Heat Smash": [
    ["They stand in Crow range", "H.MCR.1+2", "Unblockable high in Heat; can be ducked."],
    ["They duck", "MCR.2,2", "Homing mids, or cancel to guard if distance has opened."],
    ["They step out", "f,F+2", "Hold back to leave stance, realign and approach again."],
  ],
};

export const throws: Guide["throws"] = [
  { move: "uf+1+2", break: "1+2", use: "Command throw and side switch. Use when the opponent stands through repeated mids and your own back nears the wall." },
  { move: "1+3", break: "1 or 2", use: "Generic throw to test a stationary guard; check wall side after the break." },
  { move: "2+4", break: "1 or 2", use: "Alternate generic grab. If they duck a throw read, use ff+2 instead of gambling on another grab." },
];

export const tools = toolsFor(positions, {
  "b+1,2": "i12 upright punish. High then mid; unsafe if thrown out on guard.",
  "b+2,3": "i14 high-mid Heat Engager with reach. Check pushback; the opening high misses crouching recovery.",
  "d+3+4": "i15 standing can-can launcher. Blocked at -15; only use as a punish or a sharp low read.",
  "ws4,4": "i11 rising pair. The second hit is a spike and is unsafe if the first is blocked.",
  "ws1,2": "i13 rising mid-mid. Both hits reach a crouching recovery.",
  "ws2": "i14 rising Tornado launcher on a grounded stagger. Slide float timing is separate.",
  "b+4": "Grounded pedal and counter-hit conversion starter; watch side tech after knockdown.",
  "df+1,2": "Mid-high. The second hit is duckable after a guarded first mid; use df+1,4 as a mid branch.",
  "b,f+2,1,2": "Three mids. Opponent can step right before the third hit; delaying it is a callout, not guaranteed pressure.",
});

export const drills = [
  drill("One launch, two axes", 6, ["f,n,d,df:2", "3,1,2", "MCR.4,2,1,UF"], "Randomise on-axis and off-axis electric. Take the early-spin route; remove the extra lift on an angle.", "Ten clean finishes per side without a second Tornado."),
  drill("Rising ladder", 5, ["ws4,4", "ws1,2", "ws2"], "Record -11, -13 and -14 grounded lows, plus an airborne slide. Float the slide with an early rising hit rather than a late ws2.", "Twelve correctly matched punishes, including four floats."),
  drill("Sweep states", 5, ["f,n,d,DF+4,1+2", "H.f,n,d,DF+4,3"], "Switch Heat on and off. The ordinary sweep spends Tornado with 1+2; use 3 only when the Heat bar permits.", "No wrong follow-up in ten randomised states."),
  drill("Burst contact", 5, ["df+3,2,4", "2+3", "MCR.2,2"], "On CH b+4, wait for the three-mid Tornado, dash Burst into contact, then use ws3 into MCR. Hold F on the second Crow mid only after it touches.", "Five contact-confirmed Burst → Dash finishes; no whiffed Burst."),
  drill("Crow cancel", 5, ["uf+1", "MCR.2,2", "H.MCR.1+2"], "Record stand guard, crouch, jab and sidestep after uf+1. Choose Heat high, homing mids or stance exit on the visible read.", "Eight correct choices with no plain Crow 2,2 blocked outside Heat."),
  drill("High-string exits", 5, ["df+1,2", "df+1,4", "b,f+2,1,2"], "Record duck after blocked df+1 and SSR after b,f+2,1. Confirm the defender's movement before choosing the mid branch or delay.", "Ten responses without feeding a free duck or step launch."),
  drill("Wall height", 5, ["MCR.3", "b+4", "H.2+3"], "Compare fresh high, one-hit and low splats. Delay Crow 3 on the high slide, take one pedal on low, and verify that Heat Smash does not wall splat by itself.", "Three correct choices for each wall height on both sides."),
  drill("Wavedash brake", 5, ["f,n,d,df:2", "f,F+2", "f,n,d,DF+4"], "Record electric duck, low block and jab. Dash block between mix attempts; commit to the sweep only after the opponent's standing guard is established.", "Nine responses without a known high into duck or a second sweep into a low block."),
];

export const recall = [
  ["Launch", "Which electric property is the main risk?", "It is a high. A crouch read makes it whiff even though it is plus on guard."],
  ["Punish", "What starts the grounded low launch ladder?", "ws2 at -14; ws4,4 is the i11 rising punish."],
  ["Sweep", "Can the sweep follow-up take another Tornado?", "No. The 1+2 follow-up itself spends Tornado."],
  ["Heat", "What is the Heat-only sweep extension?", "H.f,n,d,DF+4,3; check the Heat bar before choosing it."],
  ["Dash", "When is forward held for Crow Dash?", "On the second hit of MCR.2,2 in Heat, after Burst has made contact."],
  ["Wall", "Why release UF on the Crow string?", "MCR.4,2,1 can wall splat; UF enters the Hell's Gate throw finish."],
  ["String", "Which hit is duckable in df+1,2?", "The second high after the first mid; df+1,4 is the mid check."],
  ["Step", "How does the defender escape the last Laser Scraper hit?", "SSR after the first two guarded mids, then re-block if Devil Jin delays."],
  ["Crow", "How do you answer the Heat Crow unblockable?", "It is a high: duck it. Crow 2,2 is the homing mid counter-read."],
  ["Oki", "Is a second sweep guaranteed after Hell's Gate?", "No. Read the rise, ground stay or side roll first."],
].map(([topic, question, answer]) => ({ topic, question, answer }));

const angles: Record<string, string> = {
  "Devil Jin": "Mirror: SSR into a fast crouch against an unaligned wavedash, but re-block if he corrects the angle. Duck the second hit of df+1,2, step right before Laser Scraper's third mid, and launch the blocked sweep with ws2.",
  Bryan: "Hatchet is only -13: use ws1,2. Walk into his keepout behind guard and launch a real whiff with electric only when he remains upright.",
  Claudio: "Duck 3,2's high on a read; block his approaching ff+4 mid. At a grounded -15 whiff, can-cans reach only if the pushback allows.",
  Kazuya: "Both electrics are highs. SSR-crouch against a single wavedash, then guard if he realigns; a blocked hellsweep earns ws2.",
  Law: "Float a blocked slide immediately rather than waiting for ws2. DSS may cover a crouch, so stand guard before taking the next turn.",
  Shaheen: "Float the airborne slide. His Stealth Step mid checks a crouch; do not fire an electric into it.",
  Xiaoyu: "AOP can duck the electric. Use the mid ff+2 only after her axis is clear; float the airborne AOP slide early.",
  Steve: "His quick highs invite crouch, but the mid branch punishes a premature rise. Stop one dash short and check the whiff before electric.",
};
const kit = defence("devil-jin");
export const focus: Record<string, string> = Object.fromEntries(TEKKEN_ROSTER.map((name) => {
  const key = getMatchupDataName(name);
  const first = kit.plans[name][0];
  return [key, angles[key] ?? `${first.cue}: ${first.timing} Take the confirmed punish, then use ff+2 to check a crouch or electric only after an upright whiff. Verify the side before a second wavedash.`];
}));
