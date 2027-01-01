import { drill, toolsFor, type Guide, type Position } from "../tekken/advanced-data";
import { TEKKEN_ROSTER, getMatchupDataName } from "../tekken/matchup-roster";
import { defence } from "../tekken/advanced-defence";

export const positions: Position[] = [
  {
    name: "Sword range gate",
    state: "Mid screen · long whiff punish",
    entries: ["df+1", "1+2", "f+1+2"],
    rule: "Clive's long sword controls space, but df+1 is linear. Show a dash guard, check their lateral habit, then whiff-punish the committed swing. f+1+2 reaches farther than df+2 but is −12 if guarded.",
    choices: [
      ["They swing into the backdash", "df+2", "Confirm standing recovery before the i15 launch; use f+1+2 if the whiff is too far.", "upper"],
      ["They hold range and guard", "d+1", "Low check is +2 on hit, −13 on block. Enter close pressure only after seeing the hit."],
      ["They sidestep the poke", "db+1", "Homing high, so stop if they crouch. Dash a little before a linear sword to change its tracking."],
      ["They rush from far", "1+2", "i13 safe Heat Engager. At −9 on block, return to movement rather than taking a false turn."],
    ],
  },
  {
    name: "Phoenix Shift fork",
    state: "f+4 or b+2 forward · stance choices",
    entries: ["f+4", "PHX.2", "PHX.4"],
    rule: "Phoenix Shift is a commitment. f+4 becomes actionable after 15 frames, but standing guard arrives at frame 35; stance attacks can be delayed. From b+2, hold forward on contact. Use guard instead of forcing every entry.",
    choices: [
      ["They jab the entry", "PHX.4", "i15 high-crushing low can beat a high read. It is −13 if blocked; wait into guard when they stop pressing."],
      ["They stand and wait", "PHX.2", "Fast stance mid; −9 on guard, +4 on hit. Watch for sidestep before repeating 1+2."],
      ["They duck the high entry", "PHX.1+2", "Safe homing mid Heat Engager, but slow enough to interrupt if you entered at disadvantage."],
      ["They freeze at range", "PHX.3+4", "Slow homing mid gives +7 on guard and crouches them. Be ready to stop if they interrupt before it arrives."],
    ],
  },
  {
    name: "Full-crouch tax",
    state: "Low d+1 hit or deliberate crouch",
    entries: ["d+1", "FC.df+2", "ws3"],
    rule: "d+1 forces crouch at +2 on hit. The homing FC.df+2 low is −13, while the mid ws3 is safe and splats. Mix only after confirming range; a crouch without a prior hit is not a frame trap.",
    choices: [
      ["They stand and freeze", "FC.df+2", "Homing low is +3c on hit; take the new position rather than claiming a juggle."],
      ["They low-block on cue", "ws3", "Safe homing mid, but i20. Do not rush it into a quick jab."],
      ["They jab after d+1", "1+2", "Use only when the low connected and you have left crouch; crouch jab can still contest."],
      ["They back away", "f+1+2", "Whiff-punish the retreating poke, not the empty backdash. Confirm reach."],
    ],
  },
  {
    name: "Heat rekka budget",
    state: "Heat active · choose mid or gauge",
    entries: ["H.u+1+2", "H.f+2,2,1*", "H.PHX.2,1+2"],
    rule: "Heat-only strings consume the remaining Heat timer. The charged f+2,2,1 finish guard breaks at +11, but there is an interrupt gap after the second block. Make them respect the uncharged mid before spending the charge.",
    choices: [
      ["They turtle through two mids", "H.f+2,2,1*", "Charge only after conditioning. If they jab the gap or step, return to the uncharged finish or stop."],
      ["They attack the rekka gap", "H.u+1+2,2", "Use the early mid branch only on a read; the first Heat rekka is −12 on block."],
      ["They freeze in Phoenix Shift", "H.PHX.2,1+2", "Heat-only mid pair is +4 on guard. Check their step before looping stance."],
      ["They threaten low at the wall", "H.PHX.2+3", "Stance Heat Smash is mid and faster than the standing Smash; use only while Heat remains."],
    ],
  },
  {
    name: "Wings of Light brake",
    state: "3+4 flight · low-parry travel",
    entries: ["3+4", "WOL.1", "WOL.3"],
    rule: "WOL moves backward or forward with b or f. Its low parry activates during movement; down-back, down or down-forward cancels into r53 recovery in the move feed. Cancel only after the opponent has committed; the flight is not an instant block.",
    choices: [
      ["They swing underneath", "3+4", "Move through the low read, then check the actual parry before choosing a follow-up."],
      ["They whiff a long mid", "WOL.2", "Airborne hit leads to the attack throw; verify their height before committing."],
      ["They wait for flight", "WOL.4", "Return to Phoenix Shift, then pause for their reaction. Do not force a strike into a ready guard."],
      ["They step the flight", "1+2", "Cancel with down-back, down or down-forward and wait through recovery; check with the safe mid only once you are free."],
    ],
  },
  {
    name: "Wall and gauge",
    state: "Clean splat · Zantetsuken level check",
    entries: ["f+2,1", "1+2", "1+4"],
    rule: "Count wall contacts before the finish. Normal clean splat uses f+2,1 into 1+2; low slump gets one hit. Hold Zantetsuken below level 2 rather than spending it for a weak ender.",
    choices: [
      ["They quick stand", "1+2", "Fast mid catches immediate pressure habits; it is safe but gives up the turn on guard."],
      ["They stay down", "d+1+2", "Grounded check only at close range; side roll can clear it."],
      ["They spring kick", "df+2", "Backdash to make the kick miss, then launch the recovery.", "upper"],
      ["They sidestep at the wall", "db+1", "Homing high checks a standing side exit. If they duck, keep the mid wall space."],
    ],
  },
];

