import {
  drill,
  toolsFor,
  type Guide,
  type Position,
} from "../tekken/advanced-data";

// Frames: okizeme.gg/api/nina. Pressure, frame traps and defensive tips:
// TekkenDocs Season 3 guide by Lalo (v3.01). Checked 21 December 2026.
export const positions: Position[] = [
  {
    name: "Sidestep",
    state: "SS.1 · cancel with f for crouch dash or b for Sway",
    entries: ["1,2", "df+1,2", "b+2,2,2", "SS.1"],
    rule: "SS.1 is −10 on block, so it is her pressure starter and not a poke. Cancel it into a crouch dash or Sway to stay plus. TekkenDocs: a clean cancel leaves her around +5 to +7, and after 1,2 hits the cancel is +11, which makes SS.1 uninterruptible.",
    choices: [
      [
        "They press",
        "d,df,f+1",
        "i14 high, +1 on block. Counter hit launches for +47a.",
        "hellbringer",
      ],
      [
        "They hold guard",
        "df+1,2",
        "Mid into a jabbing high that jails. −5 on block. Cancel into SS or crouch dash after it.",
      ],
      [
        "They duck",
        "d,df,f+3",
        "Slide that high crushes. −20 to −11 on block, so it is launch punishable. Spaced out it is safer.",
        "sideslip",
      ],
      [
        "They mash",
        "SS.1+2",
        "Sidestep mid. Sidestep adds at least nine frames, so it hits late. Counter hit launches.",
        "sidestep",
      ],
      [
        "Low mix",
        "SS.4",
        "i20 low, −14 on block and +6 on hit. High crushes from frame 6.",
      ],
    ],
  },
  {
    name: "Crouch dash",
    state: "Hold f from df+1,2, 1+4, 3+4 or SS.1 · qcf and ws moves",
    entries: ["df+1,2", "1+4", "3+4", "SS.1"],
    rule: "Keep holding forward for qcf moves. Release for while-standing moves. Her chain throws and floor break are also here. TekkenDocs lists ws4, qcf+1, qcf+1+2 and qcf+3 as the best options.",
    choices: [
      [
        "They press",
        "d,df,f+1",
        "Counter hit launches. Wavu: take the Siren's Kiss pickup.",
        "siren",
      ],
      [
        "They stand",
        "f+1+3",
        "Crab Hold chain throw from the dash. Break 1. TekkenDocs: the chain deletes grey health.",
      ],
      [
        "They duck",
        "ws4",
        "i11 rising mid, −4 on block and +7 on hit. ws4,3,1+2 is guaranteed on counter hit.",
      ],
      [
        "They sidestep",
        "d,df,f+2",
        "Heat Engager that tracks to her weak side. −8 on block. Flips them over on hit.",
        "shutUp",
      ],
      [
        "Low check",
        "d,df,f+4",
        "i14 knee, −8 on block and +6 on hit.",
      ],
    ],
  },
  {
    name: "Sway",
    state: "Evasive · auto-blocks lows · d,db,b",
    entries: ["d,db,b", "SS.1", "df+3,2"],
    rule: "Sway evades and blocks lows automatically. Loop it by cancelling into a sidestep, or use it to make a move whiff and answer with df+2. TekkenDocs: stand your ground with normal ws moves if Sway auto-blocks a low.",
    choices: [
      [
        "They whiff",
        "df+2",
        "Evade with Sway, then launch with Silent Uppercut. −7 on block, so it is safe if they guard.",
        "uppercut",
      ],
      [
        "They stand",
        "d,db,b+4",
        "Ice Pick spins them on a normal hit. −12 on block.",
        "ice",
      ],
      [
        "They hold guard",
        "d,db,b,B+1+3",
        "Betrayer. Unbreakable throw with short range. TekkenDocs: use it in wall oki.",
      ],
      [
        "Parry read",
        "b+1+3",
        "Parries mid and high punches and kicks. −6 on block. Damage is 25 plus half of theirs.",
      ],
    ],
  },
  {
    name: "Plus 8",
    state: "After 1, 1,2 or b+2,2,2 on counter hit",
    entries: ["1", "1,2", "b+2,2,2"],
    rule: "1,2 is +8 on hit. Cancel it into sidestep for +11, or go for a counter hit with the 4 extension. TekkenDocs: the 4 cannot be interrupted at immediate timing, so only a duck beats it.",
    choices: [
      [
        "They press",
        "1,2,4",
        "Counter hit on the 4 launches. Wavu lists 26 damage.",
        "bermuda",
      ],
      [
        "They duck",
        "1,2,1+2",
        "Mid extension that catches a duck and splats at the wall. −14 on block, so only on a read.",
      ],
      [
        "They hold guard",
        "SS.1",
        "Cancel into sidestep and Snakeshot. +11 after a hit means they cannot mash it.",
      ],
      [
        "Fast homing",
        "b+2,2,2",
        "i12 homing high string. The first two hits jail. +14 on counter hit leaves a guaranteed f+3+4,1.",
      ],
    ],
  },
  {
    name: "Heat",
    state: "Heat active · amplified guns",
    entries: ["H.f+3+4,2", "H.b+1+2", "H.ws1,1+2", "H.SS.1+2,1+2"],
    rule: "TekkenDocs: the constant threat of 100 or more from a Heat gun wall splat makes the opponent block. Mix the chip strings with the Heat Smash. Step left against her Heat Smash, since it nearly homes to the right.",
    choices: [
      [
        "Chip",
        "H.f+3+4,2",
        "Mid knee into amplified guns. −6 on block and safe. It is also her counter hit follow-up.",
      ],
      [
        "Pressure",
        "H.b+1+2",
        "Shockwave Palm into guns. Deletes recoverable health. 0 on block.",
      ],
      [
        "Wall",
        "H.ws1,1+2",
        "Mid into amplified guns that splat from further away. −2 on block.",
      ],
      [
        "Sidestep",
        "H.SS.1+2,1+2",
        "Jails from the first block and does large chip damage. −2 on block.",
      ],
      [
        "Smash",
        "H.2+3",
        "Heat Smash. Fast, high crushes and tracks to her weak side. TekkenDocs: a full combo on hit.",
      ],
    ],
  },
  {
    name: "Wall",
    state: "Opponent on the wall",
    entries: ["SS.1", "ws1,1+2", "db+1+2"],
    rule: "TekkenDocs: they cannot backdash out of SS.1 range at the wall. Cancel SS.1 and mix the splats with the Betrayer throw.",
    choices: [
      [
        "They hold guard",
        "SS.1",
        "No backdash escape. Cancel into crouch dash with f.",
      ],
      [
        "They press",
        "b+2,2,2",
        "Homing, so a sidestep does not help them. +14c on counter hit.",
      ],
      [
        "They duck",
        "ws1,1+2",
        "Mid then high that splats. Jails from the second block. −9 on block.",
      ],
      [
        "They stand",
        "d,db,b,B+1+3",
        "Unbreakable Betrayer from Sway. Short range, so use it right after the splat.",
      ],
    ],
  },
  {
    name: "Defence",
    state: "Break their pressure",
    entries: ["4,4", "SS.2", "b+1+3"],
    rule: "Her fast counter-hit launcher, her evasive launcher and the parry each beat a different habit. Use them on a read, not on every turn.",
    choices: [
      [
        "Fast launcher",
        "4,4",
        "i11 high-high that launches on counter hit. −7 on block. TekkenDocs: her way to interrupt charged moves.",
      ],
      [
        "Linear move",
        "SS.2",
        "Evasive i13~14 mid launcher from sidestep. −14 on block.",
      ],
      [
        "Delayed string",
        "f+1+2",
        "i17 power crush mid that splats. −14 on block.",
      ],
      [
        "Low string",
        "df",
        "Low parry gives the instant-Tornado route.",
        "parry",
      ],
      [
        "Mid check",
        "df+1",
        "i13~14 uppercut, −1 on block. Beats a lazy high.",
      ],
    ],
  },
];
export const wake: Guide["wake"] = {
  "Flip over": [
    [
      "Stay down",
      "d,df,f+2",
      "qcf+2 hits grounded and flips them again. −8 on block.",
      "shutUp",
    ],
    [
      "Quick rise",
      "ws4",
      "Rising mid as they stand. +7 on hit, −4 on block.",
    ],
    [
      "Back roll",
      "f,F+2",
      "Sunset Strike. Long high, −4 on block, +32a on hit.",
    ],
  ],
  "Wall oki": [
    [
      "Stand guard",
      "d,db,b,B+1+3",
      "Betrayer is unbreakable. Short range, so close in first.",
    ],
    [
      "Duck",
      "ws1,1+2",
      "Mid then high that splats again.",
    ],
    [
      "Press",
      "b+2,2,2",
      "Homing string that catches a sidestep. +14c on counter hit.",
    ],
  ],
};
export const throws: Guide["throws"] = [
  {
    move: "d,db,b,B+1+3",
    break: "Unbreakable",
    use: "Betrayer from Sway. Short range. TekkenDocs: the setup after a wall combo.",
  },
  {
    move: "df,df+1",
    break: "1+2",
    use: "Elbow Smash breaks floors. Her only throw with a 1+2 break.",
  },
  {
    move: "f+1+3",
    break: "1",
    use: "Crab Hold. Chains from the crouch dash and deletes grey health.",
  },
  {
    move: "f+2+4",
    break: "2",
    use: "Backhand Slap. The second chain throw. Also deletes grey health.",
  },
  {
    move: "2+4",
    break: "1 or 2",
    use: "Over the Back Toss. Sends them to the other side. She recovers back turned.",
  },
  {
    move: "df+2+4",
    break: "2",
    use: "Reverse Neck Breaker. i11 and removes recoverable health.",
  },
];
export const tools = toolsFor(positions, {
  "1,2":
    "i10 high-high, −3 on block. Cancel into sidestep. SS.1 after a hit is +11.",
  "df+1":
    "i13~14 mid check, −1 on block. Base of df+1,2.",
  "f+3+4":
    "i14 knee that cannot be parried. −6 on block. Extend with f+3+4,2 for guns or f+3+4,1 for the Heat Engager.",
  "db+3":
    "i20 low, −13 on block. Counter hit knocks down and gives a guaranteed f,f,F+3 or qcf+2.",
  "db+2":
    "i24 homing mid and her main combo tool. −5 on block, +61a on counter hit.",
  "b+3,4":
    "i18 mid then high. Fully hit confirmable, +14 on hit for f+3+4,1.",
  "d,DF+4":
    "Wipe the Floor. i20 knockdown low from crouch with a guaranteed follow-up. −37 if blocked.",
});
export const drills = [
  drill(
    "Staple pickup",
    5,
    ["df+2", "d,df,f+1", "d,db,b+4", "uf+4", "ws1", "f+1+2"],
    "Launch with df+2, run two qcf+1 pickups, spend the Tornado with Sway 4, then step right for four instant ws1s.",
    "Eight full combos in ten on both sides.",
  ),
  drill(
    "Somersault route",
    4,
    ["df+2", "uf+4", "uf+3", "df+3,2", "b+3+4,3", "d,df,f+4,3,1+2"],
    "Knee, Snake and Somersault for the Tornado, then Lapwing Kiss Shot. Do not use it if the wall is close.",
    "Ten in a row without a dropped ender.",
  ),
  drill(
    "Swallowtail route",
    4,
    ["uf+4", "uf+3", "df+3,2", "db+2", "f+2,1,3", "f+1+2"],
    "Cancel the Snake into Sway, take db+2 and Swallowtail. It whiffs off-axis left, so keep them centred.",
    "Eight clean ones in ten.",
  ),
  drill(
    "Sidestep cancel",
    5,
    ["1,2", "SS.1", "d,df,f+1", "df+1,2"],
    "Confirm 1,2, cancel into sidestep for +11 and mix Snakeshot with qcf+1. Then do the same from df+1,2.",
    "Five clean cancels in a row.",
  ),
  drill(
    "Standing punish",
    4,
    ["1,4", "db+1+2", "b+1,4", "f+3+4,1", "df+2", "db+3+4"],
    "Random blocked moves from −10 to −18. Match the punish to the frames.",
    "Ten correct punishes without a drop.",
  ),
  drill(
    "Crouch punish",
    4,
    ["ws4", "ws1,1+2", "FC.df+2", "ws2", "ws3+4"],
    "Random lows from −11 to −18. Do not use df+2 against a crouching recovery.",
    "Ten correct punishes without a drop.",
  ),
  drill(
    "Wall finish",
    4,
    ["ws1,1+2", "SS.1", "b+3+4,3", "1,2,1+2", "d,df,f+2"],
    "Splat with the Tornado unused and then spent. Use Wavu's wall list for each case.",
    "Three of each without a whiff.",
  ),
  drill(
    "Sway read",
    4,
    ["d,db,b", "b+1+3", "d,db,b+4", "d,db,b,B+1+3"],
    "Evade a move with Sway, then answer with df+2. Mix the parry and Betrayer.",
    "Five whiff punishes in a row.",
  ),
];
export const recall = [
  ["Punish", "What punishes −10?", "1,4 for damage. 1,2 does less but is +8 and cancels into sidestep."],
  ["Punish", "−11?", "db+1+2. It is a Heat Engager that wall splats."],
  ["Punish", "−12?", "b+1,4. Long reach and +7 on hit."],
  ["Punish", "−14?", "f+3+4,1 for Heat. b+3+4,1+2 does the most damage."],
  ["Punish", "−15 against a standing recovery?", "df+2 launches. b+1+4 reaches farther but is −15 on block."],
  ["Crouch", "−11 low?", "ws4. ws4,3,1+2 is guaranteed on counter hit."],
  ["Crouch", "−13 low?", "ws1,1+2. Mid then high, and it splats."],
  ["Crouch", "−14 low?", "FC.df+2. It deletes grey health."],
  ["Tornado", "Which move spends the Tornado in the df+2 staple?", "Sway 4, d,db,b+4. Somersault b+3+4,3 does it in the other lists."],
  ["Stance", "How plus is SS.1?", "−10 raw. A clean cancel is about +5 to +7, and +11 after a 1,2 hit."],
  ["Throw", "Which throw cannot be broken?", "Betrayer, from Sway with d,db,b,B+1+3."],
  ["Heat", "What does a Heat Dash combo match?", "The f+3 counter hit combo, according to TekkenDocs."],
].map(([topic, question, answer]) => ({ topic, question, answer }));

