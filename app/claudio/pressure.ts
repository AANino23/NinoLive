import { drill, toolsFor, type Guide, type Position } from "../tekken/advanced-data";
import { TEKKEN_ROSTER, getMatchupDataName } from "../tekken/matchup-roster";
import { defence } from "../tekken/advanced-defence";

export const positions: Position[] = [
  {
    name: "Open-range fork",
    state: "Running high +6 · dash mid about neutral",
    entries: ["f,f,F+2", "f,F+4", "b+1"],
    rule: "Make the running approach look identical until the last step. Running 2 is high and duckable on a read; ff+4 is the mid, while b+1 tracks a late step. Brake outside jab range when they pre-duck.",
    choices: [
      ["They stand and freeze", "f,f,F+2", "At +6 on guard, check distance before b+3; the extra frames do not extend its reach."],
      ["They duck the approach", "f,F+4", "Long mid, roughly neutral on block. Confirm CH before f+2,2; that follow-up is very unsafe on guard.", "mini"],
      ["They step the dash", "b+1", "Homing safe mid. Let the pushback create a whiff trap rather than forcing a jab."],
      ["They jab into the approach", "uf+4", "Show a dash block first, then hopkick the missed jab. A raw blocked hopkick is −13.", "hop"],
    ],
  },
  {
    name: "Starburst decision",
    state: "One install outside Heat · replenished while Heat runs",
    entries: ["ub+2", "f+2,2", "STB.f+1+2,1+2"],
    rule: "Gain Starburst with ub+2 on hit or a confirmed f+2,2 punish. The blue state changes the mid launcher and wall string. Season 3 removes Heat-granted Starburst when Heat ends, so check the glow after a spent Dash.",
    choices: [
      ["They hold mid-range guard", "STB.f+1+2,1+2", "Safe mid launcher only while STB is lit. The normal version is punishable and gives no launch.", "star"],
      ["They swing high", "STB.db+1+2", "Evasive mid on a read. On CH Tornado is spent; on normal hit settle for the grounded hit.", "starCrush"],
      ["They sidestep the launcher", "b+1", "Homing check at the same range. Return to guard after the pushback."],
      ["They refuse to press", "SS.4", "Side step low at the wall. It is −12 on block and +6 on hit; do not treat it as guaranteed pressure."],
    ],
  },
  {
    name: "Plus-frame test",
    state: "f+4 +4 · uf+2 +4c",
    entries: ["f+4", "uf+2", "b+3"],
    rule: "A +4 block does not make a slow mid airtight. Record jab, duck and sidestep separately. Use a fast mid only when the body is in range; retreat when the plus move pushed too far.",
    choices: [
      ["Immediate jab at +4", "df+2", "i14 mid counter-hit launch if close, but −13 on block. Use after seeing the jab habit, not every turn.", "counter"],
      ["They wait for df+2", "b+3", "i13 knee mid. The delayed second kick catches a late challenge, but the full string is −12."],
      ["They step the mid", "b+1", "Homing mid reaches farther than the knee; confirm the axis before the next dash."],
      ["They duck after the leap", "uf+2", "Hold down on recovery to enter crouch for a new rising mix. The transition is a stance choice, not a guaranteed hit."],
    ],
  },
  {
    name: "Wall seal",
    state: "df+3 hit confirm · STB guard break",
    entries: ["df+3,1", "df+3,2", "STB.f,F+3,2*"],
    rule: "Check the first mid before committing to df+3,1. The other finish is high and can be ducked after guarding the first hit. The charged Starburst dash string can break guard but is steppable during the charge.",
    choices: [
      ["First mid hits", "df+3,1", "Confirm the second mid for the wall splat; blind commitment is −14."],
      ["They duck the high finish", "df+3,1", "Keep the mid branch. Do not autopilot df+3,2 after a blocked first kick."],
      ["They hard guard with STB", "STB.f,F+3,2*", "Charge the final hit for guard break. Stop using it if they step before release."],
      ["They step the charge", "b+1", "Track the side exit with the homing mid, or cancel your advance into guard."],
    ],
  },
  {
    name: "Close defence",
    state: "Small windows and escape choices",
    entries: ["db+2,1", "ws1,1", "b+1+2"],
    rule: "Claudio's large mids start too slowly to mash out. Crouch jab a predictable high, sidestep then guard a linear follow-up, or wait and take the guaranteed punish. Armour loses to low and throw.",
    choices: [
      ["They repeat a high", "db+2,1", "i11 special-mid then mid. The second hit is safe but only guaranteed on counter hit."],
      ["A low is blocked", "ws1,1", "i12 rising mid-high. If they remain very low or you expect a crouch, take the single mid."],
      ["A long mid whiffs", "uf+4", "Launch the confirmed standing recovery. After pushback, test reach before committing." , "hop"],
      ["They keep walking", "b+1", "Safe homing mid. Do not use the power crush against a low/throw read."],
    ],
  },
];