export const wake: Guide["wake"] = {
  Wall: [
    ["Quick stand", "1+2", "Mid check after re-squaring; do not assume the splat combo is still active."],
    ["Stay grounded", "d+1+2", "Confirm they did not side roll before the grounded check."],
    ["Spring kick", "df+2", "Brake, backdash the kick, then punish its recovery.", "upper"],
    ["Side tech", "db+1", "Homing high only if they stand. Guard instead if they crouch."],
  ],
  "Heat Dash": [
    ["Immediate stand", "1+2", "Take the mid at the new spacing; Dash does not guarantee a second launcher."],
    ["Side roll", "PHX.1+2", "Re-align first, then check the roll with a homing mid if Phoenix Shift is active."],
    ["Wake-up kick", "df+2", "Wait for the kick to whiff before launching.", "upper"],
  ],
  "Heat Smash": [
    ["Stand guard", "d+1", "Low check after the Smash reset; block means a −13 punish."],
    ["Stay grounded", "d+1+2", "Only at close range and after a confirmed stay-down."],
    ["Side tech", "db+1", "Homing high tracks a stand. Return to guard if they duck."],
  ],
};

export const throws: Guide["throws"] = [
  { move: "uf+1+2", break: "1+2", use: "Command throw from standing, crouch or PHX. Use after a mid made them stand; check wall side after the knockdown." },
  { move: "1+3", break: "1 or 2", use: "Generic homing throw against a guard, not a guaranteed answer after a minus stance entry." },
  { move: "2+4", break: "1 or 2", use: "Side switch on hit or break. Choose it when the wall behind Clive is the larger threat." },
];

export const tools = toolsFor(positions, {
  "1,2": "i10 standing punish and Zantetsuken gain; the second hit is a mid and it is unsafe if guarded.",
  "2,1": "i12 standing wall splat, both hits high. Use only on upright recovery.",
  "1+2": "i13 safe mid Heat Engager. Modest reward on normal hit; −9 on guard.",
  "df+1,2,1": "i14 wall splat with a high middle hit. Use on standing punishment, not into a duck read.",
  "df+2": "i15 standing launch. Check pushback before committing.",
  "ws4": "i11 rising mid; float an airborne slide.",
  "ws1,2": "i13 rising double mid, wall splat and gauge gain.",
  "ws2": "i15 rising launch on a grounded low stagger.",
  "f+1+2": "i16 long Heat Engager for pushback and long whiffs, but −12 on guard.",
  "b+3": "Parry starts at frame 5. Choose gauge or damage response after a read, not as a universal escape.",
});

