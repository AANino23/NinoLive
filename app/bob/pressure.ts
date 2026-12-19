import {
  drill,
  toolsFor,
  type Guide,
  type Position,
} from "../tekken/advanced-data";

export const positions: Position[] = [
  {
    name: "First contact",
    state: "Jab +1 on block · mid poke +5 on hit",
    entries: ["1", "df+1", "db+3"],
    rule: "After a blocked jab, check whether they jab back, duck or step. Your i14 mid leaves a gap. Use the faster checks until they give you time for the low.",
    choices: [
      [
        "They jab back",
        "1,2",
        "Your second jab beats an immediate jab after +1. Stop at two for +7 on hit. The third punch needs a first-hit counter to be guaranteed.",
      ],
      [
        "They duck",
        "b+2,1~F",
        "Two mids convert into +12g in Spinner Ball. The extension is −13 on guard, so prefer a single mid if they stand.",
      ],
      [
        "They wait",
        "db+3",
        "At +2 on hit, jab checks a button. The i15 counter mid is too slow to trap a jab here. The low costs −12 on block.",
      ],
      [
        "They step and crouch",
        "f,F+4",
        "Homing mid. Keep it to one kick at −9 instead of offering −12 on the second.",
      ],
      [
        "They swing late",
        "df+2",
        "Use a small retreat to invite their button. On counter hit scoop with db+2. On a normal hit you have +3.",
        "darne",
      ],
    ],
  },
  {
    name: "Run-in",
    state: "Running 3 blocked · +6",
    entries: ["f,f,F+3", "f,F+2", "f,F+3~DF"],
    rule: "Run when they are committed to guarding. Close enough after the running kick, an i15 mid beats an i10 jab by one frame. Check the pushback before spending your advantage.",
    choices: [
      [
        "Immediate jab",
        "df+2",
        "At +6, catch the jab startup and convert. This timing loses its edge if you dash again first.",
        "darne",
      ],
      [
        "They walk the run",
        "f,F+4",
        "Cut the run short and track them with the homing mid. Stop on block.",
      ],
      [
        "They back away",
        "f,F+2",
        "Use the advancing mid as they retreat. Engage from neutral, or hold forward in Heat for the full launch.",
        "zip",
      ],
      [
        "They freeze",
        "f,n,d,DF+4,1+2",
        "Use the sweep as a read after conditioning them to guard mids. The blocked low staggers at −28.",
      ],
      [
        "They challenge Pancake",
        "US.1",
        "Only after the held diagonal. At +2 the punch is a high, so ducking or a high crush can beat it.",
        "washer",
      ],
    ],
  },
  {
    name: "United Step",
    state: "From neutral or a held diagonal",
    entries: ["f,n,d,df", "f,F+3~DF"],
    rule: "A manual crouch dash costs frames. After Jumbo Pancake, keep down-forward held to skip the motion. Confirm whether the kick hit before choosing the punch.",
    choices: [
      [
        "Pancake connected",
        "US.2",
        "Take the grounded mid immediately. This is a huge commitment against guard.",
        "pancake",
      ],
      [
        "Standing whiff",
        "f,n,d,df+1",
        "High instant Tornado. Aim at the recovering arm before they can duck. Do not use the normal flip route.",
        "washer",
      ],
      [
        "Hard duck read",
        "f,n,d,df+2",
        "The launcher is a mid but −23. Keep the lower-risk mid options in rotation.",
        "rocky",
      ],
      [
        "They duck the second hit",
        "f,n,d,df+3,4",
        "Use the mid kick finish in place of the duckable punch. It gives up a rising punish at −11c.",
      ],
      [
        "They stand after the knee",
        "f,n,d,df+3,2",
        "Second hit high. If they respect it you get +3 on block. Hold down to hide the next choice in crouch.",
      ],
      [
        "They hold guard",
        "f,n,d,df+1+2*",
        "Fully charge for +4 and chip. The extra startup gives them time to hit you. An uncharged release is −10.",
      ],
    ],
  },
  {
    name: "Spinner Ball",
    state: "Hit entry +12g · blocked spike +7",
    entries: ["b+2,1~F", "df+4,3~F", "u+3~F", "f+3+4"],
    rule: "Confirm the entry. You are +12g after the two mids hit, +7 after a blocked spike and level after a blocked Plain Ring transition. A raw roll cannot block. At +7, the fast punch beats a jab but can still be stepped left.",
    choices: [
      [
        "They press at +7",
        "BAL.1",
        "The i15 mid beats i10 here. Stop at one on a duck read or confirm into 2. At neutral their jab wins.",
      ],
      [
        "They try to step",
        "BAL.2",
        "The homing mid checks a lateral escape. At i23 it loses to immediate jabs even from +12g. Use it against movement.",
      ],
      [
        "They wait standing",
        "BAL.4",
        "Sliding low. On normal hit take the ground kick. On counter hit the sides switch. On block you are −24.",
        "steal",
      ],
      [
        "They low jab",
        "BAL.3",
        "Use the jumping mid on a delayed low. Low crush starts late. At +4 on guard you can check with b+2.",
      ],
      [
        "They duck the high",
        "H.BAL.1,4",
        "In Heat the second branch stays mid, gives +4 on block and can break the floor. Spend the timer once they start ducking.",
      ],
    ],
  },
  {
    name: "Crouch",
    state: "Low block or ducked high",
    entries: ["ws4", "ws1,2", "ws2,1", "FC.df+4"],
    rule: "Look at their feet first. Airborne slides need one rising kick. A grounded −14 recovery or a large high whiff gives the full launch.",
    choices: [
      [
        "Slide recovery",
        "ws4",
        "Float before they land. One kick, then db+2. Small grounded lows give a turn at +5 instead.",
        "float",
      ],
      [
        "Grounded −13",
        "ws1,2",
        "Take the elbow for Heat. In active Heat hold forward for the run-in. Use ws1,3 if the high elbow might pass overhead.",
        "slash",
      ],
      [
        "Grounded −14 or worse",
        "ws2,1",
        "Input the second punch immediately. Blocking the second mid costs you −20.",
        "rising",
      ],
      [
        "Delayed pressure",
        "ws1+2",
        "On a read, use the safe rising mid at −8. Convert the high launch on counter hit only.",
        "matzo",
      ],
      [
        "They respect the rise",
        "FC.df+4",
        "Use the high-crushing low. Stay modest at +3 on hit. Take the floor follow-up on counter hit.",
        "gourmand",
      ],
    ],
  },
  {
    name: "Heat choices",
    state: "Entry, chip or cash out",
    entries: ["H.df+3+4", "H.uf+1,2,2", "H.2+3"],
    rule: "Spend the dash on Zip Cutter for a full juggle. The kick and rising elbow engagers give shorter chases. Preserve the remaining timer for enhanced mids when they are already at the wall.",
    choices: [
      [
        "They stand still",
        "H.df+3+4",
        "On hit you roll at +7. Check with BAL.1. On counter hit Tornado is spent, so use the BAL.2 pickup. The low costs −13 on block.",
        "heatLow",
      ],
      [
        "Back to the wall",
        "H.uf+1,2,2",
        "All three hits connect from the first hit. If they guard the first two they can step left before the third. The last hit gives +5 on guard.",
      ],
      [
        "−12 standing punish",
        "H.f+2,1+2,1",
        "Commit to the floor-breaking extension on a clean punish. The third hit is −9 on block, the finish −12.",
      ],
      [
        "Side wall threatens",
        "H.2+3:3:4",
        "Mid Smash, +6 on block. On hit add 3 on frames 53–55 and 4 on frames 94–96. Practise the two timings separately.",
      ],
      [
        "Whiff in front",
        "f,F+2~F",
        "Hold forward to spend the dash only if the extra route can close the round or secure a wall.",
        "zip",
      ],
    ],
  },
  {
    name: "At the wall",
    state: "Track, splat or spike",
    entries: ["f+2,3", "b+3+4", "uf+1+2"],
    rule: "Use a standing punish to earn a fresh Tornado. When a juggle brings them here with Tornado spent, skip the flip and check their height before committing to the four-hit finish.",
    choices: [
      [
        "They swing at the gap",
        "df+2",
        "Delay just enough to meet the button. On the counter launch take the wall early.",
        "darne",
      ],
      [
        "They step",
        "f+4",
        "Fast homing high. On a normal knockdown take b+3, or the grounded flip when the wall holds them close.",
        "linguine",
      ],
      [
        "They crouch",
        "b+3+4",
        "Mid hip, −7 on block. Its low crush starts on frame ten. Use it after a hard low read or to splat a duck.",
      ],
      [
        "They keep guarding",
        "uf+1+2",
        "The 1+2 break swaps sides. If you cannot risk losing the wall, use the low instead.",
      ],
      [
        "They hit into your guard",
        "f+2,3",
        "Use this on a clear −12 standing punish. It starts high and is −15 if blocked.",
      ],
    ],
  },
  {
    name: "Stopping pressure",
    state: "Guard first · commit on a read",
    entries: ["db+1", "b+1+3", "f+1+2"],
    rule: "Look for the repeated timing. A punch parry, an armour read and a crouch jab each lose to a different response.",
    choices: [
      [
        "Repeated high",
        "ws2,1",
        "Duck the actual high and rise as it passes. A delayed mid beats a speculative duck.",
        "rising",
      ],
      [
        "Fast high string",
        "db+1",
        "Interrupt a genuine gap from close range. On hit you have +6. A low parry or airborne option can punish the read.",
      ],
      [
        "Predictable punch",
        "b+1+3",
        "Parry high or mid punches on frames 5–12. Add 3 on frames 26–29 of the second hit. Do not try this against knees.",
      ],
      [
        "Linear mid commitment",
        "f+1+2",
        "Power crush from frame seven. A raw block is −14. Absorbing an attack improves it to −9. Throws and lows still beat the armour.",
      ],
      [
        "Slow low",
        "uf+3",
        "Low crush starts on frame nine. On a clean jump take the full pickup. Do not spend a −13 risk against a jab.",
        "jump",
      ],
    ],
  },
];

