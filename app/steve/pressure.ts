import {
  drill,
  toolsFor,
  type Guide,
  type Position,
} from "../tekken/advanced-data";
export const positions: Position[] = [
  {
    name: "Quick Hook confirm",
    state: "Hold back · −1 / +10 / launch",
    entries: ["b+1~B"],
    rule: "Make the decision on contact. Holding back moves you into Flicker. Without the transition the hook is −14 on guard. Save the extended duck for the crumple.",
    choices: [
      [
        "Counter hit",
        "EXD.1",
        "From Flicker, hold f+3 through the dip. Press 1 to pick them up. Use the shorter duck route if you are late.",
        "hook",
      ],
      [
        "Normal hit",
        "FLK.1",
        "At +10, take the fast jab to test a challenge. If they duck, change to the mid on the next exchange.",
      ],
      [
        "They duck your jab",
        "FLK.2",
        "The mid catches a crouch. Confirm the extra bounce before attempting the full combo.",
        "fly",
      ],
      [
        "They jab after blocking",
        "f+3",
        "Duck the high on a read, then cancel with down-back into guard if they stop. A mid still hits you.",
      ],
      [
        "They wait after blocking",
        "db,n",
        "Cancel Flicker and stand back up. At −1 the next attack is a read.",
      ],
    ],
  },
  {
    name: "Mid check",
    state: "df+1 · −2 on block / +5 on hit",
    entries: ["df+1"],
    rule: "Use the single mid to find the first retaliation. When it lands, i13 beats an ordinary jab. When blocked, a second attack can lose.",
    choices: [
      [
        "They jab after a hit",
        "b+1~B",
        "Catch the jab and hold back. Wait for the crumple before ducking.",
        "hook",
      ],
      [
        "They duck the hook",
        "df+1",
        "Repeat the mid on hit. After a block, move or guard before testing the duck again.",
      ],
      [
        "They press late",
        "df+1,2~1",
        "The sliding high punishes a late challenge. It can be ducked or interrupted, so reserve it for a timing read.",
        "psych",
      ],
      [
        "They chase after a block",
        "b+3",
        "Back sway against a short high or mid. Confirm the miss before using the unsafe launch.",
        "sway",
      ],
    ],
  },
  {
    name: "Crescent into duck",
    state: "df+2 → f+3 · check the hit",
    entries: ["df+2", "f+3"],
    rule: "Buffer the duck on Crescent Hook. It changes a raw −11 block into a stance transition. The cancel timing decides whether you can block the reply.",
    choices: [
      [
        "You saw a counter",
        "DCK.1+2,1+2,1+2,1+2",
        "Press both punches four times. Use the rising pair if you have practised the cancel.",
        "crescent",
      ],
      [
        "They guard",
        "db,n",
        "Tap down-back during Ducking, release and guard. Test the timing against an immediate jab and a mid.",
      ],
      [
        "They stand and wait",
        "DCK.f+2",
        "The high gives +5 on block. If they duck it, they can launch.",
        "power",
      ],
      [
        "They crouch on the dip",
        "DCK.1",
        "Use the mid. On normal hit chase with Beat Down.",
        "fox",
      ],
    ],
  },
  {
    name: "Peekaboo at +13",
    state: "2,1 on hit → hold forward",
    entries: ["2,1~F", "f+3+4"],
    rule: "A confirmed punish gives +13 guard advantage. They can still block. If the pair is guarded you only have +2 in Peekaboo. Holding back instead puts you in Flicker.",
    choices: [
      [
        "They step or jab",
        "PAB.2",
        "Homing high. On guard you are +5. Check for a counter before starting the duck pickup.",
        "spite",
      ],
      [
        "They duck",
        "PAB.df+2",
        "Mid elbow launches. It is −10 on block. Follow immediately with the double high.",
        "elbow",
      ],
      [
        "They hold standing guard",
        "PAB.d+1",
        "Take the smaller low. Use the +2 to test movement and look for a high you can duck.",
      ],
      [
        "They wait for a delay",
        "PAB.d+2",
        "Slow low for +7 on normal hit. A counter gives the rising pickup. A fast check interrupts the wind-up.",
        "plow",
      ],
    ],
  },
  {
    name: "Lion Heart",
    state: "+8 from Quick Draw · +11 from rising pair",
    entries: ["b+1,2", "WS.2,2", "ub+3"],
    rule: "At +8 the fast homing mid beats a normal jab. The guard break is a high and trades with an i10 jab at that timing. After a raw stance entry the same advantage does not apply.",
    choices: [
      [
        "They move or mash",
        "LNH.1",
        "Homing mid Heat Engager. Hold back for Flicker on guard. In Heat, hold forward on hit for the short finish.",
        "vigil",
      ],
      [
        "They crouch",
        "LNH.2",
        "Launch the low guard. The punch consumes Tornado on entry and is −13 if blocked.",
        "lion",
      ],
      [
        "They stand and block",
        "LNH.1+2",
        "Take the guaranteed i12 after the guard break. If they start ducking the high, switch to 2.",
        "break",
      ],
      [
        "They swing into the stance",
        "f+3",
        "Cancel to duck only on a high read. Use the cancel into guard if you expect a delayed reply.",
      ],
    ],
  },
  {
    name: "At the ropes",
    state: "Their back is close to the wall",
    entries: ["db+3,2", "f,f,F+2"],
    rule: "A running mid on guard leaves +6. A clean stomp into high gives Lion Heart at +8. A blocked first low can cost the round.",
    choices: [
      [
        "They challenge the run",
        "b+1~B",
        "The hook catches a normal jab. Expect a duck if you repeat it.",
        "hook",
      ],
      [
        "They stand and guard",
        "db+3,2",
        "Use point blank. Confirm the stance, then choose the mid or guard break. A blocked stomp gives a huge punish.",
      ],
      [
        "They duck on approach",
        "f+2,2",
        "Two mids into Lion Heart on hit. At −6 on guard, avoid running the same mix.",
      ],
      [
        "They swing after a pause",
        "SWY.1",
        "Enter sway with b+3 and clip the recovery. Take Sonic Fang after the stun.",
        "club",
      ],
    ],
  },
  {
    name: "Heat clock",
    state: "Heat active · choose where to spend",
    entries: ["H.b+1+2,1+2~B", "H.df+3+4"],
    rule: "Decide whether you want the wall, another Flicker turn or the throw sequence. A Heat Dash ends the resource.",
    choices: [
      [
        "They guard the full string",
        "H.b+1+2,1+2~B",
        "Hold back for Flicker at +3 on guard. Without the transition you finish at −4. Check their answer before looping.",
      ],
      [
        "They stand still",
        "H.EXD.1+3",
        "Enter extended duck with the Heat shortcut. The initial grab is unbreakable but high. The next part has a separate break.",
      ],
      [
        "They crouch on your dash",
        "f,f,F+2~F",
        "Confirm the running mid and hold forward to launch. Take the ordinary +6 if you want to keep Heat.",
        "eraser",
      ],
      [
        "You need a fast finish",
        "H.2+3",
        "A guarded Smash gives Lion Heart at +8. Cancel with back only if you intend to give up the stance.",
      ],
    ],
  },
];
export const wake: Guide["wake"] = {
  "Turn punch": [
    [
      "Quick tech",
      "f,f,F+2",
      "Dash and align the running mid with the stand. Use the guard advantage to bait a challenge.",
    ],
    [
      "Stay down",
      "f,F+2",
      "Use the shorter dash mid to hit the ground. Guard a late rise instead of swinging again.",
    ],
    [
      "Wake-up kick",
      "b",
      "Brake outside the kick and whiff punish with Sonic Fang.",
    ],
  ],
  "At wall": [
    [
      "They tech immediately",
      "df+1",
      "Face the tech before checking mid. On hit take the hook timing.",
    ],
    [
      "They stay down",
      "OTG.d+1+2",
      "Stay close for the grounded punch. If they roll away, follow before pressing.",
    ],
    [
      "They stand still",
      "db+3,2",
      "Stomp into Lion Heart on the stand read. They can launch the low.",
    ],
    [
      "They spring kick",
      "b",
      "Hold position. Confirm the recovery before launching with straight up and 2.",
      "upper",
    ],
  ],
  "Beat Down": [
    [
      "They delay the rise",
      "f,F+2",
      "Only repeat if the body is in line. On guard you are −13.",
    ],
    [
      "They roll into a jab",
      "b+1~B",
      "Realign, then catch the attempted jab. A crouch avoids it.",
      "hook",
    ],
    [
      "They guard the mid",
      "d+1",
      "Take the small low and respect their turn at −2.",
    ],
  ],
  Shotgun: [
    [
      "They tech back",
      "f,f,F+2",
      "Use a short run to meet the guard. Stop if they have shown keepout.",
    ],
    [
      "They duck on rise",
      "df+1",
      "Close the gap first. One mid leaves room to react.",
    ],
    ["They attack", "b", "Let the kick miss before Sonic Fang."],
  ],
};
export const throws: Guide["throws"] = [
  {
    move: "uf+1+2",
    break: "1+2",
    use: "Use the armlock once they respect the mid check. Mix with the quarter-circle throw.",
  },
  {
    move: "d,db,b+2+4",
    break: "2",
    use: "Quarter circle back into the right throw. Use it against an automatic two-hand break.",
  },
  {
    move: "H.EXD.1+3",
    break: "Unbreakable",
    use: "The Heat grab out of extended duck is high. The second part has its own break.",
  },
  {
    move: "TFA.1",
    break: "1",
    use: "First Two-Faced branch. On success take Sonic Fang during the +14 stun.",
  },
  {
    move: "TFA.2",
    break: "2",
    use: "Switch branch when they break the first option. Watch the resulting position.",
  },
  {
    move: "2+4",
    break: "1 or 2",
    use: "Generic throw to test movement without spending Heat.",
  },
];
export const tools = toolsFor(positions, {
  "b+1":
    "Hold back for Flicker at −1 on block. A raw block is −14. Confirm CH before entering extended duck.",
  "1,1,2": "i10 punish. Duck after the last punch for +8 on hit.",
  "2,1": "i12. Hold forward for Peekaboo at +13g or back for Flicker at +14g.",
  "1+2": "Sonic Fang reaches distant whiffs and punishes at −14.",
  "f+1+2,2": "Use at −15 in close. Take knockdown and watch the tech.",
  "u+2": "i17 standing launch. Use up alone.",
  "FC.df+2": "i16 crouching launch. Stay down until the input.",
  "WS.2,2": "i13 low punish into Lion Heart at +11.",
  "df+2":
    "Enter duck with f+3. Cancel to guard or confirm a counter into the flurry.",
});
export const drills = [
  drill(
    "Quick Hook, three outcomes",
    4,
    ["b+1~B", "FLK.1", "EXD.1", "df+1,2~1~B"],
    "Randomise guard and counter hits. Return to guard on block, take the jab on normal hit and hold f+3 for the deep pickup on a counter.",
    "Ten correct reactions per side. Count every false duck as a miss.",
  ),
  drill(
    "Cancel without standing up early",
    4,
    ["df+2", "f+3", "db,n", "WS.1,2"],
    "Record a jab and an i13 mid after Crescent Hook. Duck cancel to guard, then switch to the rising pair on a counter.",
    "Block both recordings and convert five counter hits.",
  ),
  drill(
    "Three punish windows",
    3,
    ["1+2", "f+1+2,2", "u+2"],
    "Use a −14 move, a −15 launcher and Kazuya’s completed Flash Punch. Change between Fang, Shotgun and the uppercut.",
    "Nine punish messages in ten blocks.",
  ),
  drill(
    "From crouch",
    3,
    ["WS.1,2", "WS.2,2", "FC.df+2"],
    "Block a small low, Dragunov d+2 and a sweep. Release down for the rising strings. Stay crouched for the sweep.",
    "No accidental standing Crescent Hook on the launch.",
  ),
  drill(
    "Spend after the high",
    4,
    ["LNH.2", "DCK.f+2", "2+3", "1+2~F", "f,f,F+2"],
    "On the extended Quick Hook route, flip, duck and hit forward 2. Burst after that ninth hit, then dash through Fang and run.",
    "Complete three on each side without an accidental second flip.",
  ),
  drill(
    "Two wall counts",
    4,
    ["f+2,1~B", "b+1~B", "f+3", "DCK.1+2,1+2,1+2,1+2"],
    "Start one dash closer each time. If the carry clips them again on the wall, replace the body pair with one hook.",
    "Finish four clean splats and four short entries.",
  ),
  drill(
    "Lion Heart guard test",
    3,
    ["b+1,2", "LNH.1", "LNH.2", "LNH.1+2", "2,2"],
    "Record jab, duck and standing guard after Quick Draw hits. Test the fast mid first. Use the i12 pair only on the guard break.",
    "Convert five breaks without attempting a launcher.",
  ),
  drill(
    "Whiff or delay",
    3,
    ["b+3", "SWY.1", "SWY.2", "1+2"],
    "Record a short jab string and a delayed mid extension. Sway, then wait for the miss. Compare the stun into Fang against the riskier launch.",
    "Five correct punishes without swinging into the delayed mid.",
  ),
];
export const recall = [
  {
    topic: "Pickup",
    question:
      "On counter-hit Quick Hook, which hit do you drop first if the extended duck was late?",
    answer:
      "Skip the Flicker jab. Move straight from the sliding hook to forward 2,2 and Lion Heart 2.",
  },
  {
    topic: "Duck cancel",
    question:
      "How do you get the rising 1 after entering Ducking from Flicker?",
    answer:
      "Tap down-back to cancel, release to neutral, then hit 1 during the rise. Holding forward gives the ducking punch.",
  },
  {
    topic: "Wall carry",
    question:
      "The weave pair lands after Tornado and the wall is just out of reach. Which stance change adds distance?",
    answer:
      "Cancel Lion Heart with forward 3 and use Ducking 1. If the pair already splats, stop and choose a wall finish.",
  },
  {
    topic: "Mid check",
    question: "When does the hook beat a jab after df+1?",
    answer:
      "On a hit you are +5. On guard you are −2 and the same hook loses to an immediate jab.",
  },
  {
    topic: "Heat throw",
    question:
      "What can they still break after the Heat grab from extended duck?",
    answer:
      "The first grab is unbreakable. Vary the 1 and 2 follow-ups once you have caught them.",
  },
  {
    topic: "Whiff punish",
    question:
      "Which direction launches at −17 and what happens if you roll forward?",
    answer:
      "Straight up with 2 gives Dreadnought. Up-forward with 2 is the slower hammer.",
  },
  {
    topic: "Quick Hook",
    question: "You held back and the hook was blocked. What is your position?",
    answer:
      "Flicker at −1. Watch the next attack. Without the cancel the hook is −14.",
  },
  {
    topic: "Crouch punish",
    question: "Dragunov d+2 was blocked. Launch or stance?",
    answer:
      "Use the rising 2,2 at −13 for Lion Heart. Finishing Blow needs −16.",
  },
  {
    topic: "Wall",
    question:
      "The last carry hit touched them after the splat. What do you shorten?",
    answer:
      "Use one hook into Flicker, duck and flurry. If they are already too low, take Sonic Fang.",
  },
  {
    topic: "Heat",
    question:
      "After the flip and the forward ducking punch, where does Burst go?",
    answer:
      "Immediately after the high. Hold forward on Sonic Fang and buffer the running punch.",
  },
  {
    topic: "Lion Heart",
    question:
      "They blocked the guard break. Which quick pair gets the most immediate damage?",
    answer:
      "2,2 fits the 12 frames. Use 2,1 into a stance if you want another decision.",
  },
  {
    topic: "Standing punish",
    question: "You blocked a −15 mid. Which punch gives the knockdown?",
    answer:
      "Shotgun in close. Sonic Fang for reach. Straight up and 2 requires −17.",
  },
];
export const focus: Record<string, string> = {
  Alisa:
    "Walk left before the low saw starts. At the wall block the whole buzz and take the rising pair into Lion Heart.",
  Anna: "Walk right early against the hammer entry. If the high extension passes overhead, stay crouched for Finishing Blow.",
  "Armor King":
    "Step right before the approach knee. A short miss gives Sonic Fang, a long one gives Dreadnought.",
  Asuka:
    "Step left before f+4. Bait a reversal with an empty duck cancel and hit the recovery.",
  Azucena:
    "Walk left before the running knee. If you miss the timing, guard and watch the follow-up before weaving.",
  Bob: "After the body shot watch the high. Stay down to launch a blocked sweep, then use the short route on a crooked axis.",
  Bryan:
    "If you block Hatchet, take the i13 rising pair. Only commit to Finishing Blow after ducking a high with time to spare.",
  Claudio:
    "Duck the running high before committing to the crouch launcher. Guard if the run stops short for a hopkick.",
  Clive:
    "Do not chase a retreating sword with a short jab. Duck the high follow-up in range and check the recovery with a rising punch.",
  "Devil Jin":
    "Step right against the laser string. After blocking the sweep stay down for the i16 launch.",
  Dragunov:
    "Walk left early against the run. After the two Tundra mids, stay down for the high or block a Sneak cancel. Use the i13 rising pair on Razer.",
  Eddy: "Step right before the kick string. Check the stance height before throwing a high hook into Relax.",
  Fahkumram:
    "A small left step can open up the long kick. Against the jab extensions confirm a high before taking the long crouch launch.",
  Feng: "Step left on a repeated elbow timing. If he pulls back into Kenpo, stop the jab pressure and watch for a miss.",
  Heihachi:
    "Step right on the charged follow-up. Take a jab interrupt only on the recorded gap. A delayed charge changes the timing.",
  Hwoarang:
    "After blocking the low, duck the high and take the fast rising punch. Test the longer launcher separately against the exact flamingo exit.",
  "Jack-8":
    "Step right before the uppercut. Use Sonic Fang if the miss is too far away for the vertical launcher.",
  Jin: "Guard the delayed kick after 2,1. A blocked d+2 gives Sonic Fang from crouch. The launch needs two more frames.",
  Jun: "Walk left before the long string starts. Use the jab on a known gap and cancel into guard if she stops.",
  Kazuya:
    "Walk left before the approach. Stand through the third Flash Punch hit for straight up and 2. A stopped jab pair gives you no launch.",
  King: "Distinguish the high clothesline from the three mids. Duck the high for Finishing Blow. Stand through the mids for Shotgun.",
  "Kuma / Panda":
    "Wait for all three bear punches. Check range before using the slow launcher. Do not swing a high into hunting stance.",
  Kunimitsu:
    "Take a right step on repeated dash timing. If she delays, block before pressing Quick Hook.",
  Lars: "Duck the high after the low on a read. A blocked sweep gives the crouch launch, a −15 standing finish gives Shotgun.",
  Law: "Test the right step against the rising kick. Jab the recorded gap in Junkyard and duck the repeated high finish.",
  Lee: "Duck the second kick after the mid. If he finishes Acid Rain on guard, take straight up and 2 in range.",
  Leo: "Step left on the knee entry. Practise low parrying the low branch so you can go straight into the short pickup.",
  Leroy:
    "Duck the predictable high. When he waits for a punch parry, cancel your duck and punish his recovery.",
  Lidia:
    "Step right against the running entry. Block the advancing mid and identify the stance before using a hook.",
  Lili: "Check the airborne gap with a jab. After blocking Matterhorn use straight up and 2 before she can recover.",
  "Miary Zo":
    "Duck the high from stance. On the kick delay try one jab, then guard if the delay changes.",
  Nina: "Watch the high after the low. Take the quick rising punish before she moves again. Test a right step against the kicks.",
  Paul: "At the wall a blocked Deathfist can give Dreadnought. In open space check the pushback before reaching with Sonic Fang.",
  Raven:
    "Walk left on the back-turn entry. Hold the hook if he stops and turns. Punish only the attack you saw miss.",
  Reina:
    "Step left before the advancing mid. If she realigns into Sentai, use the crouch jab only in the tested gap.",
  "Roger Jr.":
    "Duck the Animal Stance high and wait for the body to pass before launching. Keep a 1 break ready for the swing.",
  Shaheen:
    "Low parry the repeated low branch. Against a delayed uppercut, backdash into Sonic Fang on the miss.",
  Steve:
    "Watch whether he holds back into Flicker. A blocked cancelled hook is −1. Use the rising launch only after ducking the high.",
  Victor:
    "Jab the string gap then return to guard. If the run starts at distance, step right before reaching with Sonic Fang.",
  Xiaoyu:
    "Step right on the Heat string timing. Check Phoenix with a low-reaching attack before fishing for high counters.",
  Yoshimitsu:
    "Backdash to bait Flash after a short poke. Use Sonic Fang for the quick miss and Dreadnought only on a long recovery.",
  Zafina:
    "Duck the high after the mid. When she drops into Mantis, check the stance before committing to a high jab string.",
};
