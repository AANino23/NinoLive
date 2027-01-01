import { r, s, starter, type Distance, type Route, type Starter } from "../tekken/advanced-data";

// Route notation follows Wavu's Season 3 Clive list. Fyba v3.03.06 independently
// lists the regular, CH and rising families. The video links are category chapters.
export const sources = {
  wiki: "https://wavu.wiki/t/Clive_combos",
  punish: "https://wavu.wiki/t/Clive_punishers",
  guide: "https://tekkendocs.com/t8/clive/guide",
  current: "https://www.fyba.app/tekken8/fighters/clive/combos",
  frames: "https://okizeme.gg/database/clive",
  video: "https://www.youtube.com/watch?v=y9a4nq-m4nw",
  patch: "https://www.tekken-official.jp/tekken_news/?p=3919",
  season: "https://www.tekken-official.jp/tekken_news/?p=2380",
  official: "https://tekken.com/fighters/clive-rosfield",
};

const lift = s("db+1+2,1", "Confirm the sword lift, then Updraft"),
  spin = s("GAR.2,2", "Second Updraft hit spends Tornado", "T!"),
  phxEntry = s("b+2", "Dash after spin; hold forward on hit for Phoenix Shift", "Stance"),
  phxEnd = s("PHX.2,2", "Finish the Phoenix pair; hold back only for carry"),
  core = [lift, spin, phxEntry, phxEnd],
  highFloat = [s("d+1", "Airborne low touch"), s("ws4", "Rise immediately"), ...core];

const regular = (): Route[] => [
  r("Practical", core, "The all-body-size Wavu route. Do not add a dash before GAR.2,2; dash after Tornado, then hold forward on b+2. Stay with this when the launch is off axis.", { ref: "wiki", numbered: true, wall: 1 }),
  r("Higher float", highFloat, "The low touch and rising kick add height-sensitive damage. Use only when the opening height is clean; remove both if they fall below the sword lift.", { ref: "current", numbered: true, wall: 1 }),
  r("Carry", [lift, s("GAR.3", "Updraft strike, no Tornado yet"), s("4,4", "Dash in; forward after the second kick for PHX", "Stance"), s("PHX.2,1", "Tornado at the end of the stance pair", "T!")], "This route branches at Tornado. Choose the remaining wall distance below before adding df+1,2 into PHX.2,2. The high in df+1,2 must catch airborne; shorten to Practical if the body is already low.", { ref: "wiki", numbered: true, carry: true }),
];