export const wake: Guide["wake"] = {
  "Roll-in": [
    [
      "Quick rise and press",
      "BAL.1",
      "Use the fast mid if the roll reaches the wake-up. Check whether the first hit was guarded before pressing the high.",
    ],
    [
      "Roll to the side",
      "BAL.2",
      "Track the stand with the homing mid. Delay to catch the rise rather than swinging over a grounded body.",
    ],
    [
      "Stay down",
      "BAL.3+4",
      "The belly press hits grounded and breaks floors. A quick stand can block it and punish at −13c.",
    ],
    [
      "Stand and guard",
      "BAL.4",
      "Slide through a standing guard. Watch for the camera swap on counter hit.",
      "steal",
    ],
  ],
  Pinned: [
    [
      "They lie still",
      "d+3+4",
      "Hit the grounded body with the flip while the wall holds them close. Stop if they rise early enough to block.",
    ],
    [
      "Side tech",
      "f,F+4",
      "Realign and use the single tracking mid as they stand. Avoid the extension if they block.",
    ],
    [
      "Wake-up button",
      "db+1+2",
      "Step out of reach and guard. Launch only after you see the kick miss.",
      "snipe",
    ],
    [
      "Stand and crouch",
      "b+3+4",
      "Time the hip for the stand. You can get another splat if they duck. On guard stop at −7.",
    ],
    [
      "Stand and wait",
      "db+3",
      "The low keeps them pinned and gives +2. A quick jab is the low-risk follow-up.",
    ],
  ],
  "Open ground": [
    [
      "Back rise",
      "f,F+2",
      "Chase the retreat with a mid. Release forward to save Heat, or dash in Heat to launch.",
      "zip",
    ],
    [
      "Stay grounded",
      "b+3",
      "Use one ground kick within reach. The standing block punish is −15, so do not repeat blindly.",
    ],
    [
      "Low get-up",
      "ws2,1",
      "Block the low first. Only use the full rising launch against a confirmed long recovery. Take ws4 against a faster one.",
      "rising",
    ],
    [
      "Side roll into guard",
      "f+4",
      "Let them stand before using the homing high. Substitute the dash mid if they duck.",
      "linguine",
    ],
  ],
  "After a throw": [
    [
      "They stay face down",
      "d+1",
      "Check the floor only at close range. The chop hits grounded and costs −8 on standing block.",
    ],
    [
      "They stand and step",
      "f,F+4",
      "Turn with the rise and use the tracking mid. Stop after one kick.",
    ],
    [
      "They press after rising",
      "df+2",
      "Time the mid to catch a button. This is a read. Confirm the counter launch before the scoop.",
      "darne",
    ],
    [
      "They wait for a mid",
      "FC.df+4",
      "After a crouch throw attempt, use the low from crouch if they stay standing. The counter knockdown gives a chase.",
      "gourmand",
    ],
  ],
};
export const throws: Guide["throws"] = [
  {
    move: "uf+1+2",
    break: "1+2",
    use: "45 on wall contact. A break swaps sides, so check whose back is closer to the wall.",
  },
  {
    move: "FC.db+1+2:3",
    break: "1+2",
    use: "From crouch, tap 3 just before the kick on frames 132–135 for the enhanced finish. The punch-parry version has a different timing.",
  },
  {
    move: "1+3",
    break: "1 or 2",
    use: "Generic throw. Leaves them face down with feet towards you. Check the get-up before taking a second approach.",
  },
  {
    move: "2+4",
    break: "1 or 2",
    use: "Break a floor or swap sides on a successful throw. Use when your own back is near the wall.",
  },
];
export const tools = toolsFor(positions, {
  "db+1+2":
    "i17 mid launcher for large whiffs. Buffer both punches. Protect against the −13 risk.",
  "b+4,3":
    "Tap 3 again on frames 30–33 of the follow-up. Hold forward for Spinner Ball when the next input is BAL.",
  "1,1,2": "Standing −10 punish. All three hits are high. Stop at +3 on hit.",
  "d+1+2,2,1":
    "Practical −14 and −15 punish. Add a ground hit on the knockdown.",
  "df+4,4": "i13 Heat entry against standing recovery. Both hits must reach.",
  "u+3":
    "Hold forward to roll at +7 on guard. On counter hit take the rolling pair.",
  "b+2,1":
    "The mid punish for crouching recovery. Hold forward on a clean hit to roll.",
  "BAL.1,2":
    "Engager. If they duck the high, spend Heat on the mid branch or stop at one.",
  "H.2+3":
    "Two timed kicks add damage to the Smash. The mid gives +6 on block.",
  "df+1":
    "i14, +5 on hit and −2 on guard. The second mid of df+1,2 gives up a jab punish.",
});

