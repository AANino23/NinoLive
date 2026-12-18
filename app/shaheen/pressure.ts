import {
  drill,
  toolsFor,
  type Guide,
  type Position,
} from "../tekken/advanced-data";
export const positions: Position[] = [
  {
    name: "Stealth Step",
    state: "2,3 → +10 on hit · df+4,1 → +9",
    entries: ["2,3~DF", "df+4,1~DF", "df+3+4"],
    rule: "Confirm how you entered. A successful jab punish gives +10 in stance. The same stance after a blocked pair is −1 or −2. Cancel into guard if they challenge that transition.",
    choices: [
      [
        "Jab after the punish",
        "SNK.1+2",
        "At +10 the i19 mid beats a jab by one frame. At +9 it trades. On guard you have +4 and they are crouching.",
      ],
      [
        "They try to duck",
        "SNK.df+1,3",
        "Mid pair into Heat. The second hit is −13 without a Dash, so commit on a read.",
      ],
      [
        "They stand still",
        "SNK.4",
        "The low gives +3c but costs a rising punish on block. Only use once they respect the mid.",
      ],
      [
        "They down jab",
        "SNK.3",
        "Crush the low and switch sides. Check the new wall before moving.",
        "snake",
      ],
      [
        "They wait then poke",
        "SNK.1",
        "Fast high. Counter hit gives +14 for a quick conversion.",
        "jabCH",
      ],
    ],
  },
  {
    name: "Low into stance",
    state: "d+3 · neutral or +4 SNK",
    entries: ["d+3", "d+3~DF", "FC.df+4"],
    rule: "Release the low to stay crouched, or hold df for Stealth Step. On a blocked transition you are −10. A successful low alone does not guarantee the next attack.",
    choices: [
      [
        "Immediate standing jab",
        "SNK.1",
        "The i12 high wins at +4. Watch for a crouch jab on the next repetition.",
        "jabCH",
      ],
      [
        "They duck the jab",
        "SNK.2",
        "Mid check. At +4 this loses to an immediate i10 button. Use once you have seen the duck.",
      ],
      [
        "They delay",
        "SNK.1+2",
        "The slower mid takes space. Its +4 on guard resets the pressure.",
      ],
      [
        "They stand after the cancel",
        "FC.df+4",
        "Cancel with down-back. Repeat the tracking low. The high extension can be ducked on a normal hit.",
      ],
    ],
  },
  {
    name: "Slide mix",
    state: "Full crouch · match the timing",
    entries: ["d+1", "SS.2", "FC.df,d,DF+3"],
    rule: "Show the same dip for all three timings. Stop the crouch early against a mash, delay against a fuzzy duck, and use the launcher only on a committed low guard.",
    choices: [
      [
        "They stand guard",
        "FC.df,d,DF+3",
        "Use the last diagonal with 3. Release the stick on hit and follow from stance.",
        "slide",
      ],
      [
        "They duck early",
        "ws2",
        "Big reward, −17 if guarded. Take the direct rising route.",
        "rise",
      ],
      [
        "They challenge",
        "ws4",
        "Fast mid. At +5 on hit, use a standing check or move.",
      ],
      [
        "They wait then press",
        "ws1",
        "Use the rising jab for its safe recovery and +14 counter hit.",
        "riseCH",
      ],
      [
        "They walk the crouch",
        "FC.df+4",
        "Use the tracking low. Leave off 1 until they start pressing.",
      ],
    ],
  },
  {
    name: "Charge split",
    state: "Heat · blocked high +13",
    entries: ["H.D*,u+2", "b+1", "uf+1"],
    rule: "Store down during recovery. Flick up with 2. The guard break is high. Keep a second recording where they duck it. Confirm the guard spark or the airborne spin before picking a route.",
    choices: [
      [
        "Guard spark near wall",
        "f+2,3",
        "The i12 pair fits. Choose the wall conversion from the splat.",
        "guard",
      ],
      [
        "Guard spark and grey life",
        "f:b+2",
        "Spend the +13 on the tight back punch to strip recoverable life. The ordinary i14 version is late.",
        "guard",
      ],
      [
        "Clean launch",
        "ws1",
        "Dash in and rise with 1 on the spin. Tornado is spent.",
        "charge",
      ],
      [
        "They duck the charge",
        "b+1~F",
        "Take the mid elbow into a Heat Dash launch. Hold down instead to return to crouch without spending.",
        "heatB",
      ],
      [
        "They stand off",
        "H.2+3",
        "Reach with low Smash once they stop ducking. You give up Heat and risk −14.",
      ],
    ],
  },
  {
    name: "Grey health",
    state: "Remove the bar before it heals",
    entries: ["b+2", "f:b+2", "SNK.df+1,2"],
    rule: "Check how much of their bar is recoverable. If very little is grey, take the splat or Heat entry instead. The attack throws need a front-facing target.",
    choices: [
      [
        "Standing recovery",
        "f:b+2",
        "Buffer forward, pass through neutral and strike back with 2. The fast version is i13. Confirm the attack throw.",
      ],
      [
        "Crouching recovery",
        "b+2",
        "Use the mid to avoid a high whiff. The throw portion requires them to be standing.",
      ],
      [
        "From Stealth Step",
        "SNK.df+1,2",
        "Use the high finish against a standing opening. The second hit can be ducked on a block read.",
      ],
      [
        "Repeated punch",
        "b+1+3",
        "Parry the predictable punch to remove recoverable health. Throws, delays and kicks demand a different defence.",
      ],
    ],
  },
  {
    name: "Running pressure",
    state: "Running 2 · +5 on guard",
    entries: ["f,f,F+2", "b+3", "df+1"],
    rule: "Enter behind the running punch. Check distance after the block. The plus frames do not extend the reach of a short mid.",
    choices: [
      [
        "They jab",
        "df+1",
        "At +5 the mid beats a jab. Stop after it on block at −1 and watch the sidestep.",
      ],
      [
        "They walk",
        "f+4",
        "Homing high. Check that they are down before committing to the follow-up.",
        "talon",
      ],
      [
        "They crouch jab",
        "uf+4",
        "Use the low crush on a read. A block gives away −13.",
        "hop",
      ],
      [
        "They freeze",
        "b+3",
        "Press the heel to force crouch. On a CH take the mid punish at +14c.",
        "stamp",
      ],
    ],
  },
  {
    name: "Wall escape",
    state: "Your back near the wall",
    entries: ["f,F+3", "2+4", "uf+1+2"],
    rule: "A grounded side switch can be worth more than a long juggle. Look where the opponent will land. At a side wall, realign first.",
    choices: [
      [
        "They reach low",
        "f,F+3",
        "Low-crushing mid into a side switch. On hit face the new side and check wall contact.",
        "switch",
      ],
      [
        "They wait for the kick",
        "uf+1+2",
        "Two-hand break and a floor break where available. Take the side change.",
      ],
      [
        "They chase every step",
        "df+3",
        "Use the homing mid when they duck the high. It is −13 on block.",
      ],
      [
        "They swing at range",
        "b+3+4",
        "High armour. If already in Heat, hold forward on a clean hit for the running finish.",
        "armour",
      ],
    ],
  },
];
export const wake: Guide["wake"] = {
  Scoop: [
    ["Quick rise", "f,f,F+2", "Chase the stand and keep +5 if blocked."],
    [
      "Stay down",
      "b+4",
      "Take one grounded hit if close. On a wake-up counter hit use the low pickup.",
      "heel",
    ],
    [
      "Tech away",
      "df+3",
      "Follow the roll before using the homing mid. It is punishable on block.",
    ],
  ],
  Wall: [
    [
      "Side tech",
      "f+4",
      "Track a standing escape. If they duck, stop using the high.",
    ],
    ["Stay down", "b+4", "Wait until the body settles and hit once."],
    [
      "Spring kick",
      "df+2",
      "Back away. Launch the miss only if they recover standing.",
      "upper",
    ],
    [
      "Low guard",
      "b+1",
      "Elbow as they stand. Hold down for another crouch decision or commit to Dash in Heat.",
    ],
  ],
  Slide: [
    [
      "Quick stand",
      "df+1",
      "After the stance follow-up, check range and take a mid. Guard if they stood too quickly.",
    ],
    [
      "Late rise",
      "b+4",
      "Wait for the roll to finish. Catch a button with the ground kick.",
      "heel",
    ],
    [
      "Wake-up kick",
      "uf+4",
      "Brake outside the kick. Hopkick only after confirming a miss.",
      "hop",
    ],
  ],
  "Heat entry": [
    [
      "They guard high",
      "H.D*,u+2",
      "Store down, then break guard with the charged high. Look for the spark.",
      "guard",
    ],
    [
      "They duck",
      "b+1~F",
      "Spend Heat on the mid. The elbow launches on Dash.",
      "heatB",
    ],
    ["They move", "f+4", "Take the homing high if they step without ducking."],
  ],
  "Ground kick": [
    ["They stand", "f,f,F+2", "Close the gap once they rise."],
    [
      "They swing",
      "df+2",
      "Make the attack fall short and launch a standing recovery.",
      "upper",
    ],
    [
      "They delay",
      "d+3",
      "Take the low as they regain their feet. Hold df to enter stance.",
    ],
  ],
  "SNK advantage": [
    [
      "Jab",
      "SNK.1+2",
      "Beat the immediate jab at +10. On guard you keep the turn.",
    ],
    [
      "Duck",
      "SNK.df+1,3",
      "Take the mid pair for a splat. Hold forward in Heat to cover a block.",
    ],
    [
      "Stand",
      "SNK.4",
      "Take the low or cancel into a slide once they stop pressing.",
    ],
  ],
};
export const throws: Guide["throws"] = [
  {
    move: "uf+1+2",
    break: "1+2",
    use: "Command throw to switch sides and break a fragile floor.",
  },
  {
    move: "2+4",
    break: "1 or 2",
    use: "Generic side change when the wall is behind you. Can also break the floor.",
  },
  {
    move: "1+3",
    break: "1 or 2",
    use: "Keep the opponent on the same side. Use after a mid has persuaded them to stand.",
  },
];
export const tools = toolsFor(positions, {
  "1": "Establish range and stop to see whether they duck.",
  "2,3": "The i10 punish. Hold df for +10 in Stealth Step.",
  "4,1":
    "i13 high counter-hit check. Confirm the first kick stagger before the launch pickup.",
  "db+2,1": "i14 Heat entry. Finish on a confirmed punish, −11 on block.",
  "df+4,3": "Choose a direct wall splat at −14.",
  "ws3,3":
    "Two mids for −13 lows. In combos use only one kick and cancel for more distance.",
  "SS.1+2": "Use the sidestep to create the angle. The mid leaves +3 on guard.",
  "f+3+4": "Two mids into Stealth Step at +3 on block. Breaks floors.",
  "db+1":
    "Crouch jab. Use against a predictable high string. A delayed mid beats the duck.",
});
export const drills = [
  drill(
    "One or two loops",
    5,
    ["df+2", "3~DF", "SNK.df+2", "ws3~DF", "ws3,3"],
    "Cancel after one kick, then after two. Change the pickup from a dash jab to down 2 for the double loop.",
    "Five of each with the delayed ender.",
  ),
  drill(
    "Dash scoop",
    4,
    ["df+3+4", "SNK.df+2", "f,F+3"],
    "Dash into raw stance after the flip. Keep df for 2. Delay the final kick and compare carry.",
    "Eight clean pickups on each side.",
  ),
  drill(
    "Guard or launch",
    4,
    ["H.D*,u+2", "f+2,3", "ws1"],
    "Randomise standing guard. On the spark take the punish, on the spin take the launch route.",
    "Eight correct in ten.",
  ),
  drill(
    "Three punish windows",
    5,
    ["ws3,3", "uf+4", "ws2"],
    "Record a −13 low, a −15 low and a long stagger. Choose the first available knockdown or launch.",
    "Three consecutive rotations.",
  ),
  drill(
    "Grey bar",
    3,
    ["f:b+2", "db+2,1", "df+4,3"],
    "Practise the tight punish. Repeat at the wall, choosing a splat when the grey bar is empty.",
    "Five attack throws and five deliberate splats.",
  ),
  drill(
    "Spent Tornado",
    5,
    ["f,F+3", "ws1", "3~DF", "df+4,1~DF", "SNK.1"],
    "Switch sides from both edges. Face the new side, use the rising jab twice and end with the delayed kick.",
    "No second flip attempts in eight reps.",
  ),
  drill(
    "Last hit at the wall",
    4,
    ["df+4,1,3", "df+1", "b+4", "1,2,2"],
    "Vary the distance to spend zero, one or two wall hits. Delay the final kick only on clean splats.",
    "Call and land all three finishes.",
  ),
  drill(
    "Slide or stand",
    4,
    ["FC.df,d,DF+3", "SNK.2", "ws4", "ws2"],
    "Match your crouch timing for the slide and both rising mids. Practise releasing the diagonal on a clean slide.",
    "Five slide follow-ups and five mid catches.",
  ),
];
export const recall = [
  [
    "Stance",
    "Which direction cancels Stealth Step?",
    "Tap down-back, then neutral for a rising input. Stay down for a crouch move.",
  ],
  [
    "Loop",
    "Which kick ends the loop?",
    "The second 3 gives Tornado. Hold df on a single kick to continue.",
  ],
  [
    "Heat",
    "When do you Burst on the standard route?",
    "After the post-flip scoop and before the delayed kick.",
  ],
  [
    "Tornado",
    "What changes after a side-switch launch?",
    "Face the new direction. Tornado is already spent and the Burst route uses the third rising jab first.",
  ],
  [
    "Guard",
    "What happens on a blocked Heat charge?",
    "+13. Choose the tight back punch, the high pair, or 2,3 into stance.",
  ],
  [
    "Low",
    "You blocked a −15 low. Which launcher?",
    "Use the hopkick after blocking a −15 low. Hawk Edge needs −16.",
  ],
  [
    "Wall",
    "Which finish after one wall hit?",
    "Single mid jab into back 4. Use the delayed three hits only on a clean splat.",
  ],
  [
    "Slide",
    "Where do you go on a clean slide?",
    "Straight into Stealth Step. Release direction and press 2.",
  ],
  [
    "Stealth",
    "At +10, which stance mid beats a jab?",
    "Both punches. At i19 it beats the jab by one frame.",
  ],
  [
    "Punish",
    "When does the safe uppercut fail to launch?",
    "Against a crouching opponent on normal hit. Hopkick catches the crouch.",
  ],
  [
    "Recovery",
    "How do you float a blocked slide?",
    "Rise with 1. Save the launcher for a grounded punish.",
  ],
  [
    "Grey life",
    "Why spend the tight back punch?",
    "It removes recoverable health on the front attack throw. Near the wall consider the direct splat.",
  ],
].map(([topic, question, answer]) => ({ topic, question, answer }));

