import { r, s, starter, type Distance, type Route, type Starter } from "../tekken/advanced-data";

// Routes follow the current Wavu Season 3 transcription. The compact route is
// deliberately preferred over strict iWS3 / repeated-electric optimals.
export const sources = {
  combos: "https://wavu.wiki/t/Devil_Jin_combos",
  punish: "https://wavu.wiki/t/Devil_Jin_punishers",
  docs: "https://tekkendocs.com/t8/devil-jin/",
  guide: "https://tekkendocs.com/t8/devil-jin/guide",
  frames: "https://okizeme.gg/database/devil-jin",
  video: "https://www.youtube.com/watch?v=jrtsBvNjYmk",
  wallVideo: "https://www.youtube.com/watch?v=f_MLSYXNvDg&t=206s",
  patch: "https://www.tekken-official.jp/tekken_news/?lang=en&p=2425",
};

const spin = s("3,1,2", "Third hit spins; confirm the second high reaches", "T!");
const crowEnd = s("MCR.4,2,1,UF", "Hold up-forward only for the Hell's Gate ender");
const crowWall = s("MCR.4,2,1", "Do not hold up-forward when you need the wall splat", "W!");
const sweepSpin = s("f,n,d,DF+4,1+2", "Second hit spends Tornado", "T!");
const knee = s("ws3", "Hold forward after the knee connects to enter MCR", "Stance");
const crowSpin = s("MCR.3", "Release after the stance starts", "T!");
const closeSpin = s("df+3,2,4", "Three mids; final hit spins", "T!");
const burst = s("2+3", "Dash only after the Tornado body begins falling; Burst must touch", "Heat Burst");
const dash = s("MCR.2,2", "In Heat, hold F on the second mid's contact", "Heat Dash");
const gate = s("f,n,d,df+1,UF", "Finish after Dash; do not start this before the opponent floats");
const regular = (): Route[] => [
  r("Practical", [spin, crowEnd], "After the launch, 3,1,2 spends Tornado early. Enter Mourning Crow manually with f+3 after the spin, then take the grounded ender. This is the low-drop route when the axis changes.", { ref: "combos", numbered: true, reset: "Hell's Gate" }),
  r("Carry", [s("u+1+2", "Laser lift only on a square launch"), spin, crowWall], "Use the extra laser lift for distance. Release up-forward on MCR.4,2,1 if the wall is ahead; the throw ending removes the wall follow-up. Drop the laser lift on an off-axis juggle.", { ref: "combos", numbered: true, carry: true, wall: 0 }),
];