export const drills = [
  drill(
    "One pickup, three starts",
    4,
    ["db+1+2", "ws2,1", "df+2", "db+2", "d+2,3", "b+4,3"],
    "Alternate a standing −17 whiff, a blocked −14 low and a jab into CH df+2. Use the same scoop. Switch off counter hit every other repetition.",
    "Convert eight of ten launches and never scoop after a normal df+2.",
  ),
  drill(
    "Zesty timing",
    3,
    ["b+4,3:3", "b+4,3:3~F", "BAL.2"],
    "Watch the move history. Tap the extra 3 on frames 30–33, then alternate a neutral recovery with the held-forward roll.",
    "Five powered flips on each side and no accidental rolls.",
  ),
  drill(
    "Two Burst windows",
    5,
    ["ws2,1", "b+4,3", "2+3", "3+4,4,2", "f,n,d,df+1", "uf+3+4,4"],
    "Alternate the rising Burst → Parade route and United Step 1 → Burst → Dash. Call eight or five aloud before the Burst.",
    "Finish three of each on both sides with no early Burst.",
  ),
  drill(
    "Wall marker",
    4,
    ["1,4", "d+2,4", "f,F+3~DF", "uf+1,2", "3+4,4,2"],
    "On a square stage, move the launch back one step each rep. Choose the jab kick, the short mid pair or Pancake into the punch pair. Stop the carry as soon as you see the splat.",
    "Five clean wall finishes without running under the opponent.",
  ),
  drill(
    "Slide or sweep",
    3,
    ["ws4", "db+2", "ws2,1"],
    "Set Law’s slide and a grounded stagger low to random playback. Identify the airborne recovery before pressing the first button.",
    "Float five slides and launch five staggers. No rising launch into empty space.",
  ),
  drill(
    "Prove the roll",
    4,
    ["b+2,1~F", "u+3~F", "df+4,3~F", "BAL.1", "BAL.2"],
    "Record jab, step left and guard after each transition. Compare hit entry with a blocked spike and a blocked high pair. Watch which responses beat the homing mid.",
    "Identify the +7 jab trap and the neutral interruption twice on each side.",
  ),
  drill(
    "Punish by posture",
    4,
    ["d+1+2,2,1", "b+2,1", "f,n,d,df+1", "db+1+2"],
    "Alternate a standing −14, a crouching recovery and a long −17. Default to two mids if they finish low. Add a standing −16 only once the motion is clean.",
    "Ten attempts with no high over a crouching opponent.",
  ),
  drill(
    "Wake-up recording",
    3,
    ["u+3~F", "BAL.1", "BAL.3+4", "f,F+4", "b+3"],
    "Record stay down, quick stand and side tech. End with the spike and roll for one set, then use the standard wall finish. Call the response before going in.",
    "Catch each wake-up twice and block when the recording changes timing.",
  ),
];
export const recall: NonNullable<Guide["recall"]> = [
  {
    topic: "Standing",
    question: "What is the practical answer at −15 standing?",
    answer:
      "d+1+2,2,1 into a ground hit. If they finish crouching, take b+2,1.",
  },
  {
    topic: "Standing",
    question: "Why does United Step 1 appear at −16 when its punch says i13?",
    answer:
      "The crouch dash takes input frames. A clean motion gives the high launch. At −17 buffer db+1+2 instead.",
  },
  {
    topic: "Rising",
    question: "Which punish changes at −14 after a grounded low?",
    answer: "ws1,2 at −13 becomes ws2,1 at −14. Input both hits without delay.",
  },
  {
    topic: "Airborne",
    question: "Law slides into guard. Why leave out ws2,1?",
    answer:
      "He is airborne on recovery. Use ws4 to float, then db+2 into the knee.",
  },
  {
    topic: "Heat",
    question: "When do you Burst in the rising Parade route?",
    answer:
      "After eight contacts. Count two from ws2,1, one from df+2, two from d+2,3 and three from b+4,3. Dash, Burst, then Parade.",
  },
  {
    topic: "Heat",
    question: "Where does Burst go after United Step 1?",
    answer:
      "Roll into BAL.2 and take all three Rolling Kebab contacts. Dash and Burst after hit five, before Zesty.",
  },
  {
    topic: "Execution",
    question: "What does the second 3 in Zesty change?",
    answer:
      "Tap on frames 30–33 for the powered finish. The string still has three hits.",
  },
  {
    topic: "Spinner Ball",
    question: "Which roll entry can trap a jab on guard?",
    answer:
      "u+3~F gives +7. BAL.1 beats the jab but can be stepped. A blocked df+4,3~F leaves Bob level.",
  },
  {
    topic: "Counter hit",
    question: "When can you scoop after df+2?",
    answer:
      "On a counter launch. On normal hit Bob has +3. Check with a jab or move.",
  },
  {
    topic: "Wall",
    question: "How do the wall hits change if the flip is spent?",
    answer:
      "Take 3+4,4,2 on a level carry splat. On a fresh splat use 3,2 for Tornado into 3,1,1.",
  },
  {
    topic: "Heat Smash",
    question: "Which two inputs power up the throw?",
    answer: "Tap 3 on frames 53–55, then 4 on frames 94–96.",
  },
  {
    topic: "Back exposure",
    question: "When does the rolling pair become guaranteed after b+2,1~F?",
    answer: "When you hit their back. From the front +12g allows guard.",
  },
];

