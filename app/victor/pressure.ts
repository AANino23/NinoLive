import {
  drill,
  toolsFor,
  type Guide,
  type Position,
} from "../tekken/advanced-data";

// Frames: okizeme.gg/api/victor. Stance reads: TekkenDocs Season 3 guide
// (v3.00.02) and anti-strat. Checked 21 December 2026.
export const positions: Position[] = [
  {
    name: "Iai",
    state: "No guard · db cancels · d ducks highs",
    entries: ["3+4", "2,2,2", "f,f,F+1+2", "f+4,2~D", "uf+1,1~D"],
    rule: "He cannot block in Iai. Enter after a hit or a plus transition. Against a −3 or worse entry a throw beats everything except IAI.d and IAI.f. Cancel with db when the read is wrong.",
    choices: [
      [
        "They press",
        "IAI.4,2",
        "Low into high. Natural combo on counter hit and jails on hit. TekkenDocs: the answer to power crush or Heat activation.",
      ],
      [
        "They duck",
        "IAI.d+1",
        "i18 mid Heat Engager, 0 on block. Catches a step right and hits grounded.",
      ],
      [
        "They stand",
        "IAI.d+1+2",
        "Two lows, tracks fully and knocks down. −29 if blocked, so only on a real read.",
      ],
      [
        "They hold guard",
        "IAI.d+2",
        "+4 on block with chip damage and returns to Iai. Loses to a step right.",
      ],
      [
        "They mash",
        "IAI.3",
        "Power crush from frame 8. −13 if blocked.",
      ],
      [
        "Fast check",
        "IAI.2",
        "Tracks both ways, −9 on block. Counter hit gives u+1+2.",
        "almace",
      ],
    ],
  },
  {
    name: "Perfumer",
    state: "No guard · df crouch-dashes · 3+4 to Iai",
    entries: ["2,1~F", "ws1+2~F", "b+1~F", "db+1,1~F", "f+3"],
    rule: "Only enter after a hit unless you are reading a press. Every transition can be checked with a fast mid. Manual f+3 parries punches on frames 5–10.",
    choices: [
      [
        "They press",
        "PRF.2,2",
        "i12 mid pair into Iai, −4 on block. Tracks to his weak side only.",
      ],
      [
        "They hold guard",
        "PRF.1",
        "His best low. −12 on block, +4c on hit, +14g on counter hit.",
      ],
      [
        "They duck",
        "PRF.1+2",
        "i25 mid, +6 on block. Hits grounded. Hold d for Iai.",
      ],
      [
        "Low crush",
        "PRF.3",
        "Heat Engager knee. Low crush 11–23. −8 on block.",
        "gentleman",
      ],
      [
        "Close throw",
        "uf+1+2",
        "Floor-break throw. Available from Perfumer. Break 1+2.",
      ],
    ],
  },
  {
    name: "Plus 8",
    state: "After 1, 1,1, 1,2 or ws1+2 hits",
    entries: ["1", "1,2", "ws1+2"],
    rule: "TekkenDocs: at +8, d+2 and f+1+2 can no longer be stepped. Use the turn for a Heat Engager or a frame trap.",
    choices: [
      [
        "They step",
        "d+2",
        "i18 mid, +0 on block. Heat Dash launches when Heat is active.",
        "llawfrodedd",
      ],
      [
        "They press",
        "1+2",
        "Frame trap. Counter hit launches. −9 on block.",
        "eden",
      ],
      [
        "They hold guard",
        "f+1+2",
        "+3 on block and engages Heat on hit.",
        "durandal",
      ],
      [
        "They duck",
        "uf+1,1",
        "Two mids. Hold f for Perfumer or d for Iai only after a hit.",
      ],
    ],
  },
  {
    name: "Running",
    state: "f,f,F · weak to a step right",
    entries: ["f,f,F+2", "f,f,F+1+2"],
    rule: "Both run moves lose to a step right. Show uf+2 and ub+2 first so they stop stepping.",
    choices: [
      [
        "They hold guard",
        "f,f,F+2",
        "+2 on block. Hold d to enter Iai. Counter hit launches.",
        "running",
      ],
      [
        "They stand",
        "f,f,F+1+2",
        "Two lows into Iai at +4. Counter hit is +15g. −14 if blocked.",
      ],
      [
        "They step right",
        "ub+2",
        "Season 3 move. Tracks his weak side, −5 on block, holds f into Perfumer.",
      ],
      [
        "They step left",
        "uf+2",
        "Homing mid, −9 on block.",
      ],
    ],
  },
  {
    name: "Wall in Heat",
    state: "Opponent on the wall · Heat active",
    entries: ["f+4,2~D", "H.db+1+2", "H.IAI.d+2"],
    rule: "His Iai mix-up is strongest at the wall. Heat Longinus keeps him +8 in Iai. Mix the low knockdown with the mid splats.",
    choices: [
      [
        "They hold guard",
        "H.IAI.d+2",
        "+5 on block in Heat with chip damage, back into Iai.",
      ],
      [
        "They stand",
        "IAI.d+1+2",
        "Two lows that knock down. −29 if blocked.",
      ],
      [
        "They duck",
        "IAI.1,1+2",
        "Mid then high, +3 on block. The high is a natural combo and splats.",
      ],
      [
        "Heat check",
        "H.db+1+2",
        "Heat-only mid into Iai at +6 on block. Partially uses the remaining Heat.",
      ],
    ],
  },
  {
    name: "Defence",
    state: "Break their pressure",
    entries: ["b+2", "f+3", "b+1+2"],
    rule: "His i10 gadget, the punch parry and the power crush each beat a different habit. Use them on a read, not on every turn.",
    choices: [
      [
        "Fast button",
        "b+2",
        "i10 high, recoverable damage only. Counter hit leaves them unable to block for 14 frames.",
        "strobe",
      ],
      [
        "Repeated punch",
        "f+3",
        "Punch parry on frames 5–10 into Perfumer at +15 to +20.",
      ],
      [
        "Delayed string",
        "b+1+2",
        "Power crush from frame 7. −9 on block.",
        "failnaught",
      ],
      [
        "Low string",
        "df",
        "Low parry gives the instant-Tornado route.",
        "parry",
      ],
      [
        "Highs at range",
        "db+4",
        "High crush low that tracks his weak side. Counter hit launches.",
        "sweep",
      ],
    ],
  },
];
export const wake: Guide["wake"] = {
  "Flying Gentleman": [
    [
      "Stay down",
      "f+1+2",
      "Durandal hits grounded opponents and is +3 on block.",
      "durandal",
    ],
    [
      "Quick rise",
      "f+3",
      "Enter Perfumer as they stand. Mix PRF.1 with PRF.1+2.",
    ],
    [
      "Back roll",
      "f,f,F+2",
      "Run in with the +2 mid. Hold d for Iai.",
    ],
  ],
  Knockdown: [
    [
      "Stay down",
      "f+1+2",
      "Hits grounded and engages Heat on hit.",
      "durandal",
    ],
    [
      "Rise and press",
      "d+2",
      "Mid, +0 on block. Heat Dash launches in Heat.",
      "llawfrodedd",
    ],
    [
      "Side roll",
      "uf+2",
      "Homing mid. −9 on block.",
    ],
  ],
  "Iai at the wall": [
    [
      "Stand guard",
      "IAI.d+1+2",
      "Two lows into a knockdown. −29 if blocked.",
    ],
    [
      "Duck",
      "IAI.d+1",
      "Mid Heat Engager. Also catches a step.",
    ],
    [
      "Press",
      "IAI.4,2",
      "Low into high. Natural combo on counter hit.",
    ],
  ],
};
export const throws: Guide["throws"] = [
  {
    move: "uf+1+2",
    break: "1+2",
    use: "Romancing Chaser breaks floors. His only throw with a 1+2 break. Available from Perfumer.",
  },
  {
    move: "1+3",
    break: "1 or 2",
    use: "Generic throw.",
  },
  {
    move: "2+4",
    break: "1 or 2",
    use: "Generic throw that sends them off-axis to his right.",
  },
];
export const tools = toolsFor(positions, {
  "df+1":
    "Mid check, −2 on block. Extend with df+1,1 only on a hit.",
  "df+4,2":
    "Mid into high gunshot, −3 on block. Wall crush on hit. TekkenDocs: the farthest carry ender.",
  "2,2,2":
    "Ends high. They can duck the last hit. Transitions to Iai on hit or block.",
  "d,df,f+2":
    "Amour Shaft. High, −3 on block, always into Iai. Beats a late duck with IAI.3.",
  "b+1+4":
    "Long panic mid, −21 on block. No guaranteed follow-up.",
  "f+4,1":
    "i14 Heat Engager. The high second hit can be ducked. Remember f+4,2.",
  "IAI.1,2,2":
    "−18 on full block and the opponent is left crouching. Interrupt after the second hit to stop the float.",
  "u+1+2":
    "Teleport overhead. −20 on block, −4 in Heat. Breaks floors.",
});
export const drills = [
  drill(
    "Staple loop",
    5,
    ["df+2", "df+4,2", "IAI.4,2", "db+1,1~F", "PRF.2,2", "IAI.2", "b+3,1"],
    "Launch with df+2 and run the Iai to Perfumer loop on both sides. Hold forward on Emerald Cut every time.",
    "Eight full combos in ten on each side.",
  ),
  drill(
    "Burst timing",
    4,
    ["df+2", "IAI.2", "2+3", "db+1,1~F", "PRF.3~F", "f+1+2"],
    "Burst straight after the IAI.2 Tornado, then Emerald Cut and the Heat Dash from Flying Gentleman.",
    "Five clean Burst → Dash routes in a row.",
  ),
  drill(
    "Instant Tornado",
    4,
    ["df", "db+3", "df+4,2", "IAI.1,2,2"],
    "Low parry and db+3 already spin them. Dash, df+4,2 and finish with Clarent. Never use IAI.2 for a second Tornado.",
    "Ten in a row without a dropped pickup.",
  ),
  drill(
    "Iai read",
    5,
    ["f+4,2~D", "IAI.4,2", "IAI.d+1", "IAI.d+1+2", "IAI.d+2"],
    "Record press, duck, stand and step after f+4,2 into Iai. Answer each one.",
    "Ten correct reads in a row.",
  ),
  drill(
    "Perfumer flowchart",
    4,
    ["2,1~F", "PRF.2,2", "PRF.1", "PRF.1+2"],
    "Confirm 2,1 first. Then mix the low and the plus mid.",
    "Never enter Perfumer from a blocked 2,1.",
  ),
  drill(
    "Crouch punish",
    4,
    ["ws4", "uf+1,1", "ws3,2", "ws1"],
    "Random lows from −11 to −16. Match the rising punish to the frames.",
    "Ten correct punishes without a drop.",
  ),
  drill(
    "Wall finish",
    4,
    ["f,F+2", "4,3,2", "uf+1,1", "f+2,2,1,1"],
    "Splat with the Tornado still unused, then with it spent. Delay the last 2 of 4,3,2.",
    "Three of each without a whiff.",
  ),
  drill(
    "Step right check",
    4,
    ["f,f,F+2", "ub+2", "uf+2"],
    "Record a step right after the run. Answer with ub+2 and a step left with uf+2.",
    "Five step reads in a row.",
  ),
];
export const recall = [
  ["Punish", "What punishes −15?", "df+2 launches. Wavu lists 73 with the knee route."],
  ["Punish", "−13 and they recover crouching?", "uf+1,1. Both hits are mid."],
  ["Punish", "−14?", "f+4,1 for Heat. The second hit is high."],
  ["Crouch", "Fastest crouch launch?", "ws1 at −15."],
  ["Crouch", "−14 low?", "ws3,2. TekkenDocs: 9 more than uf+1,1, with a knockdown."],
  ["Tornado", "Which hit spends Tornado in the staple?", "IAI.2 after PRF.2,2."],
  ["Burst", "When do you Burst for Burst → Dash?", "Right after the IAI.2 Tornado, ten hits in."],
  ["Heat", "Which engagers launch on Heat Dash?", "f+1+2, d+2 and PRF.3. Pick up with instant ws2."],
  ["Stance", "Can Victor block in Iai or Perfumer?", "No. Enter after a hit or a plus transition."],
  ["Escape", "How do you beat f,f,F+2?", "Step right. He covers it with ub+2 or uf+2."],
  ["Interrupt", "His fastest gadget?", "b+2, i10. Counter hit leaves them unable to block for 14 frames."],
  ["Wall", "Tornado unused at the wall?", "f,F+2, then 4,3,2 with the last hit delayed."],
].map(([topic, question, answer]) => ({ topic, question, answer }));

