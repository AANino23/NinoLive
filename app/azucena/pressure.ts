import type { Guide } from "../tekken/advanced-data";
export const positions: Guide["positions"] = [
  {
    name: "Libertador",
    state: "1,1 hits standing",
    entries: ["1,1", "d+2,3"],
    rule: "At +8 choose by guard height. The stance evades highs and lows but mids can hit you.",
    choices: [
      [
        "They duck",
        "LIB.2",
        "Engage Heat with the mid. At −8 let them act on block.",
      ],
      ["They stand", "LIB.3", "Take +2 from the quick low."],
      [
        "They freeze",
        "LIB.1",
        "The high leaves +3 on guard. Watch for a duck.",
      ],
    ],
  },
  {
    name: "Back turn",
    state: "db+3 hits at +4",
    entries: ["db+3", "4,1"],
    rule: "A second low gives them time to challenge.",
    choices: [
      ["They wait", "BT.3", "Low into Libertador. Block costs −13."],
      ["They press", "BT.1+2", "Confirm the counter before committing.", "bt"],
      ["They duck", "BT.3+4", "Use the launch on a hard read.", "back"],
    ],
  },
  {
    name: "Running elbow",
    state: "Running pair blocked",
    entries: ["f,f,F+3,2"],
    rule: "You have +2. A 13-frame mid still loses to a ten-frame jab.",
    choices: [
      ["They jab", "1", "Use the single jab to hold your turn."],
      ["They crouch", "df+1", "Clip the duck. Stop at −3 if guarded."],
      ["They retreat", "f,f,F+3,2", "Realign before chasing the backdash."],
    ],
  },
];
export const tools: Guide["tools"] = [
  {
    move: "LIB.2",
    role: "Libertador",
    use: "Engage Heat with the mid. At −8 let them act on block.",
  },
  { move: "LIB.3", role: "Libertador", use: "Take +2 from the quick low." },
  {
    move: "LIB.1",
    role: "Libertador",
    use: "The high leaves +3 on guard. Watch for a duck.",
  },
  {
    move: "BT.3",
    role: "Back turn",
    use: "Low into Libertador. Block costs −13.",
  },
  {
    move: "BT.1+2",
    role: "Back turn",
    use: "Confirm the counter before committing.",
  },
  { move: "BT.3+4", role: "Back turn", use: "Use the launch on a hard read." },
  {
    move: "1",
    role: "Running elbow",
    use: "Use the single jab to hold your turn.",
  },
  {
    move: "df+1",
    role: "Running elbow",
    use: "Clip the duck. Stop at −3 if guarded.",
  },
  {
    move: "f,f,F+3,2",
    role: "Running elbow",
    use: "Realign before chasing the backdash.",
  },
];
export const focus: Guide["focus"] = {
  Anna: "After a blocked HAM.2,2 take 3,2 at −14. Use 3,3 to engage Heat only when standing recovery is clear.",
  Law: "Float a close slide with ws4,1 and go directly to d+2,3. Do not add the opening knee.",
  Azucena:
    "Her running pair leaves her +2. Guard the jab follow-up and wait for the next entry before challenging.",
  Dragunov:
    "Use ws1 against the blocked d+2. Keep the pickup for a counter hit, not the ordinary punish.",
};
export const wake: Guide["wake"] = {
  "Open ground": [
    ["They lie still", "db+1+2", "Check grounded reach first."],
    ["Fast stand", "df+1", "Check their guard before risking a string."],
  ],
  Wall: [
    ["Crouch", "d+1+3", "Unbreakable on crouchers. Take Heat without a dash."],
    ["Stand", "uf+1+2", "Only use if you want the side switch."],
  ],
};
export const drills: Guide["drills"] = [
  {
    title: "Burst before flip",
    moves: ["df+2", "df+3", "d+4,1~2", "2+3", "df+4,1"],
    minutes: "4 min",
    task: "Run two slide-input strings after the knee. Dash to reach the second one and Burst immediately. Watch for the flip after Burst.",
    pass: "Five carries with no premature Tornado.",
  },
  {
    title: "Count at the wall",
    moves: ["df+3", "df+1,4", "df+4,1", "f,f,F+3,2"],
    minutes: "4 min",
    task: "Start with the seven-hit route and gradually close the wall distance. Call short, medium or long before Tornado ends.",
    pass: "Land the delay kick after three different carries.",
  },
  {
    title: "Libertador",
    minutes: "3 min",
    task: "Record two responses — they duck and they stand. Randomise playback. At +8 choose by guard height. The stance evades highs and lows but mids can hit you.",
    moves: ["LIB.2", "LIB.3", "LIB.1"],
    pass: "Call the response before committing. Get eight correct reads in ten.",
  },
  {
    title: "Back turn",
    minutes: "3 min",
    task: "Record two responses — they wait and they press. Randomise playback. A second low gives them time to challenge.",
    moves: ["BT.3", "BT.1+2", "BT.3+4"],
    pass: "Call the response before committing. Get eight correct reads in ten.",
  },
  {
    title: "Running elbow",
    minutes: "3 min",
    task: "Record two responses — they jab and they crouch. Randomise playback. You have +2. A 13-frame mid still loses to a ten-frame jab.",
    moves: ["1", "df+1", "f,f,F+3,2"],
    pass: "Call the response before committing. Get eight correct reads in ten.",
  },
  {
    title: "Standing block",
    minutes: "4 min",
    task: "Mix the last two block windows. i14 gets 3,2. At i15 take df+2. Repeat from tip range.",
    moves: ["1,2", "4,1", "df+1,4", "3,2", "df+2"],
    pass: "Ten punish indicators without a blocked retaliation.",
  },
  {
    title: "Low block",
    minutes: "4 min",
    task: "Mix the last two block windows. i13 gets ws1. At i15 take ws2. Repeat from tip range.",
    moves: ["ws4,1", "ws1", "ws2"],
    pass: "Ten punish indicators without a blocked retaliation.",
  },
  {
    title: "Stop at the wall",
    minutes: "5 min",
    task: "Move the starting point one backdash at a time. At seven hits, shorten the string to two. After seven, run straight in. Avoid adding the jab.",
    moves: ["df+3", "df+1,4", "df+4,1", "f,f,F+3,2", "1"],
    pass: "Land the first wall hit five times each side without hitting a grounded guard.",
  },
];
export const recall: Guide["recall"] = [
  {
    topic: "Libertador",
    question: "1,1 hits standing · They duck?",
    answer: "LIB.2 — Engage Heat with the mid. At −8 let them act on block.",
  },
  {
    topic: "Libertador",
    question: "1,1 hits standing · They stand?",
    answer: "LIB.3 — Take +2 from the quick low.",
  },
  {
    topic: "Back turn",
    question: "db+3 hits at +4 · They wait?",
    answer: "BT.3 — Low into Libertador. Block costs −13.",
  },
  {
    topic: "Back turn",
    question: "db+3 hits at +4 · They press?",
    answer: "BT.1+2 — Confirm the counter before committing.",
  },
  {
    topic: "Running elbow",
    question: "Running pair blocked · They jab?",
    answer: "1 — Use the single jab to hold your turn.",
  },
  {
    topic: "Running elbow",
    question: "Running pair blocked · They crouch?",
    answer: "df+1 — Clip the duck. Stop at −3 if guarded.",
  },
  {
    topic: "Standing block",
    question: "What fits a −14 recovery?",
    answer: "3,2 — Two mids. Use 3,3 to engage Heat on standing recovery.",
  },
  {
    topic: "Standing block",
    question: "What fits a −15 recovery?",
    answer: "df+2 — Launch even on crouching recovery.",
  },
  {
    topic: "Low block",
    question: "What fits a −13 recovery?",
    answer: "ws1 — Stay mid on low recovery.",
  },
  {
    topic: "Low block",
    question: "What fits a −15 recovery?",
    answer: "ws2 — Full launch.",
  },
];
export const throws: Guide["throws"] = [
  {
    move: "uf+1+2",
    break: "1+2",
    use: "Switch sides when your back is near the wall.",
  },
  {
    move: "d+1+3",
    break: "Unbreakable",
    use: "Use on a crouching target to engage Heat.",
  },
  {
    move: "1+3",
    break: "1 or 2",
    use: "Standard grab against standing guard.",
  },
];