export const focus: Guide["focus"] = {
  Alisa:
    "Buffer db+1+2 against her completed b+3+4. Walk left against the saw low and wait for a real whiff before launching.",
  Anna: "Walk right against the paired hammer swings. At −14 use Apicius if she stands, or b+2,1 if she recovers low.",
  "Armor King":
    "Step right into guard against the advancing kick. Duck the high in df+2,1 and take ws2,1 once it passes.",
  Asuka:
    "Do not chase a keepout kick blindly. When it stops short on guard, check db+1+2 range. On the high after df+1 use the rising launch.",
  Azucena:
    "Walk left early against the run. When the sliding low is blocked at −14 and she recovers grounded, take ws2,1.",
  Bob: "Step right after b+4 against Zesty. Duck the quicker high branch on a read. In Heat, step left after two hits of Bob’s triple mid.",
  Bryan:
    "Guard the hatchet low for ws1,2. Use the reaching f+2,3 after df+2,3. Duck the high after the homing mid only on a string read.",
  Claudio:
    "Duck the running high on approach and launch with ws2,1. Stay standing if the running mid is coming. A blocked hopkick gives df+4,4.",
  Clive:
    "Check the panic armour after a stopped poke. At −14 use Apicius if close. Duck the high sword finish after f+2.",
  "Devil Jin":
    "Step right against the tracked string timing, then return to guard. The blocked sweep gives the full rising pair.",
  Dragunov:
    "Walk left early against running 2. Block d+2 for ws1,3 against his low recovery, or ws1,2 if both hits reach. If he finishes b+4,2,1 duck the high for ws2,1.",
  Eddy: "Use b+2,1 against a low Relax recovery. Your faster high strings can miss. Step right early against the kick pair.",
  Fahkumram:
    "Step left into guard against the big knee. Duck a committed high finish on 3,1 and launch only after the kick passes.",
  Feng: "Step left against the elbow timing. After the low jab string, distinguish the high kick whiff from the blocked low and rise with 2,1 on a clear opening.",
  Heihachi:
    "Step right before the charged extension. If he realigns, guard it. Keep the rising pair ready for the low instead of guessing after the first punch.",
  Hwoarang:
    "Stay down through the high after d+3. Check quickly with ws4 before Flamingo can act. Walk right against right Flamingo and reverse for left.",
  "Jack-8":
    "Do not punish df+2 until you know he stops. If he commits to the extension, guard both and take the big mid in range.",
  Jin: "Launch a blocked d+2 at −14 with ws2,1. Use the i10 string against the completed 2,1,4 and avoid pressing into a delay.",
  Jun: "Wait for the branch after the back kick. If the single kick recovers in reach, take db+1+2. Block the low extension before using ws4.",
  Kazuya:
    "Buffer db+1+2 on the last hit of 1,1,2. Walk left before the advancing mid and guard again when he delays to realign.",
  King: "Break Giant Swing with 1. Duck the high after f+2 on a read. If he uses the mid variation, block and check his recovery before taking two mids.",
  "Kuma / Panda":
    "Guard all three paws. At −16 use United Step 1 if the high reaches. At −17 or worse use db+1+2 against the bear’s low recovery.",
  Kunimitsu:
    "Step right and guard against the dash-in. When the second hit of 3,4 misses above you, rise with 2,1.",
  Lars: "Stay crouched through the high after db+1. If he stops at the low use ws4 immediately. Do not wait then try to punish the stop.",
  Law: "Float the slide with ws4 into db+2. Step right against an immediate DSS response. Do not repeat the step against a delayed realignment.",
  Lee: "Duck the second hit of df+4,4. Float the slide with ws4. Keep the standing punish separate from the airborne pickup.",
  Leo: "Step left before the knee follow-up. Low parry the last kick after ws1,4 on a read and use the spent-Tornado route.",
  Leroy:
    "Duck the high finisher if he repeats the jab string. Walk left against a committed Hermit kick and delay your own mid to bait the parry.",
  Lidia:
    "Step right early against the running punch. Guard the dash entry first. Make the stance attack miss before committing to Abats Snipe.",
  Lili: "Use the dash homing mid against her long walk. Check the flip transition with a jab when she commits. Keep standing against Matterhorn.",
  "Miary Zo":
    "Duck the high finish from stance and take ws2,1. If she changes to the delayed option, check with a jab only at the recorded gap.",
  Nina: "Hold crouch through d+4,1. Use ws4 against a tight cancel, then graduate to ws2,1 on a committed whiff. Bait her evasive jump before pressing.",
  Paul: "Test Deathfist at two ranges. Buffer db+1+2 when the fist finishes close. Guard and take space at the tip. A staggered Demoman low gives ws2,1.",
  Raven:
    "Walk left to clear the back-turn timing after db+2. Keep the mid pair for low recovery. Do not chase a retreat into another clone.",
  Reina:
    "Step left before the advancing punch. Guard if she cancels into a spin. A crouch jab can stop a predictable high extension but loses to a low parry.",
  "Roger Jr.":
    "Duck the high from Astronaut, stand against the tail mid and practise the two throw breaks. Do not crouch by default after a tail swing.",
  Shaheen:
    "Use the one-kick float against the slide. The plain d+3 gives ws2,1 on block, but the Stealth Step transition only gives a crouch jab.",
  Steve:
    "Check a predictable high transition with db+1. Duck the high after df+1 for ws2,1. Stop attacking on autopilot into his counter-hit jab.",
  Victor:
    "After the second sword cut, use b+2 against the cancel. If all three reach guard, use the rising launch. Step right against the running approach.",
  Xiaoyu:
    "Use ws4 for the Phoenix slide. Use a lower mid when she stays in stance. Step right before the Heat string’s last hit on a committed timing.",
  Yoshimitsu:
    "Stop after a poke and backdash to bait Flash. Confirm the miss before launching. Rolling at advantage can still lose to Flash.",
  Zafina:
    "Walk left against the low Mantis line. Prefer b+2,1 when she stays low. Duck the high finish only once you recognise the Scarecrow branch.",
};
