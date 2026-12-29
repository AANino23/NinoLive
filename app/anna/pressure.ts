import type { Guide } from "../tekken/advanced-data";
export const positions: Guide["positions"] = [
  {
    name: "Chaos at +8",
    state: "2,3 hits",
    entries: ["2,3", "ws3"],
    rule: "Check whether they press before spending the advantage on a low.",
    choices: [
      ["They jab", "CJM.1", "The i11 check beats an immediate jab at +8."],
      [
        "They freeze",
        "CJM.d+3",
        "Take the low. At neutral on hit, pause before another attack.",
      ],
      ["They swing low", "CJM.uf+4", "Lift a committed sweep.", "chaos"],
    ],
  },
  {
    name: "Full crouch",
    state: "Both players close",
    entries: ["FC.df+1", "FC.df+2"],
    rule: "Make the mid credible before risking the sweep.",
    choices: [
      [
        "They stand",
        "FC.df+2",
        "The sweep spends Tornado. Use the double Hammer pickup.",
        "sweep",
      ],
      [
        "They crouch",
        "FC.df+1",
        "Engage Heat or hold forward in Heat for the conversion.",
      ],
      ["They step", "b+2", "Return to standing before using the homing high."],
    ],
  },
  {
    name: "Hammer",
    state: "uf+2 hits",
    entries: ["uf+2"],
    rule: "Distinguish the counter flip from the standing hit.",
    choices: [
      ["They stand still", "HAM.1+3", "Test the initial 1+2 break."],
      [
        "They challenge",
        "HAM.1",
        "Use the Heat engager when they respect the throw less than the strike.",
      ],
      [
        "Airborne",
        "HAM.2,2",
        "Spend Tornado only if the starter left it available.",
      ],
    ],
  },
];
export const tools: Guide["tools"] = [
  {
    move: "CJM.1",
    role: "Chaos at +8",
    use: "The i11 check beats an immediate jab at +8.",
  },
  {
    move: "CJM.d+3",
    role: "Chaos at +8",
    use: "Take the low. At neutral on hit, pause before another attack.",
  },
  { move: "CJM.uf+4", role: "Chaos at +8", use: "Lift a committed sweep." },
  {
    move: "FC.df+2",
    role: "Full crouch",
    use: "The sweep spends Tornado. Use the double Hammer pickup.",
  },
  {
    move: "FC.df+1",
    role: "Full crouch",
    use: "Engage Heat or hold forward in Heat for the conversion.",
  },
  {
    move: "b+2",
    role: "Full crouch",
    use: "Return to standing before using the homing high.",
  },
  { move: "HAM.1+3", role: "Hammer", use: "Test the initial 1+2 break." },
  {
    move: "HAM.1",
    role: "Hammer",
    use: "Use the Heat engager when they respect the throw less than the strike.",
  },
  {
    move: "HAM.2,2",
    role: "Hammer",
    use: "Spend Tornado only if the starter left it available.",
  },
];
export const focus: Guide["focus"] = {
  Anna: "Walk right before the hammer drops. If both hits of HAM.2,2 are already blocked, take 3,2 at −14. The uppercut is a frame late.",
  Law: "Block the slide deep, then float with ws4. Save ws2 for the stagger lows that recover grounded.",
  Bryan:
    "Use ws1,2 against a blocked Hatchet. Back away after a hit before testing another high.",
  Kazuya:
    "A blocked sweep gives enough time for ws2. Avoid using that same timing against a quick toe poke.",
};
export const wake: Guide["wake"] = {
  "Open floor": [
    ["Stay down", "OTG.d+3+4", "Check distance before stomping."],
    ["Quick rise", "df+1", "Check standing guard without another sweep."],
  ],
  Wall: [
    ["Tech roll", "b+2", "Track a lateral exit once they stand."],
    ["Duck", "df+2", "Use on a committed crouch read. A block gives up −12."],
  ],
};
export const drills: Guide["drills"] = [
  {
    title: "Flip recognition",
    moves: ["df+2", "FC.df+2", "2,2", "HAM.2,1"],
    minutes: "4 min",
    task: "Alternate uppercut and crouch sweep. Call whether the flip remains, then pick the Hammer ending.",
    pass: "Never press HAM.2,2 after a sweep across ten reps.",
  },
  {
    title: "Side wall rescue",
    moves: ["df+3,1,2", "1,2,4"],
    minutes: "4 min",
    task: "Run the same carry head-on and at a shallow angle. Change to the jab string as soon as the shoulder turns.",
    pass: "Five complete wall strings from both angles.",
  },
  {
    title: "Chaos at +8",
    minutes: "3 min",
    task: "Record two responses — they jab and they freeze. Randomise playback. Check whether they press before spending the advantage on a low.",
    moves: ["CJM.1", "CJM.d+3", "CJM.uf+4"],
    pass: "Call the response before committing. Get eight correct reads in ten.",
  },
  {
    title: "Full crouch",
    minutes: "3 min",
    task: "Record two responses — they stand and they crouch. Randomise playback. Make the mid credible before risking the sweep.",
    moves: ["FC.df+2", "FC.df+1", "b+2"],
    pass: "Call the response before committing. Get eight correct reads in ten.",
  },
  {
    title: "Hammer",
    minutes: "3 min",
    task: "Record two responses — they stand still and they challenge. Randomise playback. Distinguish the counter flip from the standing hit.",
    moves: ["HAM.1+3", "HAM.1", "HAM.2,2"],
    pass: "Call the response before committing. Get eight correct reads in ten.",
  },
  {
    title: "Standing block",
    minutes: "4 min",
    task: "Mix the last two block windows. i14 gets 3,2. At i15 take df+2. Repeat from tip range.",
    moves: ["2,3", "b+2,2", "3,2", "df+2"],
    pass: "Ten punish indicators without a blocked retaliation.",
  },
  {
    title: "Low block",
    minutes: "4 min",
    task: "Mix the last two block windows. i13 gets ws1,2. At i16 take ws2. Repeat from tip range.",
    moves: ["ws3", "ws1,2", "ws2"],
    pass: "Ten punish indicators without a blocked retaliation.",
  },
  {
    title: "Stop at the wall",
    minutes: "5 min",
    task: "Move the starting point one backdash at a time. Use Hammer 1 to send them a short distance. Carry straight with the jab string. Switch to the short ender on a side hit.",
    moves: ["uf+2", "b+4", "f+3", "1,2,uf+1+2"],
    pass: "Land the first wall hit five times each side without hitting a grounded guard.",
  },
];
export const recall: Guide["recall"] = [
  {
    topic: "Chaos at +8",
    question: "2,3 hits · They jab?",
    answer: "CJM.1 — The i11 check beats an immediate jab at +8.",
  },
  {
    topic: "Chaos at +8",
    question: "2,3 hits · They freeze?",
    answer:
      "CJM.d+3 — Take the low. At neutral on hit, pause before another attack.",
  },
  {
    topic: "Full crouch",
    question: "Both players close · They stand?",
    answer: "FC.df+2 — The sweep spends Tornado. Use the double Hammer pickup.",
  },
  {
    topic: "Full crouch",
    question: "Both players close · They crouch?",
    answer: "FC.df+1 — Engage Heat or hold forward in Heat for the conversion.",
  },
  {
    topic: "Hammer",
    question: "uf+2 hits · They stand still?",
    answer: "HAM.1+3 — Test the initial 1+2 break.",
  },
  {
    topic: "Hammer",
    question: "uf+2 hits · They challenge?",
    answer:
      "HAM.1 — Use the Heat engager when they respect the throw less than the strike.",
  },
  {
    topic: "Standing block",
    question: "What fits a −14 recovery?",
    answer: "3,2 — Two mids leave them crouching.",
  },
  {
    topic: "Standing block",
    question: "What fits a −15 recovery?",
    answer: "df+2 — Launches crouching too.",
  },
  {
    topic: "Low block",
    question: "What fits a −13 recovery?",
    answer: "ws1,2 — Two mids for the short window.",
  },
  {
    topic: "Low block",
    question: "What fits a −16 recovery?",
    answer: "ws2 — Full lift after a stagger.",
  },
];
export const throws: Guide["throws"] = [
  { move: "HAM.1+3", break: "1+2", use: "Start the chain from Hammer." },
  {
    move: "HAM.1+3,1",
    break: "1",
    use: "First continuation after the opening grab.",
  },
  { move: "HAM.1+3,2", break: "2", use: "Switch branches when they break 1." },
  { move: "uf+1+2", break: "1+2", use: "Tech roll cuts the throw damage." },
  { move: "db+1+2", break: "1+2", use: "Use directly from neutral." },
];
