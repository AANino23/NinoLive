import { r, s, starter, type Distance, type Route, type Starter } from "../tekken/advanced-data";

// Wavu's Season 3 list and Tetsu's guide agree on the shared launcher family.
// RyzingSol's chapters identify situations, not an exact timestamp for each route.
export const sources = {
  wiki: "https://wavu.wiki/t/Claudio_combos",
  current: "https://www.fyba.app/tekken8/fighters/claudio/combos",
  guide: "https://tekkendocs.com/t8/claudio/guide",
  frames: "https://okizeme.gg/database/claudio",
  video: "https://www.youtube.com/watch?v=3tqdHjcWUnE",
  heatVideo: "https://www.youtube.com/watch?v=x8r6a-WFbhA",
  patch: "https://www.tekken-official.jp/tekken_news/?lang=en&p=2425",
  latest: "https://www.tekken-official.jp/tekken_news/?lang=en&p=3921",
};

const ff4 = s("f,F+4", "Buffer first forward during launch recovery"),
  knee = s("b+3", "Stay square; knee pickup"),
  jab = s("f+2", "Fast high bridge"),
  b2 = s("b+2", "Early spin", "T!"),
  lowSpin = s("db+1+2", "Catch before they fall", "T!"),
  pairSpin = s("b+4,4", "Second kick spins", "T!"),
  carryPair = s("df+3,2", "Mid → high; keep axis"),
  wallPair = s("b+4,2", "Mid pair to send"),
  run = s("f,f,F+2", "Run in only after confirming the spin"),
  burst = s("2+3", "Burst after dash jab catches, before ender", "Heat Burst"),
  dash = s("b+4,2~F", "Hold forward on second mid's contact", "Heat Dash"),
  short = [b2, ff4, knee, jab, wallPair],
  broad = [ff4, knee, carryPair, pairSpin, s("1", "Dash jab"), run],
  reliable = [ff4, knee, s("uf+3+4", "Double-kick float"), lowSpin, run];

const normal = (withBurst = false): Route[] => [
  r("Practical", short, "Spin early, then take the mid pair. Choose this on a new launcher or off-axis hit; no microdash knee to drop.", { ref: "guide", numbered: true }),
  r("Open stage", reliable, "Use the forward dash kick immediately, then the knee and double kick. db+1+2 is Tornado; run only once the body starts falling.", { ref: "wiki", numbered: true, carry: true }),
  r("Carry", broad, "Keep df+3,2 aligned before the two-kick Tornado. Dash once for the jab, then running 2. If the wall is close, stop before that jab.", { ref: "wiki", numbered: true, carry: true, wall: 0 }),
  ...(withBurst ? [r("Burst → Dash", [ff4, knee, s("b+3", "Microdash knee"), s("uf+3+4", "Double-kick float"), lowSpin, s("1", "Dash jab before Burst"), burst, dash, s("d+1+2", "Mid finish after Dash")], "Extended listed df+1,2 route: after the first knee, microdash to make the second touch. Dash jab must connect before Burst; hold forward on the second b+4,2 mid for Dash. Omit the extra knee and use the practical route if axis or wall distance threatens the pickup.", { ref: 2157, numbered: true, wall: 1 })] : []),
];

