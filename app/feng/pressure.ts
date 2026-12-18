import {
  drill,
  toolsFor,
  type Guide,
  type Position,
} from "../tekken/advanced-data";

export const positions: Position[] = [
  {
    name: "Elbow at zero",
    entries: ["df+1"],
    state: "0 on block · +6 on hit",
    rule: "Separate the two outcomes. At zero, watch how they take their turn. On hit, a second elbow beats a normal jab if they stay in front.",
    choices: [
      [
        "They jab after blocking",
        "b+1",
        "At equal frames your i10 palm can trade. Confirm a counter knockdown before committing to shoulder. If they duck, you lose the exchange.",
        "palm",
      ],
      [
        "They step right away",
        "b+4",
        "Use the tracking mid to catch lateral movement. The single knee is −10. A delayed high follow-up can be ducked.",
      ],
      [
        "They reach with a short string",
        "b+3+4",
        "Create a miss with Deceptive Step. Only press the launch when you see the recovery. A long second hit can still catch the retreat.",
      ],
      [
        "They respect the hit",
        "db+3",
        "Take the low for +4 and a crouching opponent. At −15 on block, this needs a reason. Alternate with a mid.",
      ],
    ],
  },
  {
    name: "Kenpo",
    entries: ["b+3+4", "db+1~B"],
    state: "KNP · retreat or confirmed entry",
    rule: "Manual Kenpo needs space behind you. Holding back from db+1 gives +7 on hit but leaves you exposed at −9 on block. Watch the end of their string before committing.",
    choices: [
      [
        "Big committed miss",
        "KNP.3",
        "i22 mid spends Tornado. Use the kick only against long recovery. Blocked at −14.",
        "knp",
      ],
      [
        "Small upright miss",
        "KNP.2",
        "i14 high Heat engager. Take it against a tall recovery. A crouching opponent can slip under it.",
      ],
      [
        "They wait for the mid",
        "KNP.1",
        "Low for +4 on hit. The sweep is slower than a jab even after the db+1 transition. Check their challenge first.",
      ],
      [
        "They chase deep",
        "b",
        "Return to guard as the retreat finishes. Record their longest advancing mid to see where Kenpo stops creating a miss.",
      ],
    ],
  },
  {
    name: "Lingering Shadow",
    entries: ["d,df,f", "b+3~DF", "b+4,2~DF"],
    state: "CD · knee transition",
    rule: "Hold down-forward on b+3 for +6 on block. The same transition after b+4,2 is −1 on block and +8 on hit. Confirm which entry you used before taking the elbow.",
    choices: [
      [
        "They jab after the pair hits",
        "CD.1+2",
        "At +8 this i16 mid wins against a standard jab. Confirm CH into shoulder. At +6 after the blocked knee a jab can trade.",
        "elbow",
      ],
      [
        "They block standing",
        "CD.1",
        "Low that ends at neutral on hit. Avoid a second automatic low. A block gives up i14 punishment.",
      ],
      [
        "They crouch or try a low parry",
        "CD.2",
        "Mid launcher. Use the instant-spin route. On block they have 14 frames, so keep the safe elbow in rotation.",
        "slide",
      ],
      [
        "They expect the stance attack",
        "b+3",
        "Stay standing on the original knee for +4 on block. Use a quick mid, or take a short step and guard to see how they answer.",
      ],
    ],
  },
  {
    name: "Back turn",
    entries: ["1,2,2~B", "f+4~B", "b+3~4"],
    state: "BT · +5 after Firestorm hits",
    rule: "The jab string only gives this mix on hit. Holding back through a blocked final high leaves you at −11. After the wheel launches, use the turn pickup immediately.",
    choices: [
      [
        "They jab or duck",
        "BT.1+2",
        "Mid elbow. At +5 its i16 startup still leaves a gap against i10. Treat it as a duck read, or a counter to a slower swing.",
      ],
      [
        "They freeze upright",
        "BT.d+3",
        "Move into clean-hit range before sweeping. On a shallow hit you get no launcher. A block gives up a full combo.",
        "bt",
      ],
      [
        "They crouch on the low timing",
        "BT.2",
        "Safe mid Heat engager. When Heat is running, hold forward on a confirmed hit for the full juggle.",
        "btHD",
      ],
      [
        "They stand and break generics",
        "BT.1+4",
        "i12 throw with a 1+2 break. Use the elbow against a duck.",
      ],
    ],
  },
  {
    name: "Shifting Clouds",
    entries: ["f+3+4"],
    state: "STC · string read",
    rule: "Use the forward stance against a repeatable punch rhythm. Identify the automatic two-hit parry before choosing an attack. Test kicks and delayed hits separately.",
    choices: [
      [
        "Two hits absorbed",
        "STC.P",
        "Watch for the automatic strike. The pickup uses a dash kick pair. Do not press an extra stance punch.",
        "catch",
      ],
      [
        "They wait standing",
        "STC.4",
        "Low at +3 on hit. On a counter hit you have time for the shoulder. Blocked at −13.",
      ],
      [
        "They duck the high",
        "STC.1+2",
        "Mid leaves them crouching on block at −9. Confirm the knockdown before committing to the grounded hit.",
      ],
      [
        "They repeatedly duck early",
        "STC.1",
        "Use the riskier launching mid against a committed crouch. It is −15 on block.",
        "cloud",
      ],
    ],
  },
  {
    name: "Heat at the wall",
    entries: ["H.b+1", "H.b+4,3+4", "H.3+4"],
    state: "Active Heat · choose what to spend",
    rule: "Keep enough time for the knee spike if the wall is close. A shoulder dash consumes the rest of the gauge. Decide before you press forward.",
    choices: [
      [
        "Standing −10 block",
        "H.b+1",
        "Use the Heat palm against a standing target for a normal-hit knockdown. Take the shoulder without holding forward to keep Heat.",
        "hPalm",
      ],
      [
        "They challenge the extension",
        "b+4",
        "End on the first knee or bait their response. The gap into the stomp allows a fast interrupt or early right step.",
      ],
      [
        "They stay pinned",
        "H.b+4,3+4",
        "The full sequence is +7 on block. A confirmed wall juggle uses the low back-turn finish. A blocked string is a pressure decision.",
      ],
      [
        "They backdash out",
        "f,F+2~F",
        "Catch a confirmed retreat with the advancing mid. Hold forward only on the hit you want to convert.",
        "hd",
      ],
    ],
  },
];
export const wake: Guide["wake"] = {
  "After 3,3": [
    [
      "Immediate tech",
      "f,F+3",
      "Buffer the dash as the pair recovers. Aim the stomp at landing and test both tech directions.",
    ],
    [
      "Spring kick",
      "b",
      "Stop just beyond the kick. Let it miss before using the long double kick.",
    ],
    [
      "They stay down",
      "OTG.d+3+4",
      "Dash to the body first. The grounded stomp is a commitment if they roll.",
    ],
  ],
  "Wall slide": [
    [
      "They stay down",
      "OTG.d+3+4",
      "Use the grounded stomp if you stayed close. If the shoulder left a gap, close it behind guard.",
    ],
    [
      "They rise ducking",
      "b+3",
      "Time the knee for the standing recovery. Hold down-forward only if you want the CD transition.",
    ],
    [
      "They tech sideways",
      "b+4",
      "Realign before pressing the tracking knee. A wake-up kick can beat a late check.",
    ],
  ],
  "After shoulder": [
    [
      "They quick rise",
      "f,F+2",
      "Dash with the wake-up and use the mid if they slip backwards. Leave Heat Dash off unless it connects.",
    ],
    [
      "They wait on the floor",
      "f,F+3",
      "After a shoulder Heat Dash the stomp is a short conversion. After a raw knockdown it is a timing read.",
    ],
    [
      "They kick early",
      "b+3+4",
      "With room behind you, let the kick fall short. Confirm the miss before committing to KNP.3.",
      "knp",
    ],
  ],
};
export const throws: Guide["throws"] = [
  {
    move: "uf+1+2",
    break: "1+2",
    use: "Command throw with floor break. Pin them over a breakable panel before showing the grab.",
  },
  {
    move: "BT.1+4",
    break: "1+2",
    use: "Back-turn command throw. Pair with the mid elbow when they duck the throw.",
  },
  {
    move: "1+3",
    break: "1 or 2",
    use: "Either punch breaks this. Use it to check whether they stand still through your plus frames.",
  },
  {
    move: "2+4",
    break: "1 or 2",
    use: "The other generic uses the same break. Switch to a command throw if they tech with one punch.",
  },
];
export const tools = toolsFor(positions, {
  "1,3": "Fast +8 punish up close. Keep your front facing them.",
  "1,2,2": "Damage punish into optional back turn. Hold back only on a hit.",
  "df+1": "Mid at zero on block. Check the jab, step or duck that comes next.",
  "b+1+2": "i13 mid shoulder for a confirmed recovery. −19 on block.",
  "uf+4": "i15 close launch. Test the range after pushback.",
  ws3: "i15 rising launcher. Use the same opening as the hopkick.",
  "ws1,3": "i13 rising pair for Heat. Do not finish into a low profile.",
  "ws1,2": "Two mids for a low recovery.",
  "f+3,4": "Long whiff punish. Confirm the miss before the second kick.",
  "f+2,1,2":
    "Confirm the second hit before finishing. The last mid is −19 on block.",
  "SS.4":
    "Clean hit only. Threaten the side-step mid when they start crouching.",
  "SS.1+2": "Plus mid from a step. Keep the short check ready after a block.",
  "b+4,2": "i12 mid into high. Hold down-forward on hit for the slide options.",
  "df+4,3":
    "Long splat when hopkick would miss. They can duck the second kick.",
});
export const drills = [
  drill(
    "−13 or launch",
    4,
    ["b+1+2", "uf+4", "df+3"],
    "Randomise Roger’s hopkick, Kazuya’s 1,1,2 and a safe stop. Block, check range and commit only when the window is real.",
    "Ten correct answers, including two deliberate holds.",
  ),
  drill(
    "Delayed kick",
    5,
    ["uf+4", "ws3", "f,F+4,3", "b+3~DF", "CD.2"],
    "Alternate hopkick and rising kick. Watch the delayed 3 lift high enough for one jab, knee and slide punch.",
    "Five consecutive conversions on each side.",
  ),
  drill(
    "Kenpo reach",
    3,
    ["b+3+4", "KNP.2", "KNP.3"],
    "Record a short jab string and a longer advancing finish. Retreat from both at the same range. Observe which one reaches.",
    "Launch only the big miss. Guard the chase.",
  ),
  drill(
    "Turn or stop",
    4,
    ["1,2,2~B", "BT.2", "BT.d+3"],
    "Punish into back turn. Randomise crouch, standing guard and jab. Separate the clean hit sweep from a shallow hit.",
    "Call out the height and skip the juggle on shallow hits.",
  ),
  drill(
    "Wall contact count",
    5,
    ["df+4,3", "f+3,2", "df+1", "b+1+2"],
    "Move the start position until the first kick splats instead of the second. Drop a wall hit before shoulder.",
    "Land both heights three times without a dropped shoulder.",
  ),
  drill(
    "Heat spike",
    4,
    ["2+3", "df+1", "H.b+4,3+4", "BT.d+3"],
    "Loop one square wall splat with Burst available, then already in Heat. Remove Burst on the second run.",
    "Finish with the back-turn low on both paths.",
  ),
  drill(
    "No spin left",
    4,
    ["df+3", "ws2", "uf+3", "3,3"],
    "Alternate a Lift Kick and a rising uppercut counter. Feed both into the oki ender. Switch the dummy between tech and spring kick.",
    "Never attempt a second Tornado.",
  ),
  drill(
    "Clouds timing",
    3,
    ["f+3+4", "STC.P", "1+2"],
    "Record a single punch, two quick punches and a delayed mid. Match the punch parry to the recording. Wait for the automatic hit on two absorbs.",
    "Name the recovery before starting a pickup.",
  ),
];
export const focus: Record<string, string> = {
  Alisa:
    "Keep room for Kenpo against short pokes. When saws come out, walk before committing to the shoulder. Under the high rocket punch, use ws3.",
  Anna: "Her hammer covers a late retreat. Step before the swing or block both mids for shoulder. Stay crouched under the high after the low.",
  "Armor King":
    "Leave room for a back step against jab entries. Keep the i12 knee pair for a confirmed stop, then decide whether to slide.",
  Asuka:
    "Test her reversals with a single elbow or knee. Avoid swinging the hopkick while her long evasive kick is still active.",
  Azucena:
    "Walk the approach before she closes in. Against the low that catches the walk, choose the rising mid pair if her head stays down.",
  Bob: "Keep a mid ready when he crouch dashes. Shoulder punishes a miss without chasing too far. After a stagger use the full-crouch launch.",
  Bryan:
    "Respect the elbow after a hatchet hits. On a block, take ws1,3 for Heat. If he keeps ending the elbow with a kick, punish with shoulder.",
  Claudio:
    "Separate the running high from the hopkick. A committed duck earns Bow Kick, a standing hopkick block earns shoulder.",
  Clive:
    "Avoid retreating on autopilot against sword range. Stop after one jab, block the armour and take shoulder. Duck the high only on the correct branch.",
  "Devil Jin":
    "Use the knee to check movement and keep your crouch short. Launch the low stagger from full crouch and shoulder the unsafe mid finish.",
  Dragunov:
    "Give the running punch room to miss. After blocking d+2, take ws1,3 for Heat or ws1,2 for the low recovery. On a ducked third punch go straight into Bow Kick.",
  Eddy: "Avoid high strings over Relax. Use shoulder after a punishable low-profile recovery. Delay the jab until the handstand transition is clear.",
  Fahkumram:
    "Hold guard against the delayed charge. If you have room, evade the line before pressing the long double kick. On a clean stop take the knee pair.",
  Feng: "Watch the retreat after his elbow. Stop your pressure before his Kenpo whiff trap, then advance behind guard and punish a missed kick.",
  Heihachi:
    "Prefer a short step into guard over a long retreat against his advancing mids. Jab the airborne kick gap only after recognising the first two punches.",
  Hwoarang:
    "Block the low before ducking the high. Hold your crouch until the kick passes and use ws4 if the recovery is short. Do not force Kenpo from the wall.",
  "Jack-8":
    "Guard for the second arm. At a confirmed single uppercut stop, shoulder reaches farther than the hopkick. Dash first against the extended recovery.",
  Jin: "His d+2 is a rising pair punish. Keep ws3 for a bigger low. Learn the mid and low kick timings before stepping his jab sequence.",
  Jun: "Watch the extension on the keepout kick. Use Lift Kick on the plain stop if it reaches, then remember the spin is already spent.",
  Kazuya:
    "Step early against a fixed dash timing, guard again before the second dash. Punish the flash punch finish with hopkick. Do not swing after two jabs.",
  King: "Use the elbow to challenge a predictable approach. Stay alert to Giant Swing after plus frames. Ducking the high after the long mid is a separate read.",
  "Kuma / Panda":
    "Against a bear, use the compact hopkick route first. Test the last dash on the wider body. Wait for all three paws before launching.",
  Kunimitsu:
    "Shorten your pressure when she retreats. Watch the line of the stab, then confirm shoulder range. On a high miss take the rising launcher.",
  Lars: "After a jab punish he is already in Limited Entry. Challenge a blocked transition with the right mid. Against the sweep use the full crouching punish.",
  Law: "Test the slide recovery before choosing a rising launch. A floating slide needs a quick pickup. For the flip string, confirm whether he stops before attacking.",
  Lee: "Avoid predictable palm checks into his counter timing. Step from the jab, confirm the low recovery, then choose a rising punish. Wait out the just-frame kicks.",
  Leo: "Check the step between the elbow and knee. If the knee is already blocked, respect the stance. Use the short knee when a high jab would miss.",
  Leroy:
    "A stalled jab rhythm can bait the parry. Stop at the elbow and move. On a blocked stance kick, check for the extension before committing to shoulder.",
  Lidia:
    "Stay compact around her advancing punch. Watch the next stance before committing to palm. If she chooses the big low, take the rising launch.",
  Lili: "Catch sideways movement with the knee. Pause for Matterhorn after a single jab. On block there is time for both hits of Climbing Dragon if close.",
  "Miary Zo":
    "Watch the stance finish before crouching. The mid alternative gives a shoulder punish. Keep the rising pair ready for the low that catches late steps.",
  Nina: "Stay under the jab after the low and cover her sidestep cancel with ws4. Wait for a clear recovery before choosing the larger rising punish.",
  Paul: "Check where the fist lands before answering. Try shoulder when hopkick falls short. Near a wall, take the close hopkick instead.",
  Raven:
    "Wait for the clone or back-turn follow-up. Check his exit with a mid. The final punch can give a shoulder, but check his Heat state first.",
  Reina:
    "Use the knee to challenge a known gap, then return to guard when she changes the timing. Let the stance armour finish before launching.",
  "Roger Jr.":
    "Watch the backflip height before committing to the crouch. His headbutt is a mid despite the low animation. Save shoulder for his hopkick.",
  Shaheen:
    "At the slide distance, watch for the rising mid. Punish the smaller low with ws1,3 if it reaches. Take the two mids when he stays low.",
  Steve:
    "Prefer a short mid into guard to repeated palms. Check the transition into Flicker before committing. Duck the high after the body jab only on a read.",
  Victor:
    "Guard both sword cuts before challenging with the fast knee. If the last swing forces crouch, take the rising launch. Shoulder the uncancelled panic swing.",
  Xiaoyu:
    "Use the low-reaching knee before committing to a high follow-up. Stand through the alternate kick when she covers a step and take shoulder.",
  Yoshimitsu:
    "Stop after the first poke to bait Flash. Confirm the recovery before committing. Against Dragonfly, watch the low before choosing a rising punish.",
  Zafina:
    "Check low stances with the knee or a confirmed shoulder. Keep your crouch short against the mid branch. If a jab passes over her, let the string finish.",
};
