import {
  drill,
  toolsFor,
  type Guide,
  type Position,
} from "../tekken/advanced-data";
// Frames from okizeme.gg/api/alisa. Stance counterplay from TekkenDocs, checked 19 December 2026.
export const positions: Position[] = [
  {
    name: "Destructive Form",
    state: "DES · 1+2 after 1,1, 4, f+2 or b+1+2",
    entries: ["d+1+2", "1,1", "b+1+2"],
    rule: "Enter DES on hit or after a plus move. Two chainsaw highs are the threat, a low and a mid split the duck. Cancel with db when they hold guard and step.",
    choices: [
      [
        "They stand and wait",
        "DES.d+1",
        "Five-hit low with high crush. −13 on block, so only use it once they have blocked the highs.",
      ],
      [
        "They duck",
        "DES.1",
        "Starts mid. +17a on hit. −9 on block.",
      ],
      [
        "They step",
        "DES.1+2",
        "Homing high that jails and is +4 on block. They must duck it, not step.",
      ],
      [
        "They mash after block",
        "DES.f+1",
        "i11 high chainsaw at +3 on block. Keeps the turn against a slow button.",
      ],
      [
        "They jab",
        "DES.2,1",
        "Jab-evasive uppercut into a Tornado follow-up.",
        "shredder",
      ],
      [
        "Heat is ready",
        "DES.f+2,1,2",
        "Heat Engager from DES. −13 on block, so take it on a counter-hit read.",
        "storm",
      ],
    ],
  },
  {
    name: "Dual Boot",
    state: "DBT · f+3 after f+1+2, uf+1 or DES",
    entries: ["DES.f+3", "f+1+2", "H.f+1+4"],
    rule: "The plus frames are in the highs. Duckers lose to the mids, standers lose to the lows. Back out with b if they hold guard.",
    choices: [
      [
        "They press a button",
        "DBT.1",
        "Six-hit high. +9 on block and jails. Ducking beats it.",
      ],
      [
        "They duck",
        "DBT.f+1+2",
        "Mid at +4 on block. Launches on hit.",
      ],
      [
        "They stand",
        "DBT.f+2",
        "Low at +6c on hit, −12 on block.",
      ],
      [
        "They hold guard",
        "DBT.f+1",
        "Mid into an attack throw on a front hit. −9 on block.",
      ],
      [
        "They low parry",
        "DBT.1+2",
        "Mid spike, +0 on block. Jails from the first hit.",
      ],
    ],
  },
  {
    name: "Boot",
    state: "SBT · 3 or 4 after ws2, uf+1 or f+1+2",
    entries: ["f+3+4", "ws2", "f+1+2"],
    rule: "Boot crushes lows from frame 26. Duckers lose to Upstream, standers lose to the slide. The unblockable high is a ducking test.",
    choices: [
      [
        "They duck",
        "SBT.4",
        "−27 on block. Big launch on hit.",
        "upstream",
      ],
      [
        "They stand",
        "SBT.3",
        "Low at +4c to +8c. Counter hit gives +28a.",
      ],
      [
        "They challenge",
        "SBT.1,2",
        "Two mids, −9 on block. The rest of the string only combos on counter hit.",
      ],
      [
        "They turtle",
        "SBT.1+2",
        "Unblockable high. Use it to teach them to duck, then switch to Upstream.",
      ],
    ],
  },
  {
    name: "Backup",
    state: "BKP · db+1 · high crush",
    entries: ["db+1", "d+3"],
    rule: "Backup crushes highs from frame 4. Mid checks beat it. Show the plus punch, then the launch kicks.",
    choices: [
      [
        "They high poke",
        "BKP.4",
        "Tornado knee that crushes the high. −9 to −4 on block.",
        "backup",
      ],
      [
        "They duck",
        "BKP.3",
        "Mid launch. −9 on block.",
        "meteor",
      ],
      [
        "They wait",
        "BKP.1",
        "High at +4 to +6 on block. Add 3 or 4 on hit to enter Boot.",
      ],
      [
        "They respect",
        "BKP.2",
        "Fast Tornado punch with plus potential on block. It is high.",
      ],
    ],
  },
  {
    name: "Neutral mids",
    state: "df+1 · df+4 · f+2",
    entries: ["df+1", "df+4", "f+2"],
    rule: "Short mids fund her movement. Backdash, then come back in with the running punch or the long kicks.",
    choices: [
      [
        "They respect",
        "df+1,1,2",
        "+6 on block. The high second hit can be ducked if they read it.",
      ],
      [
        "They step",
        "b+3",
        "Homing mid. −8 on block.",
      ],
      [
        "They backdash",
        "f,f,F+2",
        "Low-crushing running punch at +5 to +7 on block.",
        "wr",
      ],
      [
        "They low poke",
        "uf+4,4",
        "Crushes lows from frame 9 and launches. −13 on block.",
        "inbound",
      ],
      [
        "They whiff long",
        "b+4,4",
        "Longest whiff punish. Add 3 or f+3 for the stance follow-up.",
        "kicks",
      ],
    ],
  },
  {
    name: "Low mix",
    state: "d+4 · db+4 · d+3",
    entries: ["d+4", "db+4", "d+3"],
    rule: "Mix lows against a standing opponent. Most are −12 to −14, so make the high threat real first.",
    choices: [
      [
        "They stand",
        "d+4,1+2",
        "Low into high that jails. +0 on block, +11a on hit.",
      ],
      [
        "They check late",
        "d+3",
        "Quick Slider. Counter hit gives +32a.",
        "slider",
      ],
      [
        "They block high",
        "db+4",
        "High-crushing low. +2c on hit.",
      ],
      [
        "They wake up slow",
        "d+3+4",
        "Homing low with instant Tornado. −37 on block.",
        "harpoon",
      ],
    ],
  },
];
export const wake: Guide["wake"] = {
  "Boot ender": [
    [
      "Stay down",
      "OTG.db+1+2",
      "Ground Rocket Punch hits a grounded body. −14 on block, so only when they are still down.",
    ],
    [
      "Quick rise",
      "df+1",
      "Meet the stand with a short mid and keep your turn.",
    ],
    [
      "Wake-up kick",
      "uf+4,4",
      "Brake outside their kick and launch the recovery.",
      "inbound",
    ],
  ],
  "Mini-combo": [
    [
      "Back roll",
      "f,f,F+2",
      "Chase the roll. The running punch is plus on block.",
      "wr",
    ],
    [
      "Side roll",
      "b+3",
      "Homing mid tracks the roll.",
    ],
    [
      "Stay down",
      "d+3+4",
      "Homing low. Only if they stay grounded.",
      "harpoon",
    ],
  ],
  "DES oki": [
    [
      "They get up and block",
      "DES.d+1",
      "Chainsaw low against a standing guard.",
    ],
    [
      "They duck",
      "DES.1",
      "Mid start into chainsaws.",
    ],
    [
      "They roll to the side",
      "DES.1+2",
      "Homing high. They must duck it.",
    ],
  ],
};
export const throws: Guide["throws"] = [
  {
    move: "uf+1+2",
    break: "1+2",
    use: "Spam Bomb. Puts them face up, feet towards you, for wake-up pressure.",
  },
  {
    move: "FC.db+1+2",
    break: "1+2",
    use: "Crouch throw at i11. Switches sides. Use it after a low has made them crouch.",
  },
  {
    move: "2+4",
    break: "1 or 2",
    use: "Homing throw that switches sides. Add 1+2 for DES.",
  },
  {
    move: "1+3",
    break: "1 or 2",
    use: "Homing throw on the same side.",
  },
  {
    move: "Left throw",
    break: "1",
    use: "40 damage. Can switch sides on hit.",
  },
  {
    move: "Right throw",
    break: "2",
    use: "40 damage. They land face up at a right angle to you.",
  },
];
export const tools = toolsFor(positions, {
  "1,2": "i10 punish. Two highs that jail, +8 on hit.",
  "2,2": "i12 punish into a knockdown. Splats at the wall.",
  "3,2": "i13 Heat Engager punish. Only the mid reaches a crouching opponent.",
  "f+1+2":
    "i14 mid, +14g. Add 3 or 4 for Boot, f+3 or f+4 for Dual Boot.",
  "ws1,2": "i13 rising punish. The second hit is high.",
  "ub+2": "High power crush at i16. Forces a tech roll on hit.",
  "b+1+2": "Mid power crush into DES. −13 on block.",
  "H.2+3": "Heat Smash. +8 on block. Add 1+2, 3 or f+3 for a stance.",
});
export const drills = [
  drill(
    "Brute Force ender",
    5,
    ["uf+4,4", "f+2", "2,3,3", "uf+1", "DBT.f+1"],
    "Launch, walk in with f+2, take 2,3,3 and hold f+3 on Brute Force Attack. Finish with the boot throw.",
    "Eight clean enders on each side.",
  ),
  drill(
    "Instant rise",
    4,
    ["df+2", "ws1,2,3", "uf+1"],
    "Practise the tight while-standing pickup after Pickup. Fall back to f+2 if it drops.",
    "Five in a row from df+2.",
  ),
  drill(
    "Crouching punish",
    5,
    ["ws4", "ws1,2", "uf+4,4", "ws2"],
    "Record lows at −11, −13, −15 and −17. Take the fastest reward that fits.",
    "Three full rotations.",
  ),
  drill(
    "Crouching recovery",
    4,
    ["df+4", "df+1", "f+1+2"],
    "Set the dummy to recover crouching. Replace every high punish with its mid.",
    "No whiffed highs in ten.",
  ),
  drill(
    "Heat Dash route",
    5,
    ["f+2,1~F", "2,3,3", "1", "uf+1", "DBT.f+1"],
    "In Heat, hold forward on the engager and do 2,3,3 twice before the ender.",
    "Five clean routes from f+2,1 and 1+2.",
  ),
  drill(
    "DES split",
    4,
    ["DES.d+1", "DES.1", "DES.1+2"],
    "Enter DES after 1,1. Mix the low, the mid and the homing high against a random guard.",
    "Land each option twice.",
  ),
  drill(
    "Boot stance",
    4,
    ["SBT.4", "SBT.3", "DBT.f+1+2", "DBT.f+2"],
    "Enter Boot and Dual Boot from f+1+2. Split duck and stand with the mid and the low.",
    "Eight correct reads in ten.",
  ),
  drill(
    "Wall finish",
    4,
    ["b+2,3", "2,3,3", "BKP.3", "1,2", "f+1+2"],
    "With Tornado intact take Trance Generator. Without it use the fast pair into Overflow.",
    "Call and land both finishes.",
  ),
];
export const recall = [
  [
    "Launch",
    "Which i15 launcher also hits a crouching recovery?",
    "uf+4,4. It is a mid and launches either way.",
  ],
  [
    "Pickup",
    "When does df+2 fail to launch?",
    "On a normal hit against a crouching opponent. You get only +7.",
  ],
  [
    "Ender",
    "How do you finish the standard route?",
    "Tornado on uf+1, hold f+3 into Dual Boot and take DBT.f+1.",
  ],
  [
    "Heat",
    "What happens after a Heat Engager hit with Heat Dash?",
    "Air combo at 70% scaling. Do 2,3,3 twice before the ender.",
  ],
  [
    "Crouch",
    "You blocked a −17 low. Which punish?",
    "ws2, Digital Lift. At −15 rise into uf+4,4.",
  ],
  [
    "Big punish",
    "Which punish is for −18 and worse?",
    "b+3+4. Tornado is spent, so skip the T! on uf+1.",
  ],
  [
    "Crouching",
    "Opponent recovers crouching at −12. What do you use?",
    "df+4. The 2,2 pair passes over them.",
  ],
  [
    "DES",
    "Which DES move must be ducked, not stepped?",
    "DES.1+2. It is a homing high that jails.",
  ],
  [
    "Boot",
    "Which Boot move beats a ducking opponent?",
    "SBT.4, Upstream. −27 if blocked.",
  ],
  [
    "Wall",
    "Tornado is spent at the wall. Which finish?",
    "1,2 into f+1+2.",
  ],
  [
    "Whiff",
    "What is her longest whiff punish?",
    "b+4,4. Add 3 or f+3 for the guaranteed follow-up.",
  ],
  [
    "Throw",
    "Which throws need 1+2 to break?",
    "uf+1+2 and the crouch throw FC.db+1+2.",
  ],
].map(([topic, question, answer]) => ({ topic, question, answer }));

