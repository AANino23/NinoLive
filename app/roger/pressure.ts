// Each position is keyed to the contact that actually grants the advantage.
export type Choice = [read: string, input: string, tip: string, route?: string];
type Position = {
  name: string;
  entries: string[];
  state: string;
  rule: string;
  choices: Choice[];
};
export const positions: Position[] = [
  {
    name: "Rocket",
    entries: ["2,1", "df+2", "uf+1,3", "db+3,3"],
    state: "+9 on hit · ROC",
    rule: "Confirm the entry. On a blocked 2,1 you’re −1. On a normal hit take Rocket or hold back to stay standing at +6. On a df+2 counter hit go straight to the juggle.",
    choices: [
      [
        "They jab or crouch",
        "ROC.3+4",
        "The i14 mid leaves a five-frame gap at +9. Take the knockdown. On a counter hit add the Nature Step upper.",
        "chip",
      ],
      [
        "They stand still",
        "ROC.3",
        "The low reaches in nine frames from +9. Take +6 on hit. If they block it, expect a rising kick.",
      ],
      [
        "They respect the mid",
        "ROC.2",
        "Reset at +3 on guard. They can duck this high, so check the duck before using it.",
      ],
      [
        "You need Heat",
        "ROC.4,3",
        "Mid, mid into Heat. The first kick is −5 alone. The second commits to −13 on guard.",
        "rockdash",
      ],
      [
        "They wait for the low",
        "ROC.1",
        "Slow launching mid with +7 on guard. Use it on a freeze. An immediate jab can interrupt.",
        "roc",
      ],
      [
        "The punch counter hits",
        "df+2",
        "Recognise the launch before you commit the double Rocket flurry.",
        "chdf",
      ],
    ],
  },
  {
    name: "Astronauts",
    entries: ["f+1+3", "db+1+2", "b+3+4", "H.2+3"],
    state: "+13 AST · throw, hit or blocked Smash",
    rule: "A successful climbing throw, a clean armour hit or a blocked Heat Smash puts you in the strong mix. A blocked b+3+4 gives only +5. Their jab can float you there. Tap down to land early.",
    choices: [
      [
        "They duck the grab",
        "AST.1",
        "Fastest mid at i18. Engage Heat or hold forward for the Heat Dash launch. Accept −5 when guarded.",
        "astdash",
      ],
      [
        "They freeze upright",
        "AST.3+4",
        "Unbreakable high grab. Ducking still evades it. Use it after the +13 entry when you’ve seen them stand.",
      ],
      [
        "They step",
        "AST.4",
        "Homing high. Take +4 on guard. This is also the pickup after the rising launcher.",
        "ws1",
      ],
      [
        "They crouch then block",
        "AST.3",
        "Mid leaves +3 on guard. At the wall, watch for the knockdown and use the uppercut if they stay close.",
      ],
    ],
  },
  {
    name: "Bobbin Dance",
    entries: ["H.f+2,1,2", "H.d+3+4", "H.f+3+4"],
    state: "+10 BOB · Heat only",
    rule: "Enter after the full high string is blocked or the Heat sweep or armoured mid hits. The armoured mid is neutral on block. The sweep is −14 on block. Hold down-back to exit Bobbin.",
    choices: [
      [
        "They stand or jab",
        "BOB.1",
        "Unblockable high at i13. Use it immediately at +10 and chase the knockdown. A duck beats it.",
        "bobhigh",
      ],
      [
        "They duck",
        "BOB.2",
        "Mid launcher with Tornado already spent. Take the spin pickup on hit. Break off at neutral on block. Watch for armour.",
        "bob",
      ],
      [
        "They duck before Bobbin",
        "H.f+2,1,df+2",
        "Change the third high to a mid. The first two highs jail on block, but the third can be ducked. The mid is a read even if the first two hit.",
        "rush",
      ],
      [
        "They wait after two hits",
        "H.f+2,1",
        "Stop at −1 and watch the response. Save the timer when they are ready for the last high.",
      ],
    ],
  },
  {
    name: "Back turn",
    entries: ["ub+3", "f+4"],
    state: "+8 BT on kick hit · −4 BT on block",
    rule: "The short reverse kick grants the real advantage. A single f+4 leaves you back turned at −1 on hit and −2 on block. Avoid repeating the same follow-up from both entries.",
    choices: [
      [
        "They swing",
        "BT.1",
        "Fast i8 high. At −2 it trades with an immediate i10 jab on timing alone. A crouch can make it whiff.",
      ],
      [
        "They stand",
        "BT.4",
        "i17 low gives +7 and keeps your back turned. Use it after +8 to beat a standard jab.",
      ],
      [
        "They duck",
        "BT.3+4",
        "The i14 mid launches. At −13 on guard, make the low read count.",
        "bt",
      ],
      [
        "They hesitate",
        "BT.3",
        "Slower mid with +5 and forced crouch on block. They can interrupt it even at +8.",
      ],
    ],
  },
  {
    name: "Frame traps",
    entries: ["uf+2", "f,f,F+3", "b+1+2"],
    state: "Guard contact · check their fastest reply",
    rule: "Use the gap to challenge predictable buttons. These timings assume immediate inputs and a target in range. Step, duck, parry and armour can change the result.",
    choices: [
      [
        "Running kick blocked · +6",
        "df+2",
        "i15 becomes a nine-frame challenge. Counter-hit their jab and start the Rocket juggle. On normal hit play +9 ROC.",
        "chdf",
      ],
      [
        "Jumping mid blocked · +5",
        "b+1+2",
        "i15 trades with an i10 button. A clean counter hit gives +14. Confirm the reaction before going for Space Walk.",
        "chhead",
      ],
      [
        "Headbutt blocked · +1c",
        "1",
        "Check an immediate button if they stand up. A crouching jab can go under yours. Delay and guard when they show that habit.",
      ],
      [
        "They keep stepping",
        "df+3",
        "Use the homing mid when you expect lateral movement. At i19 it loses to a quick challenge. Stop on guard.",
      ],
      [
        "They duck a throw",
        "uf+2",
        "The mid beats the crouch, gives +5 on guard and can counter-hit launch a delayed challenge.",
        "chuf",
      ],
    ],
  },
];
export const wake: Record<string, Choice[]> = {
  "Rocket reset": [
    [
      "Quick rise",
      "ws4",
      "After the single Rocket flurry, use the fast rising mid to check a stand. Take +5 on a normal hit.",
    ],
    [
      "Stay down",
      "hFC.3",
      "Keep crouch and sweep the floor. If they stand and low block you give up −14.",
    ],
    [
      "Spring kick",
      "B",
      "Wait in standing guard. If they bounce out of reach, take space. Confirm recovery before spending a launcher.",
    ],
  ],
  "Wall tech": [
    [
      "Tech then stand",
      "f+1+3",
      "Realign first. Use the climbing grab after they return to standing. It sets up +13 Astronauts with no initial damage.",
    ],
    [
      "Tech then duck",
      "b+1+2",
      "Use the quick mid once they rise. Take +1 and forced crouch on guard. Counter hit earns a short follow-up.",
      "chhead",
    ],
    [
      "Tech sideways",
      "df+3",
      "Let the roll finish and check movement with the homing mid. A buffered jab can beat a late attempt.",
    ],
  ],
  "They swing": [
    [
      "Wake-up low",
      "db",
      "Block before committing. Use ws4 for a small window or ws1 only once you recognise a launch punish.",
      "ws1",
    ],
    [
      "Wake-up mid",
      "B",
      "Block and identify the move. Wait for a clean miss before spending the hopkick.",
      "hop",
    ],
    [
      "They delay",
      "f,F+2",
      "Stop outside the get-up kick and let it miss. Use the dash mid to cover the gap while they recover.",
    ],
  ],
};