export const focus: Record<string, string> = {
  Alisa:
    "Keep her in front after a spin. Use db+2,1 on a short miss. Spend the hopkick on a low recovery.",
  Anna: "Test the hammer with a walk. At −14 take Rapid Bash, then use the mid when she expects charge.",
  "Armor King":
    "Break the throw before committing to a step. On the high string duck, hopkick and keep the side you earned.",
  Asuka:
    "Check reversal attempts with a throw. Hold the third kick for a hopkick punish.",
  Azucena:
    "Guard the knee. Duck the high on recognition and take the hopkick. Respect a delayed run.",
  Bob: "Let the roll finish before chasing. Use the safe uppercut on a standing miss or the hopkick against a low finish.",
  Bryan:
    "Take ws3,3 on the blocked Hatchet. On Snake Edge spend the larger window on Hawk Edge.",
  Claudio:
    "Stay low through the running high. Use a hopkick on the whiff. Against the blocked hopkick, use the high pair.",
  Clive:
    "Dash guard once before swinging into the blade. Use db+2,1 when his recovery stays close.",
  "Devil Jin":
    "Spend the long low stagger on ws2. Chase the wall only after checking which side the flip left you on.",
  Dragunov:
    "Use ws3,3 for down 2. Step the early running punch before contact. Use df+2 only after the miss.",
  Eddy: "Use df+1 to check a low recovery. Avoid the high armour when he is already low to the floor.",
  Fahkumram:
    "Keep a side exit before the guard break. Punish a short kick whiff with Rapid Bash and chase.",
  Feng: "Let Kenpo retreat. Use the advancing mid-high against a confirmed miss and avoid a blind jab chase.",
  Heihachi:
    "Stand through the mid threat. Use the hopkick after a clear high whiff and shorten the loop near the wall.",
  Hwoarang:
    "Duck the high kick on recognition and take ws4. Against the slower long mid block first, then hopkick if close.",
  "Jack-8":
    "Try the hopkick on a close uppercut. With pushback take the long armoured high only if he is upright.",
  Jin: "Down 2 gives ws3,3 on block. The hopkick gives a standing punish. Use f+2,3 if the fast back punch is unreliable.",
  Jun: "Check the range after the single keepout kick. Use df+3 when the hopkick would fall short.",
  Kazuya:
    "Time a left step before the dash realigns. Take ws2 on a blocked sweep and hopkick the completed flash punches.",
  King: "Stand and break first. If he repeats a grab after the same jab, duck and hopkick only when both hands miss.",
  "Kuma / Panda":
    "Use the simpler pickup when the bear shifts sideways. Check ground stance with a mid before attempting the high pair.",
  Kunimitsu:
    "Avoid chasing the retreat with a high. Close behind guard and punish a clean miss with the uppercut.",
  Lars: "Check a committed entry with df+1. Save Rapid Bash for the blocked −14 armour.",
  Law: "Float his slide with ws1. Step right into guard against an immediate DSS follow-up and wait out the second kick.",
  Lee: "Float the slide with ws1. On a high string whiff take the hopkick. Guard the mid option on the next repetition.",
  Leo: "Use df+1 against a committed low stance. If the knee stops early keep guarding until the follow-up timing is clear.",
  Leroy:
    "Pause after the mid poke to bait parry. Use the side-changing command throw when your back is near the wall.",
  Lidia:
    "Guard the entry and check the stance timing. Use a single mid against a low profile and keep Heat for the next wall.",
  Lili: "Use df+3 if she walks and ducks the homing high. Use f+4 only against the standing step.",
  "Miary Zo":
    "Re-square before the rising kick loop. Use the no-cancel route if the turn leaves you on a side angle.",
  Nina: "Use the fast rising kick against a tight cancel. If she stops at the −15 low, take the hopkick.",
  Paul: "Close Deathfist gives a hopkick. Test the armoured high after pushback. Do not run blindly into a second fist.",
  Raven:
    "Wait for the clone before the chase. After a close high whiff take the hopkick into one loop.",
  Reina:
    "Start with df+1 on a read that she transitions. Stand and guard if she starts finishing the mid.",
  "Roger Jr.":
    "Keep guard through the tail. Take ws3,3 for a small low and ws2 only for a full stagger. Watch the throw break.",
  Shaheen:
    "Float the slide with ws1. When he stores down in Heat, choose between ducking the charge and holding guard for the elbow.",
  Steve:
    "Keep pokes short. Test a repeated hook with a duck and use the fast rising kick if the cancel window is tight.",
  Victor:
    "Wait out the Iai string. Check a stop with df+1 and launch after a confirmed final block from crouch.",
  Xiaoyu:
    "Check Phoenix with a grounded kick only on a hard read. Take ws1 if the block leaves her floating.",
  Yoshimitsu:
    "Brake after the jab pair to bait Flash. Hit the miss with the uppercut, then compare carry before adding another loop.",
  Zafina:
    "Avoid high armour into a low stance. Choose the hopkick over the uppercut when she finishes crouched.",
};