export const focus: Record<string, string> = {
  Alisa:
    "In the mirror, duck the DES and DBT highs and block the chainsaw low. Launch blocked b+3+4 with uf+4,4 and b+4,4 with b+3+4.",
  Anna: "Walk right before the hammer. Use f+1+2 at −14 and rise into uf+4,4 when she stops at the blocked low.",
  "Armor King":
    "Break throws first. Duck the second high of df+2,1 and rise with uf+4,4.",
  Asuka:
    "Do not swing into her reversal. Check her with throws and launch b+4,2,3 with uf+4,4.",
  Azucena:
    "Block the low at −14 and take ws1,2. Duck the high in 4,1 and launch.",
  Bob: "Block the crouch-dash low and launch from crouch. Use ws1,2 at the edge of the window.",
  Bryan:
    "Block Hatchet and take ws1,2. Duck the high of 1+2,1 and rise with uf+4,4.",
  Claudio:
    "Step left early against uf+4. Use b+4,4 to whiff punish his running moves.",
  Clive:
    "Guard the panic swing after one poke. Use f+1+2 at −14.",
  "Devil Jin":
    "Duck the high in df+1,2 and launch with uf+4,4. Use ws2 on the long low stagger.",
  Dragunov:
    "Step left before the running punch. Stand through b+4,2,1, duck the high and rise into uf+4,4.",
  Eddy: "Use df+1 against Relax. A high can pass over him, so use a mid.",
  Fahkumram:
    "Duck the high on 3,1 and launch. Use 2,2 at −12 near the wall.",
  Feng: "Do not chase Kenpo with highs. Use b+4,4 as a long whiff punish.",
  Heihachi:
    "Stand through the mids. Use ws1,2 after a small low.",
  Hwoarang:
    "Stay standing against flamingo. Use b+4,4 on a long whiff and launch d+3,4 after a range check.",
  "Jack-8":
    "Step right before the arm extends. Guard the second hit and launch at −15.",
  Jin: "Block d+2 for −14 and take ws1,2. Duck the high in 1,2,3 and launch with uf+4,4.",
  Jun: "Check range after the keepout kick. Use b+4,4 when uf+4,4 would fall short.",
  Kazuya:
    "Step left before the dash. Guard all of 1,1,2 and launch with b+3+4 at −17.",
  King: "Break throws first. Duck repeated grabs and launch the miss with uf+4,4.",
  "Kuma / Panda":
    "Wait for the third paw, then launch. Use mids if they enter ground stance.",
  Kunimitsu:
    "Do not chase her retreat with highs. Close in behind guard and use b+4,4.",
  Lars: "Rise with ws4 if he stops at the first low. Use f+1+2 at −14.",
  Law: "Guard the punch and low parry the kick. Use ws1,2 for −13.",
  Lee: "Duck the high strings. Guard the mid on repeats and launch with uf+4,4.",
  Leo: "Guard the knee and wait out the stance. Low parry the low.",
  Leroy:
    "Pause after your first poke to bait the parry. Use your homing throws near the wall.",
  Lidia:
    "Step right against the elbow. Guard the entry and use df+1 on the stance.",
  Lili: "Launch her low-crush kick with uf+4,4. Use b+3 when she sidesteps.",
  "Miary Zo":
    "Stand through the mid stance. Rise into ws1,2 after a blocked low.",
  Nina: "Duck the jab and rise with ws4. Launch a −15 stop with uf+4,4.",
  Paul: "Launch Deathfist with b+3+4 when he is pinned. Rise into uf+4,4 on the blocked low.",
  Raven:
    "Wait for the clone to commit. Use df+1 to check the stance.",
  Reina:
    "Step left before the running punch. Use df+1 against the stance transition.",
  "Roger Jr.":
    "Guard the tail and break throws. Use ws1,2 for small lows.",
  Shaheen:
    "Block the plain low and use ws1,2. Respect the high from Stealth Step.",
  Steve:
    "Keep pokes short. Use the crouch jab against repeat hooks and launch the duck.",
  Victor:
    "Wait out the Iai string. Use df+1 to check a stop.",
  Xiaoyu:
    "Do not chase Phoenix with highs. Step the running kick and use b+4,4 on the miss.",
  Yoshimitsu:
    "Bait Flash after your jab pair. Launch the miss with uf+4,4.",
  Zafina:
    "Block the stance mids. Use b+4,4 when she backs out.",
};