export const starters: Starter[] = [
  starter("hop", "Hopkick", "Launch", s("uf+4", "i15 mid · catches crouch"), "The stable standing or crouching punish at −15. A blocked hopkick is −13; do not use it as a free turn.", normal()),
  starter("double", "Double Impact", "Launch", s("df+1,2", "Confirm both mids"), "At i15 this reaches a crouching recovery. A blocked second hit is −15, so commit on a punish or confirmed whiff.", normal(true)),
  starter("star", "Starburst Cross Arm", "Launch", s("STB.f+1+2,1+2", "STB required"), "Safe mid launcher at −9 only with Starburst. The unpowered string is −14 and does not grant this launch.", normal()),
  starter("rising", "Rising 2", "Launch", s("ws2", "Blocked low at −15"), "Rise on the stagger; don't substitute the standing hopkick when you are still crouched.", [
    r("Practical", [knee, s("b+3", "Dash knee"), s("b+3", "Close knee"), s("uf+3+4", "Double-kick float"), lowSpin, run], "Dash before the second knee; the third knee is close. Catch the falling body with uf+3+4 into Tornado, then run. Remove a knee near the wall.", { ref: "current", numbered: true }),
  ]),
  starter("counter", "Counter-hit uppercut", "Counter hit", s("df+2", "Confirm CH spark"), "i14 mid, −13 on block. Normal hit gives pressure, not a juggle; only route after the counter-hit launch.", normal()),
  starter("starCrush", "Starburst evasive mid", "Counter hit", s("STB.db+1+2", "Confirm CH spin", "T!"), "Starburst is consumed by this evasive mid outside Heat. Tornado is already spent; a normal hit has only a small grounded follow-up.", [
    r("Post-spin carry", [ff4, knee, jab, ff4, s("3,2", "Heat Engager send")], "Turn to face the launch side before the first ff+4. Do not attempt another Tornado; finish with the mid-high only on an airborne target.", { ref: "wiki", numbered: true, carry: true }),
    r("Short", [ff4, knee, jab, wallPair], "Take the mid pair when the second ff+4 would hit the wall too early.", { ref: "guide", numbered: true }),
  ]),
  starter("heatDash", "Heat Dash from 3,2", "Heat", s("3,2~F", "In Heat · hold forward on high", "Heat Dash"), "The i14 mid-high is an engager. Confirm both hits before holding forward; the second hit is duckable on a blocked first mid.", [
    r("Guaranteed close", [s("3+4", "After Dash, take the grounded hit")], "The short post-Dash hit is listed for H.3,2~F. At range, keep the +5 on guard instead of chasing a late grounded hit.", { ref: "wiki", reset: "Heat Dash" }),
    r("Mid reach", [s("d+1+2", "Mid follow-up on grounded target")], "Choose the mid on the confirmed Dash knockdown when 3+4 is awkward. Do not call this a fresh launcher.", { ref: "wiki", reset: "Heat Dash" }),
  ]),
  starter("heatLow", "Low Heat Smash", "Heat", s("H.2+3", "Heat only · low then mid", "Heat only"), "Only while Heat remains. It is −14 on block; do not promise a Season 2 wall splat from Heat Smash.", [
    r("Take position", [s("b+1", "Cover their standing advance")], "After the knockdown, move into b+1 range and watch for a side roll before pressing. This is a new oki read, not a guaranteed hit.", { ref: "frames", reset: "Heat Smash" }),
  ]),
  starter("long", "Homing mid knockdown", "Special", s("b+1", "Catch lateral movement"), "Safe homing mid with pushback. Use the forced space to bait their run-in, not as a true combo starter.", [
    r("Whiff trap", [s("uf+4", "Only after their response misses")], "Backdash or sidestep guard after b+1. Launch only once their chase whiffs; if they hold ground, return to spacing.", { ref: "guide", reset: "b+1" }),
  ]),
  starter("mini", "Counter-hit approach", "Counter hit", s("f,F+4", "CH only"), "On counter hit the long mid grants a guaranteed fast follow-up; normal hit is a spacing turn.", [
    r("Starburst", [s("f+2,2", "Guaranteed on CH; grants STB")], "Buffer f+2 during ff+4 recovery. Confirm CH before committing: f+2,2 is −26 on block.", { ref: "wiki", reset: "Starburst" }),
  ]),
  starter("kickCH", "Counter-hit 4,3", "Counter hit", s("4,3", "Second high counter hits"), "Low crush through a predictable low, but both hits are high. Do not make this a neutral autopilot.", [
    r("Heat entry", [s("3,2", "Guaranteed mid-high Heat Engager")], "Confirm the second kick's counter-hit stun before 3,2. The first 3 is mid; the second hit is high if they guard instead.", { ref: "wiki", reset: "Starburst" }),
  ]),
  starter("swayCH", "Delayed knee counter hit", "Counter hit", s("b+3,n,3", "CH on delayed second kick"), "The delay catches a challenge after the knee. The full string is −12 if blocked.", [
    r("Heat entry", [s("3,2", "Guaranteed on CH")], "Only on the delayed kick's counter hit. On a blocked string, take the opponent's i12 punish instead.", { ref: "wiki", reset: "Starburst" }),
  ]),
  starter("axeCH", "Axe kick counter hit", "Counter hit", s("f+4", "CH only"), "The +4 block state is pressure; a counter hit creates a separate grounded follow-up.", [
    r("Grounded low", [s("db+3", "Guaranteed after CH axe kick")], "Take the low on the knockdown, then watch their wake-up. It does not start a fresh air combo.", { ref: "guide", reset: "Wall" }),
  ]),
  starter("airSpin", "High vault", "Special", s("f+3+4", "High starter"), "The high vault gives an immediate spin route. It is a high, so omit it against a crouch read.", [
    r("Instant Tornado", [lowSpin, s("f,F+4", "Sidestep right, then dash kick"), knee, jab, ff4, s("3,2", "Heat Engager send")], "Tornado is spent by db+1+2. Sidestep right before ff+4 to keep the side aligned, then use 3,2 as the send. Remove the second dash kick near the wall.", { ref: "wiki", numbered: true, carry: true }),
  ]),
  starter("starGround", "Starburst mid on normal hit", "Special", s("STB.db+1+2", "Normal hit; STB required"), "On normal hit this is a grounded mini conversion. The counter-hit spin has a separate longer route.", [
    r("Grounded hit", [s("3+4", "Single grounded follow-up")], "Confirm the normal hit before the kick. On counter hit choose the spent-Tornado starter instead.", { ref: "wiki", reset: "Wall" }),
  ]),
  starter("parry", "Low parry", "Special", s("df", "Catch the low", "T!", 0), "Low parry uses the post-Tornado route. Correct the side before ff+4.", [
    r("Post-parry", [ff4, knee, jab, ff4, s("3,2", "Finish only when airborne")], "Tornado is spent on the parry. One dash kick too many can splat early, so remove the second near a wall.", { ref: "guide", numbered: true }),
  ]),
];

