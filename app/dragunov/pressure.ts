import {
  drill,
  toolsFor,
  type Guide,
  type Position,
} from "../tekken/advanced-data";

export const positions: Position[] = [
  {
    name: "Russian Assault",
    state: "Running 2 · +4 on block",
    entries: ["f,f,F+2"],
    rule: "Watch their feet as the punch lands. On counter hit go straight to the knee pickup. On guard a 13-frame mid beats a jab by one frame, provided you are close enough.",
    choices: [
      [
        "They jab on block",
        "df+1",
        "Stop at one mid. At +7 on hit you can check again. If they guard, you are −2.",
      ],
      [
        "They step immediately",
        "b+3",
        "The homing high catches movement. At +4 it trades with an immediate jab. First check that they actually step.",
      ],
      [
        "They step then duck",
        "df+3+4",
        "Reaper covers both responses. The slower mid leaves room for a challenge.",
      ],
      [
        "They stand still",
        "d+2",
        "Take the low. On normal hit stay down long enough to see the reply.",
      ],
      [
        "You saw the launch",
        "SNK.3+4",
        "Quarter circle into both kicks for the carry pickup. Use the short conversion if the angle is bad.",
        "assault",
      ],
    ],
  },
  {
    name: "Razer",
    state: "Low · −1 on hit / +13g on CH",
    entries: ["d+2"],
    rule: "You finish crouched. On normal hit a rising kick loses to a jab. On counter hit they can still block. Treat the guard stun as a chance to run offence.",
    choices: [
      [
        "They check with a mid",
        "b",
        "Stand guard. If the check was unsafe, take the punish without an extra crouch dash.",
      ],
      [
        "They jab high",
        "ws2",
        "Wait below the jab and launch the whiff. If you release down early you stand into it.",
        "ballistic",
      ],
      [
        "They wait then press",
        "ws4",
        "Use the quick mid against a delayed button. On block stop at −5.",
      ],
      [
        "Counter hit into guard",
        "FC.df+1,4",
        "Stay down for the low into knee against standing guard. Time 4 on frames 16–19 for the powered version.",
      ],
      [
        "Counter hit into duck",
        "ws1",
        "Check mid. Holding df takes you into Sneak at +2 on hit, −5 on guard.",
      ],
    ],
  },
  {
    name: "Sneak entry",
    state: "Compare the entry frames",
    entries: ["2,1~DF", "f+3~DF", "b+4,2~DF"],
    rule: "Hold down-forward through the last hit. On hit the three entries give +10, +11 and +5 respectively. On block they give −1, 0 and −6. Decide whether to stay in Sneak before pressing a button.",
    choices: [
      [
        "Jab pair punished",
        "SNK.4",
        "At +10 the i19 mid beats a jab. If they guard, stay on them at +7. Hold forward on a Heat hit to convert.",
        "switch",
      ],
      [
        "They swing high late",
        "SNK.1",
        "Fast high launcher when their recovery is tall. If they are crouching this sails over them.",
        "cocked",
      ],
      [
        "They crouch early",
        "SNK.2",
        "Mid launcher with an immediate flip. Only commit on a read or confirmed whiff. Guard costs you −14.",
        "elbow",
      ],
      [
        "They freeze standing",
        "SNK.3",
        "Slide under a high guard. A blocked slide gives up a launch. On a close front counter hit the throw takes over.",
      ],
      [
        "Entry blocked",
        "u,n",
        "Tap up, release, then guard. Practise against a jab after the two mids. Do not rely on the cancel to beat a string.",
      ],
    ],
  },
  {
    name: "Blizzard Hammer",
    state: "At the wall · +6 on block",
    entries: ["b+1+2"],
    rule: "Use the wind-up when they respect the fast mid. A clean hit forces crouch at +13. Buffer the crouch throw as the hammer lands.",
    choices: [
      [
        "Hammer hit",
        "d+1+3",
        "Catch them crouching with Cold Fate. At tip range take the quick mid if the grab will fall short.",
        "hammer",
      ],
      [
        "They press on guard",
        "df+1",
        "Check them with the single mid. Only finish with 4 if you have a read on the retaliation.",
      ],
      [
        "They try to walk out",
        "b+3",
        "Homing and quick enough at +6 to catch a jab. Change to Reaper if they are ducking.",
      ],
      [
        "They crouch on the wall",
        "d+1",
        "Force crouch even on guard. At +1, watch their rising response. On the counter knockdown take the ground sweep.",
        "bunker",
      ],
      [
        "They guard upright",
        "f+2+3",
        "Use the right-arm throw at close range. Keep the side switch for when your own back is to the wall.",
      ],
    ],
  },
  {
    name: "Stop or finish",
    state: "Find the duck before extending",
    entries: ["df+1", "b+4,2", "4,1"],
    rule: "Separate a confirmed punish from a string in neutral. They can duck the high after df+1 or the third hit of Tundra Strike.",
    choices: [
      [
        "They jab after the mid",
        "df+1,4",
        "If the high itself counter hits, start the pickup. If the first mid counter hits, take the guaranteed high and check the result.",
        "ripper",
      ],
      [
        "They duck after two mids",
        "b+4,2~DF",
        "Hold df and watch their response. The transition is −6 on block. Cancel and guard before trying a slow mid.",
      ],
      [
        "They press after two mids",
        "b+4,2,1",
        "The high gives +1 on guard. On a last-hit counter take the fast mid-high punish.",
        "ear",
      ],
      [
        "They wait after the kick",
        "4,4",
        "The late mid gives +5 on guard and launches on hit. They can interrupt the gap. Use the quick pair for punishment.",
        "avalanche",
      ],
      [
        "They challenge a jab",
        "1,2,1",
        "Finish the two mids on a counter confirm. The last hit is −14 on guard. In Heat hold forward on hit for the short follow-up.",
        "salvo",
      ],
    ],
  },
  {
    name: "Spend Heat",
    state: "Launch, tackle or guard pressure",
    entries: ["SNK.4", "f+3,1+2", "H.2+3"],
    rule: "If they are standing, the two full Dash launchers give you room to carry. The rising tackle and the fast punish strings leave much less time.",
    choices: [
      [
        "Long whiff",
        "f+3,1+2~F",
        "Hold forward through the second mid to run into the full combo.",
        "blizzard",
      ],
      [
        "Low blocked at −12",
        "ws1+2~F",
        "Take the rising tackle. Use the short knockdown route if you spend the Dash.",
        "frost",
      ],
      [
        "They wait on running 2",
        "H.f,f,F+2,1+2",
        "Commit to the Heat tackle extension against passive defence. Expect a separate break attempt on the ground.",
      ],
      [
        "They stand after the low",
        "H.FC.df+1,1+2",
        "Change out the knee for the Heat tackle. Vary the ground choice if they have already broken it.",
      ],
      [
        "They guard the Smash",
        "df+1",
        "The plain Smash leaves +6. Use the quick mid if they challenge. Save the tackle extension for a read.",
      ],
    ],
  },
];
export const wake: Guide["wake"] = {
  "Eye Blast": [
    [
      "They rise in place",
      "df+1",
      "After the mid follow-up, check a fast rise without committing to the high.",
    ],
    [
      "They back away",
      "f,f,F+2",
      "Cover the back roll once they start standing. Brake into guard if they wake up swinging.",
    ],
    [
      "They stay down",
      "OTG.db+3",
      "Wait for the body to settle and check the distance before sweeping.",
    ],
  ],
  "At wall": [
    [
      "They tech sideways",
      "df+3+4",
      "Realign first. Reaper checks a moving stand and a duck. The startup gives a quick wake-up kick room.",
    ],
    [
      "They spring kick",
      "b",
      "Stop short, guard, then check the recovery. Launch only a clear whiff.",
    ],
    [
      "They stand and guard",
      "b+1+2",
      "Time Hammer to their stand. The crouch throw is for the hit. Use +6 on guard.",
      "hammer",
    ],
    [
      "They lie still",
      "OTG.db+3",
      "Sweep once. If they start teching, change to a mid.",
    ],
  ],
  "Roll setup": [
    [
      "They stay down",
      "PGR.2",
      "Roll with both kicks after the elbow. Use the special mid against a grounded target. You are −9 on guard.",
    ],
    [
      "They walk on rise",
      "PGR.3",
      "The low tracks. Commit only on a movement read. A block is −26.",
    ],
    [
      "They freeze",
      "PGR.1+2",
      "Roll into both punches. Outside Heat they can break the entry. In Heat watch for the second break.",
    ],
    [
      "They kick early",
      "b",
      "Skip the roll and make the kick miss. Wait for the leg to pass before advancing.",
    ],
  ],
  "Grounded sweep": [
    [
      "They rise and jab",
      "b",
      "Guard after Six Feet Under. Check whether the jab even reaches.",
    ],
    [
      "They stand still",
      "d+1",
      "Realign for a crouch-forcing mid. Use the sweep again only on a confirmed counter knockdown.",
      "bunker",
    ],
    [
      "They roll away",
      "f,f,F+2",
      "Run just far enough to meet their stand. Delay the punch when they roll sideways.",
    ],
  ],
  "After throw": [
    [
      "They tech immediately",
      "df+1",
      "Check the new side before moving forward. Use a mid when they duck a second grab.",
    ],
    [
      "They hold back",
      "f,f,F+2",
      "Chase the retreat and look for the counter pickup.",
      "assault",
    ],
    [
      "They delay their rise",
      "OTG.db+3",
      "Walk back into range before committing to the grounded low.",
    ],
  ],
};
export const throws: Guide["throws"] = [
  {
    move: "f+1+4",
    break: "1",
    use: "Left-arm command throw. Use the side change to put their back towards the wall.",
  },
  {
    move: "f+2+3",
    break: "2",
    use: "Right-arm command throw. Mix with the left at close range.",
  },
  {
    move: "uf+1+2",
    break: "1+2",
    use: "Two-hand break. Show it after they start picking one arm.",
  },
  {
    move: "2+4",
    break: "1 or 2",
    use: "Switches sides even when broken. Use with your back against the wall.",
  },
  {
    move: "PGR.1+2",
    break: "1+2",
    use: "The roll tackle costs Heat for an unbreakable entry in Heat. They can still break the follow-up.",
  },
  {
    move: "b+4,2,1+2",
    break: "1+2",
    use: "Tackle in place of the high. The entry becomes unbreakable in Heat.",
  },
  {
    move: "Tackle.1",
    break: "1",
    use: "Frost Bite. Left punch once you have the mount.",
  },
  {
    move: "Tackle.2",
    break: "2",
    use: "Achilles’ Hold. Change to the right punch against a left break.",
  },
  {
    move: "Tackle.1+2",
    break: "1+2",
    use: "Iron Curtain. Both punches beat a one-button break.",
  },
];
export const tools = toolsFor(positions, {
  "df+2":
    "i15 mid whiff launcher. Check the recovery before pressing. Guard costs −12.",
  "df+4":
    "i12 mid. Use against a crouching recovery where the high pair misses.",
  "4,1": "i12 high pair for standing punishment. +8 on hit.",
  "b+4,3":
    "i14 mid-high string. Confirm the window before committing to the high.",
  "ws1,3": "i12 rising mids for the wall splat. Skip the extension in neutral.",
  "f,f,F+2":
    "Running pressure. For blue spark, finish the last forward, neutral and forward with 2 within eight frames.",
  "3+4":
    "Pigeon Roll. Pick the punch, heel hook or tackle according to their rise.",
  "SNK.3+4":
    "Armour from Sneak. A block without absorption is −13. Throws and lows beat it.",
});