export const focus: Record<string, string> = {
  Alisa:
    "Her chainsaw strings are linear. Stay on guard, step right and punish the whiff with df+2.",
  Anna:
    "Beat her at range 0 with 1,2 and df+1. Do not mash against her mids after SS.1.",
  "Armor King":
    "His strings are slow and linear. Sidestep right with SS.2 and punish with db+3+4.",
  Asuka:
    "She reverses strikes. Mix in throws and use f+1+3 from crouch dash when she waits.",
  Azucena:
    "Her running attacks are punishable on the whiff. Use df+2 and Sway to avoid them.",
  Bob: "Duck his high mids on the jab string and use db+1+2 against slow strings. Throw him when he waits.",
  Bryan:
    "Check his stance transitions with df+1. Block Hatchet at −13 and take the crouch punish.",
  Claudio:
    "Step right for his linear highs. Punish his Starburst recovery with df+2.",
  Clive:
    "Keep close so his reach does not matter. Use SS.1 cancels and check his poke with 1,2.",
  "Devil Jin":
    "Block his low and launch with ws2. Use Sway to avoid the electric when it comes.",
  Dragunov:
    "Block his mids and duck the high. Rise into ws4 after a blocked low.",
  Eddy: "Check Relax with df+1. Punish his blocked kicks with the standing ladder.",
  Fahkumram:
    "His knees reach farther than yours. Use Sway to dodge and df+2 on the whiff.",
  Feng: "Check his stance with df+1 and 1,2. Do not chase his evasive moves.",
  Heihachi:
    "Block his low and punish at once. Use f+3+4 to challenge his mid at close range.",
  Hwoarang:
    "Check flamingo with df+1. Punish his delayed kicks with the power crush f+1+2.",
  "Jack-8":
    "Use the wall combos for big bodies. Wavu's df+3,2 into f+1+2 is the short splat.",
  Jin: "Block his low at −14 and take ws3+4. Step right against his linear strings.",
  Jun: "Make her finish the string. Launch the miss with df+2 and keep out of her stance.",
  Kazuya:
    "Stay at range 0. Rise into ws4 after a blocked hellsweep and step right on his electric.",
  King: "His throws beat SS.1 at minus frames. Break the obvious grabs and keep cancels for after a hit.",
  "Kuma / Panda":
    "Wavu's big-body wall route applies. Use db+3+4 on whiffs and avoid Heat Smash range.",
  Kunimitsu:
    "Step her linear approach and punish with df+2. Check the knife strings with df+1.",
  Lars: "Check his transitions with df+1. Duck the high after a blocked low and launch.",
  Law: "Low parry the slide or block it and rise into ws4. Stand against the crouch mid.",
  Lee: "Block the mid first, then duck the high. Launch the whiff with ws2.",
  Leo: "Stop after one poke to check her stance. df+1 beats her stance highs.",
  Leroy:
    "He parries jabs. Mix in kicks and stance mids. Throw him when he waits.",
  Lidia:
    "Step her linear stance strikes. Check the transitions with df+1.",
  Lili: "Her backdash makes you whiff. Chase with qcf+3 only when she is not stepping.",
  "Miary Zo":
    "Track the changing angle with b+3+4 or SS.1+2. Do not chase with linear highs.",
  Nina: "Mirror. Crouch jab beats her options after df+1,2 except the −14 mid. Do not mash SS.1; backdash instead. Watch FC.d,DF+4.",
  Paul: "Block his Deathfist and launch with db+3+4. Low parry his sweep.",
  Raven:
    "He stays at long range. Use qcf+3 to close and check his teleports with df+1.",
  Reina:
    "React to Sentai and check it with df+1. Use f+1+2 on her delayed strings.",
  "Roger Jr.":
    "Stand for the tail mid. Low parry the obvious low and launch.",
  Shaheen:
    "Block his slide and rise into ws4. Check Stealth Step with df+1.",
  Steve:
    "Almost only punches. Use b+1+3 to parry the jab and step right on his linear ones.",
  Victor:
    "Check his stance transitions with df+1. His stances cannot block, so throw a minus entry.",
  Xiaoyu:
    "Check Phoenix with low-hitting mids. Her d+1 is Sunset Fan, so duck her highs and rise into ws4.",
  Yoshimitsu:
    "Bait Flash by stopping after one hit. Launch the miss with df+2.",
  Zafina:
    "Her stances make you whiff. Delay your strings and use mids on Mantis.",
};
