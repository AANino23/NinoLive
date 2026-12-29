import type { Guide } from "../tekken/advanced-data";
export const positions: Guide["positions"] = [
  {
    name: "Crouch check",
    state: "After a blocked low",
    entries: ["ws4", "ws1,4"],
    rule: "Pick the rising move by recovery.",
    choices: [
      ["Short window", "ws4", "Take +8 at −11."],
      ["They stagger", "ws3", "Launch only from −18.", "rise"],
      ["They recover upright at −14", "ws1,4", "Finish with f+3+4.", "rising"],
    ],
  },
  {
    name: "Keep-out",
    state: "One backdash away",
    entries: ["b+3", "f+2"],
    rule: "Wait for the approach to commit.",
    choices: [
      ["They whiff", "f+2", "Use the reach before they recover.", "whiff"],
      ["They step", "f+4", "Homing high. A duck beats it.", "homing"],
      [
        "They charge in",
        "b+3",
        "Call out a linear entry with the retreating kick.",
        "back",
      ],
    ],
  },
  {
    name: "Plus three",
    state: "f+4 blocked",
    entries: ["f+4"],
    rule: "The advantage covers a jab but an i13 mid can trade with i10.",
    choices: [
      ["They mash", "1,2", "Take the fast pair."],
      ["They duck", "df+1", "Check crouch then stop."],
      ["They wait", "db+3", "Take +4 crouching on hit. Risk −12."],
    ],
  },
];
export const tools: Guide["tools"] = [
  { move: "ws4", role: "Crouch check", use: "Take +8 at −11." },
  { move: "ws3", role: "Crouch check", use: "Launch only from −18." },
  { move: "ws1,4", role: "Crouch check", use: "Finish with f+3+4." },
  { move: "f+2", role: "Keep-out", use: "Use the reach before they recover." },
  { move: "f+4", role: "Keep-out", use: "Homing high. A duck beats it." },
  {
    move: "b+3",
    role: "Keep-out",
    use: "Call out a linear entry with the retreating kick.",
  },
  { move: "1,2", role: "Plus three", use: "Take the fast pair." },
  { move: "df+1", role: "Plus three", use: "Check crouch then stop." },
  {
    move: "db+3",
    role: "Plus three",
    use: "Take +4 crouching on hit. Risk −12.",
  },
];
export const focus: Guide["focus"] = {
  Asuka:
    "Watch for the b+3 extensions. If you see the stop at range, test f+2 before committing against the follow-up.",
  Anna: "On a square −14 hammer block use uf+2. Switch to a mid if the opponent stays low.",
  Dragunov:
    "His blocked d+2 leaves him low. Use ws4 to avoid the high second hit of ws1,4.",
  Law: "Use the slide route after a deep crouch block. A rising launcher can let the float fall too low.",
};
export const wake: Guide["wake"] = {
  Naniwa: [
    ["Quick stand", "d+2", "Use the spike to bring Heat into play."],
    ["They press", "b+4", "Confirm the counter before charging.", "knee"],
  ],
  Wall: [
    ["Side roll", "f+4", "Track their stand, but expect a duck."],
    ["Crouch", "1+2", "Use the safe mid lift.", "palm"],
  ],
};
export const drills: Guide["drills"] = [
  {
    title: "Jab clearance",
    moves: ["f,F+2,3*", "db+1,4", "1,2,3", "uf+1,2"],
    minutes: "4 min",
    task: "Watch the combo counter as the first jab passes over the opponent. Dash under the flip and adjust until only the last two hits connect.",
    pass: "Land the scoop after both hits five times in a row.",
  },
  {
    title: "Rebuild Naniwa",
    moves: ["df", "uf+1,2", "2+3", "NWG.u+1+2", "f+3+4"],
    minutes: "4 min",
    task: "Low parry with Burst available. Use it after the scoop, spend the buff and finish with the advancing kick.",
    pass: "Verify the buff icon returns on the last hit on both sides.",
  },
  {
    title: "Crouch check",
    minutes: "3 min",
    task: "Record two responses — short window and they stagger. Randomise playback. Pick the rising move by recovery.",
    moves: ["ws4", "ws3", "ws1,4"],
    pass: "Call the response before committing. Get eight correct reads in ten.",
  },
  {
    title: "Keep-out",
    minutes: "3 min",
    task: "Record two responses — they whiff and they step. Randomise playback. Wait for the approach to commit.",
    moves: ["f+2", "f+4", "b+3"],
    pass: "Call the response before committing. Get eight correct reads in ten.",
  },
  {
    title: "Plus three",
    minutes: "3 min",
    task: "Record two responses — they mash and they duck. Randomise playback. The advantage covers a jab but an i13 mid can trade with i10.",
    moves: ["1,2", "df+1", "db+3"],
    pass: "Call the response before committing. Get eight correct reads in ten.",
  },
  {
    title: "Standing block",
    minutes: "4 min",
    task: "Mix the last two block windows. i16 gets 1+2. At i17 take f+2. Repeat from tip range.",
    moves: ["1,2", "2,3", "uf+1,2", "uf+2", "df+2", "1+2", "f+2"],
    pass: "Ten punish indicators without a blocked retaliation.",
  },
  {
    title: "Low block",
    minutes: "4 min",
    task: "Mix the last two block windows. i14 gets ws1,4. At i18 take ws3. Repeat from tip range.",
    moves: ["ws4", "ws2,1", "ws1,4", "ws3"],
    pass: "Ten punish indicators without a blocked retaliation.",
  },
  {
    title: "Stop at the wall",
    minutes: "5 min",
    task: "Move the starting point one backdash at a time. Use the quick two hits for short space. Dash into the punch and kick to send them farther.",
    moves: ["df+3", "d+3+4", "db+4,3", "2,3"],
    pass: "Land the first wall hit five times each side without hitting a grounded guard.",
  },
];
export const recall: Guide["recall"] = [
  {
    topic: "Crouch check",
    question: "After a blocked low · Short window?",
    answer: "ws4 — Take +8 at −11.",
  },
  {
    topic: "Crouch check",
    question: "After a blocked low · They stagger?",
    answer: "ws3 — Launch only from −18.",
  },
  {
    topic: "Keep-out",
    question: "One backdash away · They whiff?",
    answer: "f+2 — Use the reach before they recover.",
  },
  {
    topic: "Keep-out",
    question: "One backdash away · They step?",
    answer: "f+4 — Homing high. A duck beats it.",
  },
  {
    topic: "Plus three",
    question: "f+4 blocked · They mash?",
    answer: "1,2 — Take the fast pair.",
  },
  {
    topic: "Plus three",
    question: "f+4 blocked · They duck?",
    answer: "df+1 — Check crouch then stop.",
  },
  {
    topic: "Standing block",
    question: "What fits a −16 recovery?",
    answer: "1+2 — Lift crouching targets.",
  },
  {
    topic: "Standing block",
    question: "What fits a −17 recovery?",
    answer: "f+2 — Long reach for pushback.",
  },
  {
    topic: "Low block",
    question: "What fits a −14 recovery?",
    answer: "ws1,4 — Follow with f+3+4.",
  },
  {
    topic: "Low block",
    question: "What fits a −18 recovery?",
    answer: "ws3 — Full rising combo.",
  },
];
export const throws: Guide["throws"] = [
  { move: "df+2+3", break: "2", use: "Choose over a breakable floor." },
  { move: "uf+1+2", break: "1+2", use: "Leave them face up." },
  {
    move: "FC.db+1+2",
    break: "1+2",
    use: "Use from crouch against passive standing guard.",
  },
];