export const drills = [
  drill(
    "One frame to spare",
    4,
    ["f,f,F+2", "df+1", "b+3", "df+3+4"],
    "Record guard into jab, step and step-duck. Test the mid against jab, the homing high against step and Reaper against the duck.",
    "Beat five jabs without trading. Identify the step before switching.",
  ),
  drill(
    "Razer hit check",
    3,
    ["d+2", "b", "ws4", "FC.df+1,4"],
    "Randomise normal and counter hits. Guard the fast mid after normal hit. On counter hit pick the crouching low against standing guard.",
    "Ten decisions. No automatic rising kick after normal hit.",
  ),
  drill(
    "Three entries",
    4,
    ["2,1~DF", "f+3~DF", "b+4,2~DF", "SNK.4", "u,n"],
    "Record jab after each entry on hit and guard. Check which plus frames allow Ignition Switch to win. Cancel and defend if they block.",
    "Win off both +10 and +11. Show why +5 is different.",
  ),
  drill(
    "Cancel or elbow",
    4,
    ["4,4", "FC.df+1:4", "u,n", "3,1~DF", "SNK.2"],
    "Launch with df+2. Alternate the direct elbow from the knee and the up tap into kick-jab. Hold df again on the jab.",
    "Five of each from both sides. One flip per route.",
  ),
  drill(
    "Two Burst timings",
    4,
    ["PGR.2", "2+3", "f+3,1+2~F", "SNK.1+2"],
    "On a df+2 launch spend after the roll punch. Next rep cancel Sneak twice and Burst before the flip. Watch the distance gained.",
    "Call the wall on each route before the Burst. Land both enders.",
  ),
  drill(
    "Check the angle",
    4,
    ["d+3,2,1+2", "b+2", "ws1+2", "f,f,F+4"],
    "Alternate square and side splats. Switch to Fahkumram for the last two. Add the running knee only with Tornado available.",
    "Finish all six splats without a missed last punch.",
  ),
  drill(
    "Two breaks",
    3,
    ["PGR.1+2", "Tackle.1", "Tackle.2", "Tackle.1+2"],
    "Set the opponent to try the entry break. Repeat in Heat and practise each mounted attack against a matching and a different break.",
    "Name which break succeeded and how much Heat remains.",
  ),
  drill(
    "Mirror string test",
    4,
    ["1,2,1", "b+4,3", "ws2", "df+2"],
    "Record Salvo, Tundra Slash and a single mid into guard. Stand through Salvo and punish with the mid-high pair. Duck the high in Slash and launch the whiff.",
    "Eight random recordings. No duck on Salvo and no launch on a stop.",
  ),
];
export const recall = [
  {
    topic: "Hit versus block",
    question:
      "Razer lands normally. Can you beat an immediate jab with a rising kick?",
    answer:
      "You are crouching at −1. Guard or stay under a predictable high. Save the kick for a delay.",
  },
  {
    topic: "Punishment",
    question:
      "A low leaves them at −13. Which i12 punish gives a splat without using the Heat Engager?",
    answer:
      "Rise into 1,3 near the wall. Use both punches if you want Frost Tackle.",
  },
  {
    topic: "Adaptation",
    question:
      "They duck the high after df+1. What happens if you stop on the mid?",
    answer:
      "You are −2 on guard and +7 on hit. Check a duck with a second mid on hit. After block, watch for retaliation.",
  },
  {
    topic: "Movement",
    question:
      "They step and crouch after blocking running 2. Why can the homing high fail?",
    answer:
      "It tracks the step but misses the crouch. Realign into a mid or use Reaper if you can afford the startup.",
  },
  {
    topic: "Pressure",
    question: "Which mid beats a jab by one frame after a blocked running 2?",
    answer: "At +4, df+1 at i13 wins. The i14 homing high trades.",
  },
  {
    topic: "Mirror defence",
    question: "Do you duck the end of Salvo?",
    answer:
      "Guard both mids. The last is −14. Use b+4,3. Duck the high if they use that punish string in neutral.",
  },
  {
    topic: "Matchup study",
    question:
      "What two recordings tell you whether ducking a string is worth it?",
    answer:
      "Record the high finish and the mid alternative or early stop. Confirm the high passes before rising to punish.",
  },
  {
    topic: "Round management",
    question:
      "They need to chase with five seconds left. How do you bait a desperate approach?",
    answer:
      "Backdash just outside their entry and guard. Use df+2 on a clear whiff or the i12 pair on a small standing opening.",
  },
  {
    topic: "Sneak",
    question:
      "Which transition lets Ignition Switch beat a jab on hit, the jab pair or the two Tundra mids?",
    answer:
      "The jab pair gives +10 into Sneak. The two mids give +5, which is too little for an i19 attack.",
  },
  {
    topic: "Carry",
    question: "Where is the up tap in the long elbow route?",
    answer:
      "After the Hail Slicer knee. Tap up, release, then press 3,1 and hold df for the elbow.",
  },
  {
    topic: "Heat",
    question: "Where do you Burst for the long Dash finish after df+2?",
    answer:
      "After the roll punch connects. Hold forward on Crushing Blizzard and finish with both punches from a fresh Sneak.",
  },
  {
    topic: "Wall",
    question: "Which finish avoids the dropped last hit on a side splat?",
    answer:
      "Back 2 into rising 1+2. Use that finish against Fahkumram as well.",
  },
];
export const focus: Record<string, string> = {
  Alisa:
    "Space the saw entry. If pinned, block every low hit and punish with Frost Tackle in range.",
  Anna: "Make the hammer miss to your right, then launch with df+2. Save rising 2 for a ducked high.",
  "Armor King":
    "Step right on the knee timing and launch the whiff. Duck the second punch after the mid only on the high read.",
  Asuka:
    "Use a short left step into guard. Throw a reversal read or punish the whiff with df+2.",
  Azucena:
    "Walk left early against the run. Check a full miss with df+2 and a short opening with 4,1.",
  Bob: "Separate the ducked second punch from the blocked sweep. Both can lead to rising 2 if you wait for the whiff or stagger.",
  Bryan:
    "Use Frost Tackle on a blocked Hatchet. Duck the high after df+2 on a read, then use rising 2.",
  Claudio:
    "Stay under the running punch and rise with 2 as he passes. Check a stopped run with a mid.",
  Clive:
    "Wait for the sword to pass before rising 2. At range check the actual recovery before spending a running approach.",
  "Devil Jin":
    "Guard the sweep low and rise with 2. After a right step against the laser string confirm the whole string missed.",
  Dragunov:
    "Mirror check. Guard Salvo to the end and take b+4,3. Duck the Tundra high for rising 2. Block Razer for Frost Tackle.",
  Eddy: "Step right early against the kicks. Wait for him to stand back up before using a high punish.",
  Fahkumram:
    "Step left early and confirm the whiff. On a splat use back 2 into Frost Tackle to avoid losing the final wall hit.",
  Feng: "Use a short left step on the repeated mid. Stop outside Kenpo range and punish the return with df+2.",
  Heihachi:
    "Record the charge and the immediate follow-up. Step right against the charge, then launch a confirmed whiff.",
  Hwoarang:
    "Stay crouched through the high after the low. Use rising 4 for a short gap. Walk right against the repeated right-flamingo jab timing.",
  "Jack-8":
    "Step right on the uppercut timing. Use df+2 on the whiff and practise the late duck on his rising kick extension.",
  Jin: "On a blocked d+2 take the i12 rising tackle. Near a wall use rising 1,3 and check whether the flip is still available.",
  Jun: "Walk left against the long entry. Check the gap with a single jab before attempting to take a longer turn.",
  Kazuya:
    "Walk left early. If he realigns, guard. Launch the finished Flash Punch with df+2 and a blocked sweep with rising 2.",
  King: "Stand through the three mids and launch the last. Duck the high clothesline on a read. Use the 1 break against Giant Swing.",
  "Kuma / Panda":
    "Guard the completed punches before taking the launch. On a splat try the bear-only rising punch pickup.",
  Kunimitsu:
    "Step right against the straight entry, then wait for the miss before df+2. Use rising 2 on a long high whiff.",
  Lars: "Separate the low-high string from the sweep. Rise with 2 after the high passes or the sweep staggers.",
  Law: "Delay the right step to match his rising kick. Duck a predictable high extension for rising 2 and guard the flip mix.",
  Lee: "Duck the high kick and launch with rising 2. Confirm Acid Rain has ended before using df+2.",
  Leo: "Test a left step against the knee. On a low parry use the low float pickup and check wall distance before the roll.",
  Leroy:
    "Duck the high finish. If he holds for a parry, break your rhythm and let his recovery start before you launch.",
  Lidia:
    "Use a right step on the run. Guard through the advancing mid and wait for the stance attack before committing to df+2.",
  Lili: "Jab the flip gap and switch to the float pickup. On a blocked Matterhorn take df+2.",
  "Miary Zo":
    "Use rising 2 on the high whiff. Step left on the uppercut timing and switch to a short route if she lands sideways.",
  Nina: "Duck the high after the low and take rising 4 if the gap is short. Check the kick string with a right step into guard.",
  Paul: "Check the wall behind Paul. A close Deathfist can give df+2. With pushback, verify reach before committing.",
  Raven:
    "Walk left on the back-turn entry. Step right against the running knee timing. Avoid chasing a clone with a launcher.",
  Reina:
    "Step left before the advancing mid. If she commits to a stance string, use the crouch interrupt on the known gap.",
  "Roger Jr.":
    "Rise with 2 under the stance high. Practise the 1 break on the swing and guard a sweep feint before swinging back.",
  Shaheen:
    "Use the low parry route for the string. Backdash his uppercut and launch the whiff with your own.",
  Steve:
    "Do not punish a Flicker-cancelled hook. Check the duck with a mid and launch a clean high whiff with rising 2.",
  Victor:
    "Test the jab interrupt against the string. Step right early on the running punch and check the miss with df+2.",
  Xiaoyu:
    "Check the stance height before using high strings. Step right against the Heat entry and wait for her to realign before pressing.",
  Yoshimitsu:
    "Stop after the mid and backdash to draw Flash. Launch a clean miss. If he flies, watch the high before ducking.",
  Zafina:
    "Rise with 2 after a ducked high. Wait for a clear standing target before choosing the high pair against Mantis.",
};
