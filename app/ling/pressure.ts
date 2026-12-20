import {
  drill,
  toolsFor,
  type Guide,
  type Position,
} from "../tekken/advanced-data";

export const positions: Position[] = [
  {
    name: "After 1,d+2",
    state: "Back turned · −3 block / +8 hit",
    entries: ["1,d+2", "df+1", "f+3,1"],
    rule: "Each of these leaves her back turned. Watch what they press next. Highs, linear mids and slow moves each lose to a different option. Go into Hypnotist with back only after a hit.",
    choices: [
      [
        "They press a high",
        "BT.f+3+4,3+4",
        "Cali Roll crushes the high and launches. If they wait, it is −11.",
        "cali",
      ],
      [
        "Linear mid",
        "BT.4",
        "Step in back turn, then launch the whiff with Mistrust. This beats most df+1 replies.",
        "mistrust",
      ],
      [
        "Slow reply",
        "1,d+2,1+2",
        "Finish the string. The last hit launches anything slower. −12 if blocked, and a step to the right avoids it.",
      ],
      [
        "They hold guard",
        "BT.d+3",
        "i16 low, +7c on hit. Add 4 only after a counter hit.",
      ],
      [
        "They mash at range",
        "BT.1",
        "Safe back-turned mid, −5 on block. Counter hit launches.",
        "chBT1",
      ],
    ],
  },
  {
    name: "Hypnotist",
    state: "1 step 20–24F · 2 steps 45–50F · 3 steps 70–90F",
    entries: ["f,F+4", "f+2,1~B", "1,d+2~B", "db+1+2"],
    rule: "More steps make the low and mid stronger. Heat skips the first step. A −2 entry is not plus, so a step to the left and a duck can cover everything. Enter after a hit, or from Soaring Blaze at +9.",
    choices: [
      [
        "They stand",
        "HYP.3",
        "Homing low, high crush from frame 6. +7c on hit. Knockdown on step two. Tornado on step three.",
        "hyp3",
      ],
      [
        "They duck",
        "HYP.2",
        "Heat Engager mid. −4 at one step. Becomes plus on block with more steps or in Heat.",
      ],
      [
        "They press",
        "HYP.4",
        "i14 high, −2 on block. Counter hit launches.",
        "tiger",
      ],
      [
        "Repeated punch",
        "HYP.1+2",
        "Reverse the steps. This also parries punches.",
      ],
    ],
  },
  {
    name: "Phoenix",
    state: "d+1+2 · high crush · no block",
    entries: ["d+1+2", "f,F+1~D", "3+4"],
    rule: "Phoenix crushes highs and slips many mids, but she cannot block. A small right step is built into the manual entry. Enter it from a crouch for the most evasion. Know which of their mids still hit.",
    choices: [
      [
        "High or linear mid",
        "AOP.2,1",
        "Whiff punish with the Heat Engager. Twitch-confirm the second hit.",
        "palm",
      ],
      [
        "They freeze",
        "AOP.3+4",
        "Sliding low. −33 on block, but she ends on the floor. On hit, any button they press is punished by ws4.",
      ],
      [
        "They duck",
        "AOP.d+1+2",
        "Mid launcher, −8 on block.",
        "wave",
      ],
      [
        "Fish for CH",
        "AOP.1+2",
        "Long mid, −1 on block. Counter hit launches. On normal hit it splats at the wall.",
        "cannon",
      ],
      [
        "Stay hidden",
        "AOP.d",
        "Butterfly ducks lower and slips even more mids.",
      ],
    ],
  },
  {
    name: "Diving Falcon",
    state: "f,f,F+3 · +7 on block · into Phoenix",
    entries: ["f,f,F+3"],
    rule: "Her plus-on-block approach. It forces a Phoenix mix-up after it is blocked.",
    choices: [
      [
        "They mash or armour",
        "AOP.2,1",
        "Beats mashers and power crushes. Engages Heat on hit.",
        "palm",
      ],
      [
        "They duck",
        "AOP.4",
        "i12 mid, −3 on block.",
      ],
      [
        "They hold guard",
        "AOP.3+4",
        "Sliding low. Mix it with Wave Crest.",
      ],
      [
        "It hits",
        "AOP.1,2",
        "Launch. Start the juggle with the Phoenix pair.",
        "diving",
      ],
    ],
  },
  {
    name: "Wall in Heat",
    state: "Opponent on the wall · Heat active",
    entries: ["H.f+2,1,2", "db+3", "db+4"],
    rule: "This is her strongest position. Show the plus Heat string, then the plus lows. If they guess a step, use the one extension that tracks.",
    choices: [
      [
        "They hold guard",
        "H.f+2,1,2",
        "+6 on block. A step to the right avoids the last hit, so mix in f+2,1,4.",
        "yan",
      ],
      [
        "They step right",
        "f+2,1,4",
        "This extension catches the step. It is −13 if blocked.",
      ],
      [
        "They press after a low",
        "df+2,1+2",
        "db+3 is +2. Counter hit with the shoulder pair splats.",
      ],
      [
        "Back-turned mix",
        "H.BT.2+3",
        "Heat Smash from back turn. +9 on block and +20g on hit into Hypnotist.",
      ],
    ],
  },
  {
    name: "Movement",
    state: "Whiff, track or close the gap",
    entries: ["b+1+2", "b+2", "f,F+3"],
    rule: "Her limbs are short. Patient backdashers make her moves fall short. Track the step and cover the backdash instead of guessing.",
    choices: [
      [
        "They step",
        "b+1+2",
        "Cross Lifting Palms tracks to both sides. −13 if blocked.",
        "palms",
      ],
      [
        "Step left",
        "b+2",
        "Homing i15 mid into back turn. −6 on block.",
      ],
      [
        "They backdash",
        "f,F+3",
        "Long i14 mid into back turn. Delay the second forward to reach farther.",
      ],
      [
        "Long whiff",
        "3",
        "Cloud Kick reaches the farthest of her launchers.",
        "cloud",
      ],
    ],
  },
  {
    name: "Interrupt",
    state: "Break their pressure",
    entries: ["b+1", "db+1+2", "b+1+3"],
    rule: "She has an i8 mid, a punch parry and a back-turned parry. Use each only on the gap or move it beats.",
    choices: [
      [
        "Gap in a string",
        "b+1",
        "i8 mid, active on frames 8–13. −12 if blocked, so only use it on a real gap.",
      ],
      [
        "Same punch",
        "db+1+2",
        "Manual Hypnotist parries punches. You get +9 and their back.",
      ],
      [
        "Low string",
        "df",
        "Low parry the predictable low and launch.",
        "parry",
      ],
      [
        "Hit while back turned",
        "b+1+3",
        "Her parry also works from back turn and Hypnotist. TekkenDocs: it does not parry knees or elbows. +6 into back turn.",
      ],
    ],
  },
];
export const wake: Guide["wake"] = {
  "Orchid oki": [
    [
      "Quick rise",
      "f+2+3",
      "Wavu's suggested follow-up. Throw them as they stand. Break 1+2.",
      "throw",
    ],
    [
      "Stay down",
      "d+3",
      "One of the grounded hits listed by Wavu. Stay close.",
    ],
    [
      "Roll back",
      "f,F+3",
      "Chase with the long mid. You recover back turned.",
    ],
  ],
  Knockdown: [
    [
      "Stay down",
      "db+4",
      "Grounded low hit. Stay out of their wake-up kick.",
    ],
    [
      "Rise and press",
      "df+1",
      "High-crushing mid check as they stand.",
    ],
    [
      "Side roll",
      "b+2",
      "Homing mid. Check the roll before using the low follow-up.",
    ],
  ],
  Wall: [
    [
      "Tech up",
      "db+3",
      "Plus low. Counter hit gives the shoulder pair.",
    ],
    [
      "Stand guard",
      "f+2+3",
      "Throw. A wall splat adds 16 damage. Break 1+2.",
      "throw",
    ],
    [
      "Grounded",
      "uf+4",
      "Flare Kick hits grounded opponents. Check the timing first.",
    ],
  ],
};
export const throws: Guide["throws"] = [
  {
    move: "f+2+3",
    break: "1+2",
    use: "Launching throw. Side switch. 16 extra damage on a wall splat.",
    route: "throw",
  },
  {
    move: "BT.f+2+3",
    break: "1+2",
    use: "Back-turned hop throw. A three-way mix with the 1 and 2 versions. They can duck it on reaction.",
  },
  {
    move: "BT.f+1+3",
    break: "1",
    use: "Hop throw for a 1 break. Homing. Hold down to cancel into crouch.",
  },
  {
    move: "AOP.1+3",
    break: "1",
    use: "Phoenix roll throw to her left. AOP.2+4 rolls right for a 2 break.",
  },
  {
    move: "df+2+4",
    break: "2",
    use: "Dragon Fall breaks floors and swaps sides.",
  },
  {
    move: "uf+1+2",
    break: "1+2",
    use: "Dislocator swaps sides. Use it to turn the wall around.",
  },
  {
    move: "1+3",
    break: "1 or 2",
    use: "Generic throw, homing.",
  },
  {
    move: "2+4",
    break: "1 or 2",
    use: "Generic throw that swaps sides.",
  },
];
export const tools = toolsFor(positions, {
  "df+1":
    "Her main mid check. High crush 6–14 and good tracking. Hold DF to stay facing forward.",
  "db+2":
    "Long-range low with a high crush. −8 on block, into back turn. Back-turned parry can make it safe.",
  "SS.4":
    "Low from a step. −13 on block, −2 on hit. Mix it with SS 1+2.",
  "f,F+1+2,1+2":
    "Delay the second hit to catch a button. Counter hit launches.",
  "df+2,3":
    "Delayable mid then high. Hold down after it to crouch.",
  "ws2*":
    "Safest launch punish from crouch. −3 on block.",
  "FC.df+2,1":
    "Natural low pair. +5c on hit and −8 into back turn on block.",
  "BT.d+4":
    "Back-turned low knockdown. −26 if blocked.",
});
export const drills = [
  drill(
    "HYP ender",
    5,
    ["b+1+2", "df+2", "f+2", "f+3,1", "BT.1,2", "ub+1+2", "HYP.3+4", "f,F+4", "HYP.2"],
    "Run the standard launch on both sides. Go straight from Hypnotist into Deadly Orchid.",
    "Eight clean finishes in ten on each side.",
  ),
  drill(
    "Far pickup",
    4,
    ["3", "f,F+3", "BT.db+4", "f+3,1,4"],
    "Cloud Kick at tip range. Dash for Raccoon Swing and keep them up with the back-turned low.",
    "Five in a row from max range.",
  ),
  drill(
    "1,d+2 flowchart",
    5,
    ["1,d+2", "BT.f+3+4,3+4", "BT.4", "1,d+2,1+2"],
    "Record a high, a linear mid and a slow mid after a blocked 1,d+2. Pick the matching answer.",
    "Ten correct reads in a row.",
  ),
  drill(
    "Hypnotist steps",
    4,
    ["f,F+4", "HYP.3", "HYP.2"],
    "Count steps after Soaring Blaze. Use the low on the third step and the mid on the second.",
    "Call the step count before every attack.",
  ),
  drill(
    "Phoenix whiff",
    5,
    ["d+1+2", "AOP.2,1", "AOP.d+1+2"],
    "Record a high and a linear mid. Enter Phoenix, then whiff punish each one.",
    "Eight punished whiffs without blocking.",
  ),
  drill(
    "Crouch punish",
    4,
    ["ws4", "ws1,4", "ws1+2,1+2", "uf+3"],
    "Random lows from −11 to −16. Match the rising punish to the frames.",
    "Ten correct punishes without a drop.",
  ),
  drill(
    "Heat wall",
    4,
    ["H.f+2,1,2", "f+2,1,4", "db+3", "df+2,1+2"],
    "Dummy at the wall in Heat. Record block, step right and a button after db+3.",
    "Three rounds without the last hit whiffing.",
  ),
  drill(
    "Burst carry",
    4,
    ["b+1+2", "f+2", "2+3", "b+3+4", "BT.1,2"],
    "After the Tornado, f+2 into Burst. Enter Rain Dance and send them with the back-turned pair.",
    "Reach the wall from the centre five times.",
  ),
];
export const recall = [
  ["Punish", "What punishes −15?", "b+1+2 launches. Wavu lists 73 with the standard ender."],
  ["Punish", "−14 and they recover crouching?", "3 is high and misses. Use b+4,1."],
  ["Crouch", "Fastest crouch launch?", "uf+3 at −16. At −20, ub+3 does more."],
  ["Crouch", "−12 low?", "ws1,4. It is +12g on hit."],
  ["Tornado", "Which hit spends Tornado in the HYP ender?", "BT.1,2 after the Talons pair."],
  ["Burst", "When do you Burst?", "After the Tornado, one f+2 and then Burst."],
  ["Heat", "Best Heat Dash ending?", "Soaring Blaze into Spin Sticker, hold f, then Clouded Peak."],
  ["Stance", "What does HYP.3 do on step three?", "It spends Tornado and starts a combo."],
  ["Escape", "How do you beat H.f+2,1,2?", "Step right on the last hit. f+2,1,4 catches that, but is −13."],
  ["Interrupt", "Her fastest mid?", "b+1, i8. −12 if blocked."],
  ["Phoenix", "What beats a Phoenix mash?", "AOP.2,1 beats mashers and power crushes."],
  ["Wall", "Tornado unused at the wall?", "ub+4, then 2,1 into f+1+2."],
].map(([topic, question, answer]) => ({ topic, question, answer }));