export const starters: Starter[] = [
  starter("electric", "Electric Wind God Fist", "Launch", s("f,n,d,df:2", "High electric; confirm whiff or punish"), "The just-frame high is plus on guard but can be ducked. The regular df+2 command is not this move. Use the practical 3,1,2 spin first; only add strict iWS3 when you can hold the 3 during recovery.", regular()),
  starter("canCan", "Can-can kicks", "Launch", s("d+3+4", "i15 standing launch; two mids"), "Blocked can-cans are punishable. Choose it for a confirmed -15 window or a low read, not as the default neutral mid.", [
    r("Practical", [closeSpin, knee, crowEnd], "df+3,2,4 is the early Tornado. Buffer the crouch, rise with 3, then hold F into MCR and finish. At a nearby wall, omit the knee and take the short splat instead.", { ref: "combos", numbered: true, reset: "Hell's Gate" }),
    r("Carry", [spin, knee, crowWall], "Keep the same post-spin knee, then release UF on the Crow string to preserve the splat. Remove the knee if the opponent reaches the wall first.", { ref: "combos", numbered: true, carry: true, wall: 0 }),
  ]),
  starter("rising", "Alaya rising 2", "Launch", s("ws2", "i14 from crouch · instant Tornado", "T!"), "A grounded blocked low at -14 gives the rising launcher. A blocked airborne slide needs an immediate float instead; ws2 can pass underneath its recovery.", [
    r("Practical", [s("u+1+2", "Dash up first, then lift"), s("3,1", "Mid to high bridge"), s("b,f+2,1,df+2", "Laser ender; no second spin effect")], "Wavu's easier ws2 route. Tornado is already spent by ws2, so the laser ender does not grant another Tornado. Dash up before the laser and ensure the high 3,1 reaches.", { ref: "combos", numbered: true }),
    r("Crow carry", [knee, s("MCR.4,1", "First Crow pair"), knee, crowWall], "The listed knee-to-Crow carry is execution-heavy: hold 3 during recovery for the second instant rising knee. Release UF at the end to preserve the wall send; choose Practical if the cancel is not stable.", { ref: "combos", numbered: true, carry: true, wall: 0 }),
  ]),
  starter("counterPedal", "Demon Steel Pedal CH", "Counter hit", s("b+4", "Confirm counter-hit lift"), "The pedal also hits grounded; normal hit is an oki situation, not this juggle.", [
    r("Practical", [closeSpin, knee, crowEnd], "Wavu's CH b+4 route uses an immediate three-mid Tornado. Confirm the CH before entering it. The knee is a post-spin bridge, not another Tornado.", { ref: "combos", numbered: true, reset: "Hell's Gate" }),
    r("Heat Burst → Dash", [s("df+1", "Mid pickup"), s("2", "Single high bridge"), closeSpin, burst, knee, dash, gate], "Only start after a confirmed CH b+4. Burst after df+3,2,4 has completed Tornado and after a short dash; it must contact before ws3. Hold forward on the second MCR.2,2 mid for Heat Dash, then finish with Hell's Gate. Spend this when the wall is not already close.", { ref: "combos", numbered: true, reset: "Heat Dash" }),
  ]),
  starter("counterShaft", "Devil's Shaft CH", "Counter hit", s("f,F+4", "CH only; long mid"), "On normal hit this is a spacing turn. On block it is not a guaranteed pressure reset.", [r("Practical", [spin, knee, crowEnd], "Take the early spin and one rising knee. Delay the Crow ender until the stance visibly starts.", { ref: "combos", numbered: true, reset: "Hell's Gate" })]),
  starter("counterKnee", "Rising knee CH", "Counter hit", s("ws3", "Confirm CH, hold F into MCR"), "The counter-hit route is not available from an ordinary rising knee punish. The forward transition must occur after contact.", [
    r("Practical", [crowSpin, s("u+1+2", "Lift after MCR spin"), s("3,1", "Keep axis square"), knee, crowEnd], "MCR.3 is the Tornado here. Wavu lists this accessible route below strict repeat-iWS3 variants. Drop the final knee if the wall arrives early.", { ref: "combos", numbered: true, reset: "Hell's Gate" }),
  ]),
  starter("sweep", "Hellsweep", "Special", sweepSpin, "The low is launch punishable at -23c when blocked. The follow-up is available only on hit and immediately spends Tornado. Distinguish this from the Heat-only 3 follow-up.", [
    r("Practical", [s("ws1,1", "Dash first; rising mid into Crow"), crowEnd], "After the sweep follow-up, dash and rise with ws1,1. The second hit enters Mourning Crow. Do not insert another Tornado.", { ref: "combos", numbered: true, reset: "Hell's Gate" }),
    r("Oki first", [knee, crowEnd], "The short rising-knee pickup trades carry for a faster knockdown read. Skip Hell's Gate's UF throw ending if you want to remain next to a near wall.", { ref: "combos", numbered: true, reset: "Hellsweep" }),
  ]),
  starter("heatSweep", "Heat Hellsweep", "Heat", s("H.f,n,d,DF+4,3", "Heat only low follow-up; consumes Heat", "T!"), "The Heat-only follow-up changes the low's reward. Check the Heat bar before input; the ordinary 1+2 follow-up is a different route.", [r("Oki read", [s("b+4", "Only if they stay grounded and close")], "Take position after the Heat extension. The pedal is a fresh wake-up read, not an asserted combo; watch for a roll before pressing.", { ref: "docs", reset: "Hellsweep" })]),
  starter("heatDash", "Crow Heat Dash", "Heat", s("MCR.2,2", "In Heat, hold forward on the second hit", "Heat Dash"), "The Crow mid is -14c if guarded without Dash. Heat Dash changes the blocked state; don't claim a normal-hit launcher from the same animation.", [r("Dash follow-up", [s("3,1,2", "Tornado on the floated target", "T!"), s("ws1,1", "Rising bridge, then hold F into Crow", "Stance"), s("MCR.4,2,1+2", "Heat route's Crow finish")], "Wavu's listed post-Dash launch on hit. Confirm the dash and the opponent's height before 3,1,2; on blocked Dash, take your plus frames instead.", { ref: "combos", numbered: true, reset: "Heat Dash" })]),
  starter("crowCounter", "Mourning Crow 3 CH", "Counter hit", s("MCR.3", "CH confirms the mid spin", "T!"), "Normal hit is a space/oki turn; only counter hit gives the listed air conversion.", [r("Practical", [s("u+1+2", "Dash up first"), s("3,1", "Keep the axis square"), knee, crowEnd], "MCR.3 spent Tornado at the opener. Wavu lists this knee bridge after the laser lift; buffer 3 during recovery before the instant rise.", { ref: "combos", numbered: true, reset: "Hell's Gate" })]),
  starter("parry", "Low parry", "Special", s("df", "Parry the low", undefined, 0), "Use Wavu's dedicated parry route rather than assuming the normal launcher height. Correct axis before the pickup.", [r("Practical", [s("3,1", "Mid then high"), s("2", "Dash jab"), closeSpin], "Wavu lists this compact low-parry conversion. The final Tornado sends to the wall; adjust the last hit if the splat arrives early.", { ref: "combos", numbered: true, reset: "Wall" })]),
];