export const drills = [
  drill("Launch height", 5, ["df+2", "db+1+2,1", "GAR.2,2", "b+2", "PHX.2,2"], "Random guard, whiff and crouch. Launch only on a confirmed −15 or whiff; finish the all-size route ten times per side.", "Ten clean finishes, with the dash after Tornado."),
  drill("Rising axis", 5, ["ws2", "b+2", "db+1+2,1"], "Block a grounded −15 low, rise with 2, step left and pick up with b+2. Repeat near each side wall.", "Eight of ten pickups without turning away."),
  drill("CH or no route", 4, ["b+4", "f,F+2", "d+1", "ws4"], "Set jab and guard at random. Continue only when the sword counter hit gives the air stun.", "No d+1 → ws4 attempt on normal hit."),
  drill("Burst before spin", 5, ["GAR.3", "2+3", "b+2", "H.u+1+2,2", "PHX.2,1"], "Run the Heat route with the Burst after GAR.3 and before the PHX Tornado. Reset when the Burst fails to touch.", "Eight clean Burst contacts with one Tornado each."),
  drill("Wall contact count", 4, ["f+2,1", "1+2", "d+1+2"], "Set fresh, one-hit and short wall splats. Choose full, short or single-hit finish from the actual body height.", "Nine of ten correct finish choices."),
  drill("Phoenix exit", 4, ["f+4", "PHX.2", "PHX.4", "PHX.1+2"], "Alternate delayed stance mid, high-crushing low and no-attack guard. Record which response the dummy used.", "Ten stance entries with no automatic low into a block."),
  drill("Wings brake", 4, ["3+4", "WOL.2", "WOL.4"], "Set low, long mid and wait. Move in WOL, cancel with down-back on a wait read, and press only after recovery.", "No attempted instant block during the cancel recovery."),
  drill("Heat charge gap", 4, ["H.f+2,2,1*", "H.f+2,2,1"], "Set the dummy to jab after the second blocked mid, then to freeze. Only charge when the freeze is confirmed.", "Five charged guard breaks without eating the jab."),
  drill("Slide or stagger", 4, ["ws4", "ws2"], "Randomise Law slide with a grounded −15 low. Float the airborne slide immediately; launch the grounded stagger.", "Eight of ten correct rising choices."),
  drill("Gauge spend", 3, ["1+4", "2,1"], "Start at one bar then at level two. Take the i12 punish when the gauge is low; commit the gauge finish only on a confirmed opening.", "No level-one spend on a blocked guard."),
];

const angles: Record<string, string> = {
  Clive: "Mirror: duck f+2,1's high on a read, stand for f+2,2,2 and step the linear sword before df+2. Use ws2 after a confirmed high whiff, not during the mid branch.",
  Law: "Block the slide and float with ws4 while Law is airborne. Guard the mid approach; make him commit before f+1+2 at range.",
  Shaheen: "Slide is an immediate ws4 float on a deep block. On Stealth Step, wait for the mid before trying to interrupt.",
  Xiaoyu: "AOP slide needs the early ws4 float. Do not blindly swing df+1 into AOP; use 1+2 after she stands.",
  Paul: "Deathfist pushback can invalidate df+2. Test f+1+2 reach after a close block, otherwise take space with guard.",
  Claudio: "Duck his 3,2 high after the first mid. Step left between Starburst d+1,2, then confirm the whiff before Clive's sword punish.",
  Victor: "Re-enter after the gun string finishes. Stay in guard during Iai movement, then use the long f+1+2 on a real whiff.",
  Steve: "Do not swing into Flicker counters. Backdash the entry, watch the Ducking cancel, then check with a mid when he returns upright.",
};
const kit = defence("clive");
export const focus: Guide["focus"] = Object.fromEntries(
  TEKKEN_ROSTER.map((opponent) => {
    const key = getMatchupDataName(opponent);
    const first = kit.plans[opponent][0];
    return [key, angles[key] ?? `${first.cue}: ${first.timing} After that response, check range before Clive's df+2; use f+1+2 only on a confirmed distant whiff.`];
  }),
);

export const recall: Guide["recall"] = [
  { topic: "Launch", question: "Where does the dash go in the reliable route?", answer: "After GAR.2,2 Tornado, before b+2 into Phoenix Shift." },
  { topic: "Heat", question: "When does Burst go in the listed extension?", answer: "After GAR.3 hits and before PHX.2,1 Tornado." },
  { topic: "Wall", question: "What if the opponent is already sliding down?", answer: "Use one 1+2 mid instead of forcing f+2,1." },
  { topic: "Defence", question: "What changes against an airborne slide?", answer: "Float with ws4 immediately; ws2 is for grounded −15 recovery." },
];
