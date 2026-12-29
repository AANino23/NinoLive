import type { Guide } from "../tekken/advanced-data";
export const positions: Guide["positions"] = [
  {
    name: "Jab punish",
    state: "2,1 hits at +7",
    entries: ["2,1"],
    rule: "Show a mid before testing a throw break.",
    choices: [
      ["They duck", "df+1", "Catch the crouch and keep +7 on hit."],
      ["They stand", "db,n,f+2+4", "Test a 2 break after the jab pair."],
      ["They backdash", "f,F+4", "Chase with the advancing mid."],
    ],
  },
  {
    name: "Running mix",
    state: "At dash range",
    entries: ["f,f,F+2+4", "f,F+4"],
    rule: "Hide the throw behind the same forward movement.",
    choices: [
      [
        "They freeze",
        "f,f,F+2+4",
        "Aim for 1+2 break timing from point blank.",
      ],
      [
        "They duck",
        "f,F+4",
        "Stay mid. In Heat the dash links to two cancels.",
      ],
      ["They whiff", "f,n,d,df+2", "Wait until the limb retracts.", "dark"],
    ],
  },
  {
    name: "Bad Jaguar",
    state: "After stance entry",
    entries: ["f+3+4"],
    rule: "Distinguish a grounded opponent from an air catch.",
    choices: [
      ["Stand guard", "BAD.4", "Chip away at the legs. −13 if blocked."],
      [
        "They challenge",
        "BAD.1,2",
        "The high starts at i11. Stop if they crouch.",
      ],
      ["They duck", "BAD.2", "Use the mid before finishing a string."],
    ],
  },
];
export const tools: Guide["tools"] = [
  {
    move: "df+1",
    role: "Jab punish",
    use: "Catch the crouch and keep +7 on hit.",
  },
  {
    move: "db,n,f+2+4",
    role: "Jab punish",
    use: "Test a 2 break after the jab pair.",
  },
  {
    move: "f,F+4",
    role: "Running mix",
    use: "Stay mid. In Heat the dash links to two cancels.",
  },
  {
    move: "f,f,F+2+4",
    role: "Running mix",
    use: "Aim for 1+2 break timing from point blank.",
  },
  {
    move: "f,n,d,df+2",
    role: "Running mix",
    use: "Wait until the limb retracts.",
  },
  {
    move: "BAD.4",
    role: "Bad Jaguar",
    use: "Chip away at the legs. −13 if blocked.",
  },
  {
    move: "BAD.1,2",
    role: "Bad Jaguar",
    use: "The high starts at i11. Stop if they crouch.",
  },
  {
    move: "BAD.2",
    role: "Bad Jaguar",
    use: "Use the mid before finishing a string.",
  },
];
export const focus: Guide["focus"] = {
  "Armor King":
    "Duck the high after df+2 and use ws1. If the elbow stops on your guard, b+1,2 fits the −12 window.",
  Anna: "Against both hammer swings, wait for the second block and buffer db+2,3. Hopkick is too slow.",
  Law: "Block the slide close and float with ws4. Leave out df+1 after the knee pickup.",
  Bryan:
    "Punish Hatchet with ws3,1. If Heat is active, decide before contact whether to spend the Dash.",
};
export const wake: Guide["wake"] = {
  "Air throw": [
    ["Late catch", "BAD.1+3", "Choose the longer grab on the previous juggle."],
    ["Stay down", "OTG.d+4", "Check grounded reach before extending."],
  ],
  Wall: [
    [
      "Stand up",
      "f,b,db,d,df,f+1",
      "Use with your back to the wall to switch sides.",
    ],
    ["Crouch", "d+2+4", "Catch a committed crouch and engage Heat."],
  ],
};
export const drills: Guide["drills"] = [
  {
    title: "Two cancels",
    moves: ["df+1", "f+3,2", "f,n,d,df+1", "f+3,2,1"],
    minutes: "4 min",
    task: "Launch with hopkick. Hold down-forward through the second hit and press just 1. Repeat the string without holding on the last pass.",
    pass: "Get the upper once and the flip once in five straight runs.",
  },
  {
    title: "Shoulder height",
    moves: ["f+1+2", "AIR.BAD.2+4", "2+3", "ws3,1"],
    minutes: "4 min",
    task: "Alternate the air grab and Burst at the same shoulder contact. Set a bear as the second opponent and use the running grab instead.",
    pass: "Five catches and five grounded stomp finishes without a missed shoulder.",
  },
  {
    title: "Jab punish",
    minutes: "3 min",
    task: "Record two responses — they duck and they stand. Randomise playback. Show a mid before testing a throw break.",
    moves: ["df+1", "db,n,f+2+4", "f,F+4"],
    pass: "Call the response before committing. Get eight correct reads in ten.",
  },
  {
    title: "Running mix",
    minutes: "3 min",
    task: "Record two responses — they freeze and they duck. Randomise playback. Hide the throw behind the same forward movement.",
    moves: ["f,f,F+2+4", "f,F+4", "f,n,d,df+2"],
    pass: "Call the response before committing. Get eight correct reads in ten.",
  },
  {
    title: "Bad Jaguar",
    minutes: "3 min",
    task: "Record two responses — stand guard and they challenge. Randomise playback. Distinguish a grounded opponent from an air catch.",
    moves: ["BAD.4", "BAD.1,2", "BAD.2"],
    pass: "Call the response before committing. Get eight correct reads in ten.",
  },
  {
    title: "Standing block",
    minutes: "4 min",
    task: "Mix the last two block windows. i14 gets db+2,3. At i15 take uf+4. Repeat from tip range.",
    moves: ["2,1", "b+1,2", "f+1+4", "db+2,3", "uf+4"],
    pass: "Ten punish indicators without a blocked retaliation.",
  },
  {
    title: "Low block",
    minutes: "4 min",
    task: "Mix the last two block windows. i13 gets ws3,1. At i15 take ws1. Repeat from tip range.",
    moves: ["ws4", "ws2", "ws3,1", "ws1"],
    pass: "Ten punish indicators without a blocked retaliation.",
  },
  {
    title: "Stop at the wall",
    minutes: "5 min",
    task: "Move the starting point one backdash at a time. Two kicks if the first falls short. Burst off the shoulder, then extend with the Heat upper.",
    moves: ["df+3", "4,3", "db+2,3", "f+1+2~F"],
    pass: "Land the first wall hit five times each side without hitting a grounded guard.",
  },
];
export const recall: Guide["recall"] = [
  {
    topic: "Jab punish",
    question: "2,1 hits at +7 · They duck?",
    answer: "df+1 — Catch the crouch and keep +7 on hit.",
  },
  {
    topic: "Jab punish",
    question: "2,1 hits at +7 · They stand?",
    answer: "db,n,f+2+4 — Test a 2 break after the jab pair.",
  },
  {
    topic: "Running mix",
    question: "At dash range · They freeze?",
    answer: "f,f,F+2+4 — Aim for 1+2 break timing from point blank.",
  },
  {
    topic: "Running mix",
    question: "At dash range · They duck?",
    answer: "f,F+4 — Stay mid. In Heat the dash links to two cancels.",
  },
  {
    topic: "Bad Jaguar",
    question: "After stance entry · Stand guard?",
    answer: "BAD.4 — Chip away at the legs. −13 if blocked.",
  },
  {
    topic: "Bad Jaguar",
    question: "After stance entry · They challenge?",
    answer: "BAD.1,2 — The high starts at i11. Stop if they crouch.",
  },
  {
    topic: "Standing block",
    question: "What fits a −14 recovery?",
    answer: "db+2,3 — Two mids. The high alternative can miss.",
  },
  {
    topic: "Standing block",
    question: "What fits a −15 recovery?",
    answer: "uf+4 — Hopkick for grounded recovery.",
  },
  {
    topic: "Low block",
    question: "What fits a −13 recovery?",
    answer: "ws3,1 — Two mids engage Heat.",
  },
  {
    topic: "Low block",
    question: "What fits a −15 recovery?",
    answer: "ws1 — Full launch.",
  },
];
export const throws: Guide["throws"] = [
  {
    move: "f,b,db,d,df,f+1",
    break: "1",
    use: "Giant Swing switches sides. Put your back near the wall.",
  },
  { move: "db,n,f+2+4", break: "2", use: "Threaten a floor break." },
  {
    move: "f,f,F+2+4",
    break: "1+2",
    use: "Hide Shining Wizard in a forward approach.",
  },
  {
    move: "d+2+4",
    break: "Unbreakable",
    use: "Crouching target only. Heat engagement without a dash.",
  },
  {
    move: "d+1+3",
    break: "Unbreakable",
    use: "Crouching target over breakable flooring.",
  },
];