export const starters: Starter[] = [
  starter("upper", "Sword uppercut", "Launch", s("df+2", "i15 standing punish"), "Core launch. It is −13 if blocked, so reserve it for a confirmed whiff or punish.", regular()),
  starter("step", "Side-step launcher", "Launch", s("SS.1+2", "Whiff-confirm after step"), "The same normal-launch routes work after a clean sidestep. The move is slow; step, verify the miss, then commit.", regular()),
  starter("orbital", "Evasive jump", "Launch", s("f+3", "i20 jump, −14 on block"), "Do not use as a fake safe orbital. The regular route works; the high-float opener needs a clean axis.", regular()),
  starter("rising", "Rising sword", "Launch", s("ws2", "i15 crouching punish"), "After a grounded low stagger, step left before b+2 or the lift can turn away. Against airborne slides, float with ws4 instead.", [r("Side-correct", [s("b+2", "Short step left, then the high pickup"), ...core], "SSL is movement before b+2, not an extra hit. If spacing is awkward, use the short b+2 → db+1+2,1 → GAR.2,2 route and omit the late Phoenix finish.", { ref: "wiki", numbered: true })]),
  starter("counter", "Counter-hit sword", "Counter hit", s("b+4", "Confirm the CH stun"), "Safe at −9, but the air route only starts on counter hit.", [r("Practical CH", highFloat, "Wavu groups CH b+4, CH b+1 and CH f,F+2. Confirm the counter-hit before d+1; normal hit gives no juggle.", { ref: "wiki", numbered: true })]),
  starter("counterMid", "Counter-hit homing mid", "Counter hit", s("b+1", "Confirm CH before the pickup"), "The homing mid checks sidestep but is −13 on block. The full juggle only follows a counter hit; normal hit is a spacing turn.", [r("Practical CH", highFloat, "Wavu groups this with CH b+4 and CH f,F+2. Confirm the stun, then use d+1 → ws4 only when body height permits.", { ref: "wiki", numbered: true })]),
  starter("counterRush", "Counter-hit forward slash", "Counter hit", s("f,F+2", "Confirm CH at range"), "The long forward slash needs a counter hit for this family. Dash into the d+1 pickup only when the body lands close enough.", [r("Practical CH", highFloat, "Same Wavu CH route as b+4. At tip range, drop the height-sensitive d+1 → ws4 and take the reliable sword lift.", { ref: "wiki", numbered: true })]),
  starter("counterLow", "Counter-hit sweep", "Counter hit", s("db+4", "CH only; −18 on block"), "The low is a hard read. It shares its low-height route with CH d+1+2 and CH PHX.2,1.", [r("Low-height pickup", [phxEntry, lift, spin], "Dash before b+2. This route ends on Tornado because the body is too low for the regular Phoenix finish; take position for the wake-up.", { ref: "wiki", numbered: true, reset: "Wall" })]),
  starter("counterSpace", "Counter-hit spacing sword", "Counter hit", s("d+1+2", "CH only; long homing mid"), "A safe −6 spacing check on block, but only its counter hit gives the low-height pickup.", [r("Low-height pickup", [phxEntry, lift, spin], "Wavu shares this route with CH db+4 and CH PHX.2,1. Dash to b+2 before the sword lift; Tornado ends the juggle.", { ref: "wiki", numbered: true, reset: "Wall" })]),
  starter("heatDash", "Side-step Heat Dash", "Heat", s("SS.2,1", "In Heat, hold forward on the second hit", "Heat Dash"), "The hit-confirmable side-step engager must connect before Dash. On guard the completed string is −15; do not autopilot into it.", [r("Dash launch", [s("b+2", "After Dash, pick up before they drop"), s("2", "One high float"), lift, spin, phxEntry, phxEnd], "Wavu's Heat Dash launch. b+2 and the high float precede the sword lift; Tornado remains GAR.2,2. Omit the high at the wall.", { ref: "wiki", numbered: true })]),
  starter("burst", "Burst extension", "Heat", s("df+2", "Launch with Burst available"), "Burst before Tornado. The extension is a different route, so do not splice it into the normal-lift ender.", [
    r("Burst → Phoenix", [lift, s("GAR.3", "Hit with Updraft before Burst"), s("2+3", "Burst now, after GAR.3 and before Tornado", "Heat Burst"), s("b+2", "Catch the Burst float; hold forward on hit", "Stance"), s("H.u+1+2,2", "Heat-only rekka, hold forward for PHX", "Heat only"), s("PHX.2,1", "Spend Tornado here", "T!"), s("df+1,2", "Dash and hold forward on the high", "Stance"), phxEnd], "Wavu's listed Burst route. The Burst goes immediately after GAR.3; the Heat rekka is only available while Heat remains. If Burst fails to connect, abandon the extension and take oki.", { ref: "wiki", numbered: true, wall: 1 }),
    r("Burst carry fork", [lift, s("GAR.3", "Hit before Burst"), s("2+3", "Burst before Tornado", "Heat Burst"), s("b+2", "Pickup into PHX", "Stance"), s("H.u+1+2,2", "Heat-only rekka into PHX", "Heat only"), s("PHX.2,1", "Tornado; choose distance below", "T!")], "Stop at Phoenix Tornado and choose the remaining distance. A near wall needs a shorter send; a far wall gives room for df+1,2 into PHX.2,2.", { ref: "wiki", numbered: true, carry: true }),
  ]),
  starter("phoenix", "Phoenix entry hit", "Special", s("b+2", "Confirm the high hits, then hold forward for PHX", "Stance"), "On hit, the sword transition links to most Phoenix options. It is a high, so do not autopilot it against a crouch read.", [
    r("Mid finish", [s("PHX.2,2", "Take the direct Phoenix pair")], "TekkenDocs lists the pair as a small combo after b+2. Hold back to cancel the throw transition when you need to preserve wall position.", { ref: "guide", reset: "Wall" }),
    r("Gauge branch", [s("PHX.3,1+2", "Low starter into gauge-building spike")], "Use only after confirming b+2 hit and spacing. The PHX.3+4 slow homing mid does not link here.", { ref: "guide", reset: "Wall" }),
  ]),
];

export const walls: Route[] = [
  r("Fresh splat", [s("f+2,1", "Two hits on a high clean splat"), s("1+2", "Mid Heat Engager before they slide")], "Wavu and TekkenDocs list this standard wall finish. Count any carry hit already touching the wall before choosing it.", { ref: "guide" }),
  r("Short splat", [s("1+2", "Single mid before the body drops")], "Use one hit after a late or low wall slump. Do not force f+2,1 into a falling target.", { ref: "guide" }),
  r("One wall hit used", [s("df+3,1", "Fast close pair, only while splat remains high")], "The first hit is a low: use only on a confirmed wall combo, not as a neutral wall poke. If the body is already sliding, take the one-hit finish.", { ref: "wiki" }),
  r("Tornado unspent", [s("d+1+2", "Wall Tornado on a fresh splat", "T!"), s("f+2,1", "Two-hit catch"), s("1+2", "Final mid")], "Only when the air route did not spend Tornado. A normal GAR.2,2 route has already spent it.", { ref: "guide" }),
  r("Heat wall read", [s("H.f+2,2,1*", "Heat-only charged mid after they stand", "Heat only")], "This is a new pressure read, not a guaranteed wall-combo hit. Charge the last mid against a frozen stand guard for the listed guard break; release early or guard if they step.", { ref: "guide", reset: "Wall" }),
];

export const carry: Distance[] = [
  { name: "At wall", tip: "Already stuck", steps: [], wall: 0, why: "Stop at the splat. A move touching the wall is the first wall hit." },
  { name: "Close", tip: "One short send", steps: [s("db+2,1", "Carry ender before wall contact", "W!")], wall: 1, why: "Use the short pair, then a single wall mid if they slump low." },
  { name: "Mid", tip: "Phoenix carry", steps: [s("df+1,2", "Short dash and hold forward on the high", "Stance"), s("PHX.2,2", "Hold back on finish", "W!")], wall: 1, why: "Wavu's post-Tornado Phoenix chain. If the second hit splats, count it as the first wall contact." },
  { name: "Far", tip: "Full dash", steps: [s("df+1,2", "Full dash after Tornado; hold forward on the high", "Stance"), s("PHX.2,2", "Hold back on finish for travel", "W!")], wall: 1, why: "Same post-Tornado strikes with a longer dash. Use only while the body stays high; shorten to db+2,1 if the wall arrives early." },
];