export const focus: Record<string, string> = {
  Alisa:
    "A bad matchup on TekkenDocs. She backdashes your lows and steps the back-turned mix. Play the timing game. Use AOP.1+2 at range and launch chainsaw whiffs with b+1+2.",
  Anna: "She is strong at close range, and Phoenix avoids few of her moves. Keep space. Block and do not crouch-guess. Spend b+1 only on a real gap.",
  "Armor King":
    "A good matchup. He struggles against a step right. SSR into Phoenix avoids his throws, many mids and many lows.",
  Asuka:
    "Do not run moves into her reversal. Use throws and lows when she waits. Launch her blocked strings with b+1+2.",
  Azucena:
    "Phoenix crushes her running high. Duck the high punch after her kick and rise into uf+3.",
  Bob: "His crouch dash beats your short pokes. Low parry the predictable dash low. Use b+1 against his close strings.",
  Bryan:
    "Block Hatchet and take ws1,4. Do not press after a Hatchet hit. Use AOP against his highs at the wall.",
  Claudio:
    "Duck his running high on a read and rise into uf+3. Step right against his linear mids.",
  Clive:
    "Wait out the sword reach. Launch the whiff with b+1+2. Use 3 if it falls short.",
  "Devil Jin":
    "Phoenix crushes his electric, but not the hellsweep. Guard the sweep and rise with uf+3.",
  Dragunov:
    "After two mids, duck the last high on a read and rise into uf+3. Back-turned parry his rushdown.",
  Eddy: "Check Relax with b+1. Punish his blocked kicks with b+4,1 so the mid still hits.",
  Fahkumram:
    "Long limbs beat your range. Make the knee whiff with a backdash and launch it with 3. Do not enter Phoenix at range.",
  Feng: "A bad matchup on TekkenDocs. Kenpo makes your moves whiff, and Phoenix is weak against him. You cannot launch db+3. Be patient.",
  Heihachi:
    "Phoenix and Butterfly crush the electric. Punish a blocked low from crouch with the right rising move.",
  Hwoarang:
    "If his ws4,4 forces you into crouch, enter Phoenix from crouch for the most evasion. Use b+1 against flamingo.",
  "Jack-8":
    "On a counter-hit db+3 or db+4, take the launch with 3. His size makes the high-launch route unreliable. Use normal routes.",
  Jin: "Block his low at −14 and take ws1+2,1+2. Phoenix crushes his high strings.",
  Jun: "Make her finish the keepout string. Launch with b+1+2 only when you see the stop.",
  Kazuya:
    "Phoenix and Butterfly beat many wavedash electrics. Rise into uf+3 after a blocked hellsweep.",
  King: "A good matchup. SSR into Phoenix avoids his throws, mids and many lows. Break the obvious grabs.",
  "Kuma / Panda":
    "TekkenDocs: the high-launch route and max carry miss the bears. Use the normal-launch route. A counter-hit db+3 or db+4 launches with 3.",
  Kunimitsu:
    "Step her linear approach. Use b+1 against the knife strings and punish with b+1+2.",
  Lars: "Use b+1 on the stance transitions. Duck the high after a blocked low and rise into uf+3.",
  Law: "Low parry the slide. Stand against the crouch mid. Phoenix crushes his high kicks.",
  Lee: "Block the mid first, then duck the high. Launch the whiff with uf+3.",
  Leo: "Stop after one poke to check the stance. Phoenix avoids the stance highs.",
  Leroy:
    "He parries jabs. Use kicks and lows instead of 1,d+2. Throw him when he waits.",
  Lidia:
    "Step her linear stance strikes. Use b+1 on the transitions.",
  Lili: "Her movement makes you whiff. Delay your attacks and catch the backdash with f,F+3.",
  "Miary Zo":
    "Track the changing angle with b+1+2. Do not chase with long highs.",
  Nina: "Low parry her low string. Duck the jab after the low and rise into uf+3.",
  Paul: "Phoenix crushes his high strings. With him pinned, b+1+2 launches a blocked Deathfist.",
  Raven:
    "A bad matchup on TekkenDocs. His db+2 elbow tracks your back turn, and he stays at long range. Stay front facing more.",
  Reina:
    "A good matchup. React to Sentai and cover it with b+1. You can launch both hits of her power crush.",
  "Roger Jr.":
    "Stand for the tail mid. Low parry the obvious low and launch.",
  Shaheen:
    "Low parry his slide or block it and punish from crouch. Use AOP against his high checks.",
  Steve:
    "A good matchup. He has almost only punches, and he has few moves that hit Phoenix. Punch parry the repeat.",
  Victor:
    "Interrupt the airborne transition with b+1. Guard the full iai string, then launch.",
  Xiaoyu:
    "Mirror. Check Phoenix with low-hitting mids. Step left after a −2 Hypnotist entry. Use the normal-launch route, not the high route.",
  Yoshimitsu:
    "Bait Flash by stopping after one hit. Launch the miss with b+1+2.",
  Zafina:
    "Her step and stances make you whiff. Delay your strings and use low-hitting mids on Mantis.",
};