export const walls: Route[] = [
  r("Clean high splat", [s("f+3", "Enter MCR after a high, fresh splat", "Stance"), s("MCR.3", "Delay until the wall slide begins"), s("b+4", "Grounded pedal after the Crow spike")], "The specialist wall route is height-sensitive: wait for the body to start sliding before Crow 3. If the spin used your wall contact, take the shorter branch.", { ref: "wallVideo", reset: "Wall" }),
  r("One wall hit used", [s("f+3", "Manual MCR entry", "Stance"), s("MCR.3", "Spike only if the body remains high")], "A carry hit has already touched the wall. Shorten to the Crow spike; do not promise the pedal after a low splat.", { ref: "wallVideo", reset: "Wall" }),
  r("Low splat", [s("b+4", "Grounded pedal, close only")], "Take the single grounded pedal as the body falls. Do not restart a three-hit wall string on a collapsing splat.", { ref: "guide", reset: "Wall" }),
  r("Tornado still available", [s("df+3,2,4", "Only on a clean high wall contact", "T!"), s("b+4", "Grounded pedal")], "Spend Tornado only if the wall contact is fresh and high enough. If the second kick hits low, stop and hold position.", { ref: "combos", reset: "Wall" }),
  r("Heat at wall", [s("H.2+3", "Heat Smash; watch the blocked Crow stance", "Heat only")], "Season 3 removes automatic Heat-Smash wall splat. On guard, choose a stance read or hold back to cancel; do not append a wall combo.", { ref: "patch", reset: "Heat Smash" }),
];

export const carry: Distance[] = [
  { name: "At wall", tip: "Already splatted", steps: [], wall: 0, why: "Count wall contacts before choosing a high or low finish." },
  { name: "Close", tip: "One touch", steps: [s("1", "Single jab send", "W!")], wall: 1, why: "Use one fast contact rather than a full Crow string. The jab counts as a wall hit." },
  { name: "Mid", tip: "Crow send", steps: [crowWall], wall: 1, why: "Release UF so MCR.4,2,1 can send them to the wall. UF would enter the throw finish instead." },
  { name: "Far", tip: "Extra lift", steps: [s("u+1+2", "Only while they are still high"), spin, crowWall], wall: 1, why: "Add the laser lift before Tornado for distance. Remove it on a sidewall or off-axis launch." },
];