export const wake: Guide["wake"] = {
  Wall: [
    ["Quick stand", "b+1", "Homing mid covers a sideways stand. Re-square before pressing."],
    ["Stay grounded", "d+1+2", "Use the single mid only when still close. A late body may roll clear."],
    ["Spring kick", "uf+4", "Backdash first, launch the whiff on confirmation.", "hop"],
    ["Crouch at wall", "SS.4", "One low after they respect the mid; block means a −12 punish."],
  ],
  "Heat Dash": [
    ["Immediate stand", "b+3", "Check knee range after Dash. Guard when the knockback has separated you."],
    ["Side roll", "b+1", "Track the new side with the homing mid; do not presume another grounded hit."],
    ["Wake-up kick", "uf+4", "Brake, let the kick miss and then launch.", "hop"],
  ],
  "Heat Smash": [
    ["Stand guard", "b+1", "Use the homing mid to hold the side, then decide whether to spend the remaining Heat."],
    ["Stay down", "d+1+2", "Single grounded check only after confirming they did not roll away."],
    ["Side tech", "f,F+4", "Re-align first. The long mid catches a retreat but can be stepped if you rush it."],
  ],
  Starburst: [
    ["They chase immediately", "b+1", "Homing check after f+2,2 has installed STB."],
    ["They duck the blue glow", "STB.f+1+2,1+2", "Mid launcher is the callout when they crouch in front of you.", "star"],
    ["They retreat", "f,F+4", "Take space with the mid, then verify the next punish range."],
  ],
  "b+1": [
    ["Run back in", "uf+4", "Let the approach whiff in b+1 pushback first.", "hop"],
    ["Stand still", "f,F+4", "Dash mid to retake space without giving them a free high duck."],
    ["Step", "b+1", "Repeat homing only if they continue to walk at this range."],
  ],
};

export const throws: Guide["throws"] = [
  { move: "uf+1+2", break: "1+2", use: "Command throw and side switch when your back approaches the wall. Show the mid first so they stand." },
  { move: "1+3", break: "1 or 2", use: "Generic throw to check a frozen guard; no guaranteed mix after a blocked plus move." },
  { move: "2+4", break: "1 or 2", use: "Generic side switch. Compare the new wall side before choosing the follow-up." },
];

export const tools = toolsFor(positions, {
  "1,2": "i10 punish. Two highs; stop if they recover crouching.",
  "f+2,2": "i12 standing punish with reach and Starburst gain. −26 if thrown on guard.",
  "3,2": "i14 mid-high Heat Engager. The high is duckable after a blocked first hit.",
  "uf+4": "i15 crouch-catching launcher. Check tip range before using it as a whiff punish.",
  "ws4": "i11 rising mid for a tight low block or airborne slide float.",
  "ws1,1": "i12 rising punish; second hit high. With Starburst, ws1,2 is the mid wall option.",
  "ws2": "i15 rising launcher on a grounded stagger, not a slide float.",
  "ub+2": "Safe mid that grants Starburst on hit; use after a sidestep guard.",
  "d+1,2": "Mid-mid Tornado. In Starburst it is plus on block but can be stepped left between hits.",
});