export const focus: Record<string, string> = {
  Alisa:
    "Her chainsaws and backdash make your mids whiff. Let the strings finish and launch the blocked b+3+4. Check Destructive Form transitions with IAI.1.",
  Anna: "She is strong at close range. Keep her out with 1+2 and db+4. Do not enter Iai against her fast pokes.",
  "Armor King":
    "His strings are linear. Use the power crush on his delayed hits and run at him with f,f,F+2 when he backs up.",
  Asuka:
    "She reverses your strikes. Use lows from Perfumer and throws when she waits. Launch her blocked strings with df+2.",
  Azucena:
    "Her running high is ducked by IAI.d. Block the kick, duck the high and rise into ws1.",
  Bob: "His crouch dash beats your highs. Use mids like df+1 and uf+1,1. Low parry the predictable dash low.",
  Bryan:
    "Block Hatchet at −13 and take uf+1,1. Do not enter a stance when he has frames. Use b+1+2 against his delayed strings.",
  Claudio:
    "Duck his running high on a read and rise into ws1. Step right against his linear mids.",
  Clive:
    "Wait out the reach. Launch the whiff with df+2 or f,F+2 at range.",
  "Devil Jin":
    "IAI.d ducks the electric but not the hellsweep. Guard the sweep and rise into ws1.",
  Dragunov:
    "Stand through his two mids and duck the last high. Rise into ws1 as it passes. Check Sneak with IAI.1.",
  Eddy: "Check Relax with df+1. Punish his blocked kicks with uf+1,1 so both mids land.",
  Fahkumram:
    "His knees outrange you. Make them whiff and launch with f,F+2. Do not run into him.",
  Feng: "Kenpo makes your moves whiff. Stay in guard and check the stance with fast mids.",
  Heihachi:
    "Block his low and punish from crouch. Do not enter Iai against his electric.",
  Hwoarang:
    "Check flamingo with df+1. Use the power crush on his delayed kicks.",
  "Jack-8":
    "Wavu's big-body wall route is df+1, 1, df+3+4. The floor break uses 2,1 into PRF.2,2,1+2.",
  Jin: "Block his low at −14 and take ws3,2. Step right against his linear strings.",
  Jun: "Make her finish the keep-out string. Launch with df+2 only when you see the stop.",
  Kazuya:
    "Back up from the wavedash. Rise into ws1 after a blocked hellsweep. Do not run into his electric.",
  King: "His throws beat Iai at minus frames. Break the obvious grabs and keep stances for after hits.",
  "Kuma / Panda":
    "Use Wavu's big-body wall route: df+1, 1, df+3+4. Last Note breaks floors.",
  Kunimitsu:
    "Step her linear approach. Use b+2 against the knife strings and punish with df+2.",
  Lars: "Check his stance transitions with df+1. Duck the high after a blocked low and rise into ws1.",
  Law: "Low parry the slide or block it and rise into ws1. Stand against the crouch mid.",
  Lee: "Block the mid first, then duck the high. Launch the whiff with ws1.",
  Leo: "Stop after one poke to check her stance. IAI.d ducks the stance highs.",
  Leroy:
    "He parries jabs. Use kicks and stance mids instead of 1,1. Throw him when he waits.",
  Lidia:
    "Step her linear stance strikes. Check the transitions with df+1.",
  Lili: "Her backdash makes you whiff. Chase with f,f,F+2 only when she is not stepping.",
  "Miary Zo":
    "Track the changing angle with b+4 or uf+2. Do not chase with linear highs.",
  Nina: "Low parry her low string. Duck the jab after the low and rise into ws1.",
  Paul: "With Paul pinned, df+2 launches a blocked Deathfist. Low parry his sweep.",
  Raven:
    "He stays at long range. Use 1+2 and db+4 to keep him out and run in only after a hit.",
  Reina:
    "React to Sentai and check it with df+1. Use the power crush on her delayed strings.",
  "Roger Jr.":
    "Stand for the tail mid. Low parry the obvious low and launch.",
  Shaheen:
    "Block his slide and rise into ws1. Check Stealth Step with df+1.",
  Steve:
    "Almost only punches. f+3 parries them and b+1+2 absorbs them. Step his linear jabs.",
  Victor:
    "Mirror. Step right on the run. Check every stance transition with df+1 and throw a −3 Iai entry.",
  Xiaoyu:
    "Check Phoenix with low-hitting mids like IAI.d+1. Step left after a −2 Hypnotist entry.",
  Yoshimitsu:
    "Bait Flash by stopping after one hit. Launch the miss with df+2.",
  Zafina:
    "Her stances make you whiff. Delay your strings and use mids on Mantis.",
};