export const walls: Route[] = [
  r("Clean splat", [s("df+3,2", "Mid then high at fresh splat"), s("uf+3+4,2", "Finish as body slides")], "Use the full wall string only when no extra hit has touched the wall. If df+3 lands late, stop before the final punch.", { ref: "guide" }),
  r("One hit used", [s("df+3,2", "Fast wall pair")], "A Dash or carry hit has already connected at the wall. Shorten to the two-hit pair before they drop.", { ref: "guide" }),
  r("Two hits used", [s("d+1+2", "Single mid wall hit")], "Take one grounded mid. Don't insert another string into a collapsing splat.", { ref: "guide" }),
  r("Off axis", [s("b+1", "Re-square, then cover stand")], "When the sidewall has turned them, hold the wall and cover their stand with the homing mid rather than guessing a triple hit.", { ref: "guide", reset: "Wall" }),
  r("Tornado available", [s("b+2", "Spin at wall", "T!"), s("STB.b+4,3,2", "STB-only wall finish")], "Spend the fresh Tornado first. The long wall finish needs Starburst or active Heat; otherwise take df+3,2 into uf+3+4,2.", { ref: "guide" }),
  r("Starburst wall", [s("STB.b+4,3,2", "Spend STB after fresh splat")], "Use the Starburst wall string only with a high, clean splat. The unpowered b+4,3,2 has different recovery and reward.", { ref: "guide" }),
];

export const carry: Distance[] = [
  { name: "At wall", tip: "Already stuck", steps: [], wall: 0, why: "Stop the air route at the splat and count wall contacts already made." },
  { name: "Close", tip: "One touch", steps: [s("f+2", "Single jab send", "W!")], wall: 0, why: "Use one fast hit to splat. If it lands after the wall contact, switch to One hit used." },
  { name: "Mid", tip: "Mid pair", steps: [s("b+4,2", "Carry without Heat Dash", "W!")], wall: 0, why: "The mid pair reaches farther than a jab. Release forward outside Heat so the move does not spend Dash." },
  { name: "Far", tip: "Run after Tornado", steps: [pairSpin, s("1", "One dash jab"), run], wall: 1, why: "The second kick is Tornado. Dash once, jab to hold height, then run. If running 2 splats, count that as the first wall hit." },
];