export const drills = [
  drill("One route, three launches", 6, ["uf+4", "df+1,2", "df+2"], "Randomise hopkick, two-mid punish and CH uppercut. Convert only on the correct spark and use the same early b+2 spin.", "Ten correct conversions with no normal-hit df+2 juggle attempt."),
  drill("Dash pickup rhythm", 5, ["f,F+4", "b+3", "db+1+2"], "Buffer the first forward during recovery. Compare the Wavu double-kick spin with the shorter early-spin route.", "Eight clean pickups per side; remove a knee when axis changes."),
  drill("Burst contact count", 5, ["2+3", "b+4,2"], "On a launch route, watch the dash jab touch before Burst, then hold forward on the second b+4,2 mid for Dash.", "Five Burst-after-jab, Dash-on-contact finishes without an early wall splat."),
  drill("Guarded high branch", 5, ["3,2", "df+3,2", "df+3,1"], "Record opponent duck after each blocked first mid. Duck the high yourself, then swap the offensive recording to the mid ender.", "Ten recognition punishes without ducking the mid branch."),
  drill("Starburst state", 4, ["ub+2", "STB.f+1+2,1+2", "H.2+3"], "Gain STB outside Heat, enter Heat, spend Dash, then watch the icon when Heat ends. Use only the powered launcher while lit.", "No unpowered Cross Arm mistaken for a safe launcher."),
  drill("Wall height", 5, ["df+3,2", "uf+3+4,2", "d+1+2"], "Record clean, one-hit and low splats. Remove the last hit as the body falls; test both sidewalls.", "Three correct endings per splat height on both sides."),
  drill("Low block ladder", 5, ["ws4", "ws1,1", "ws2"], "Record −11, −12 and −15 lows plus a sliding airborne recovery. Float slides with ws4.", "Ten matching crouching punishes without a late ws2 on a slide."),
  drill("Running fork", 5, ["f,f,F+2", "f,F+4", "b+1"], "Record duck, step and stand guard. Choose the long mid, homing mid or running high on the visible response.", "Nine choices without running high into a known duck."),
];

export const recall = [
  ["Heat", "What happens to Heat-granted Starburst when Heat ends?", "It ends with Heat in Season 3; confirm the glow again."],
  ["Launch", "Which two i15 mids launch a crouching recovery?", "uf+4 and df+1,2; the latter is −15 on block."],
  ["CH", "Can normal-hit df+2 be converted?", "No. Confirm the counter-hit before routing."],
  ["Dash", "When do you Burst on the extended launch?", "After the dash jab contacts; hold forward on b+4,2's second mid for Dash."],
  ["High", "What is the alternate to a ducked running 2?", "ff+4, the approaching mid, or stop and guard."],
  ["String", "What can be ducked after blocked 3 or df+3?", "The second hit of 3,2 and df+3,2 is high; use the mid branch to catch duck."],
  ["Wall", "What changes after an extra wall hit?", "Shorten the clean df+3,2 → uf+3+4,2 wall route."],
  ["Low", "What is the rising launch window?", "ws2 at −15 on grounded low recovery. Float airborne slides with ws4."],
  ["Starburst", "Which mid launcher is safe only with STB?", "STB.f+1+2,1+2 is −9. The unpowered string is −14."],
  ["Step", "Which side escapes d+1,2 between hits?", "Step left between the two mids; guard again if Claudio delays."],
].map(([topic, question, answer]) => ({ topic, question, answer }));

// The shared defensive recordings identify the opponent-specific first cue.
// Add Claudio's response rather than recycling another guide's focus text.
const angles: Record<string, string> = {
  Claudio: "Mirror: duck 3,2's high, step left between d+1,2, and do not chase the b+1 pushback with a blind hopkick.",
  Law: "Float the blocked slide with ws4; guard the rising mid branch before attacking. Make DSS whiff before committing to uf+4.",
  Shaheen: "Float the blocked slide with ws4. His rising mid can cover the crouch, so stand guard on the next recording.",
  Xiaoyu: "AOP slide is airborne: float immediately with ws4. Hold the hopkick until her recovery actually rises.",
  Lee: "A deep blocked slide permits the float; tip slide may recover safely. Confirm depth before ws4.",
  Bryan: "Block Hatchet into ws1,1; do not spend ws2 on a small low. Step the repeated mid only after identifying the ender.",
  Kazuya: "Guard the sweep low into ws2, then realign. Take b+1 against the realigned dash, not a pre-emptive high.",
  King: "Break the throw first. Use 3,2 on a nearby standing whiff only if the high reaches; use uf+4 after a larger miss.",
  Steve: "His fast highs invite a duck, but check for the mid branch. Use b+3 knee to challenge a genuine reset, not a string gap.",
  Nina: "Her close strings can re-align a step. Guard once after the cancel, then punish the actual low with the rising ladder.",
  Yoshimitsu: "Brake after a single knee to bait Flash. Let it miss, then hopkick; the wall changes which side to approach.",
  "Armor King": "Watch the throw break before stepping. A whiffed high gives hopkick, while his low stance needs a mid check.",
};
const kit = defence("claudio");
export const focus: Record<string, string> = Object.fromEntries(
  TEKKEN_ROSTER.map((name) => {
    const key = getMatchupDataName(name);
    const first = kit.plans[name][0];
    return [key, angles[key] ?? `${first.cue}: ${first.timing} Use Claudio's b+1 to hold a lateral exit, then uf+4 only on a confirmed whiff.`];
  }),
);
