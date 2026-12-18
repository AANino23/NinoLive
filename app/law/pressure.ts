import {
  drill,
  toolsFor,
  type Guide,
  type Position,
} from "../tekken/advanced-data";

export const positions: Position[] = [
  {
    name: "Rising kick",
    state: "ws4 → DSS · +4 block / +12 hit / +13 CH",
    entries: ["ws4~F", "ws4,3"],
    rule: "Hold forward during the rising kick. Check which animation you got before spending the turn. A normal low punish and a counter hit have different follow-ups.",
    choices: [
      [
        "They jab on block",
        "DSS.1",
        "The i12 high beats a standing jab at +4 if you enter on time. You stay in stance at +3 on block.",
      ],
      [
        "They crouch jab",
        "DSS.f+1",
        "Time the fast mid on entry. The standard i14 can trade with an immediate i10. Guard if late.",
      ],
      [
        "They step",
        "DSS.3",
        "Catch the walk with the homing high. They can duck if they read it.",
      ],
      [
        "They freeze",
        "DSS.4",
        "Take the low. It is −13 on block. Move back to the mid if they start ducking.",
        "sweep",
      ],
      [
        "CH flash",
        "DSS.f+2",
        "Press immediately for the short link. On a normal hit expect defence.",
        "fast",
      ],
    ],
  },
  {
    name: "Magic 4",
    state: "4,3 → DSS · +7 on block",
    entries: ["4,3~F", "4,3,4~F"],
    rule: "Both opening kicks are high. Establish a reason to stand before using the pair. Hold forward on the last kick, then make the decision.",
    choices: [
      [
        "First kick counters",
        "DSS.f+2",
        "Punch first and repeat the pair for the claw flip. Do not spend the launch on a low.",
        "magic",
      ],
      [
        "Both kicks blocked",
        "DSS.f+1",
        "The quick mid catches a jab or duck. It is −11 if guarded.",
      ],
      [
        "They respect the mid",
        "DSS.f+4",
        "High flying kick for chip and +7 if they stand still. A duck gives them a launch.",
      ],
      [
        "They wait for kick two",
        "df+1",
        "Next time check mid before showing the high pair. Stop on guard.",
      ],
      [
        "Third kick caught them",
        "DSS.f+2",
        "The last kick has a different pickup. Dash kick after the stance punch.",
        "third",
      ],
    ],
  },
  {
    name: "Dragon Hammer",
    state: "+3c on block · +8c on hit",
    entries: ["f+1+2", "db+3"],
    rule: "Both moves can leave the opponent crouching at +3. The hammer needs a gap. Use the shin kick against passive standing guard.",
    choices: [
      [
        "They mash",
        "df+1",
        "An immediate i13 mid ties an i10 crouch jab at +3 and beats an i11 rising kick. Take a step if you want the whiff.",
      ],
      [
        "They step out",
        "b+4",
        "The homing mid catches the side exit. Leave off the high unless you have the punish.",
      ],
      [
        "They keep standing",
        "db+3",
        "Take another shin kick if they wait. You risk a rising punish on block.",
      ],
      [
        "They swung first",
        "4,u+3",
        "On the hammer crumple, release down and pick up immediately.",
        "hammer",
      ],
    ],
  },
  {
    name: "Slide timing",
    state: "Full crouch · hold the last diagonal",
    entries: ["FC.df,d,df+3", "d+1", "d+1+2"],
    rule: "Show the same crouch length before a slide and a rising mid. If they challenge the crouch, stop at guard. Practise inputs from both sides.",
    choices: [
      [
        "Standing guard",
        "FC.df,d,df+3",
        "From full crouch go down-forward, down, down-forward with 3. Confirm the side switch before using the claw.",
        "slide",
      ],
      [
        "They crouch early",
        "ws2",
        "Rise with the launcher on a committed duck. A block costs you a launch.",
        "rise",
      ],
      [
        "They fuzzy guard",
        "ws4~F",
        "Rise earlier than the slide. Hold forward for the next decision.",
      ],
      [
        "They press at the dip",
        "d+2",
        "Use the high crush as a check against a predictable high. Leave the kick off on uncertain timing.",
      ],
    ],
  },
  {
    name: "Back turn",
    state: "b+4 → back · −4 block / +6 hit",
    entries: ["b+4~B", "2+4"],
    rule: "Hold back on the homing kick or down on the generic right throw to stay turned. After a blocked kick, turn and defend first.",
    choices: [
      [
        "They jab after hit",
        "BT.2",
        "The elbow beats a jab at +6. Confirm the counter hit before trying the dash pickup.",
        "elbow",
      ],
      [
        "They stand still",
        "BT.d+4",
        "A fast low changes the guard. On counter hit check for the fall before adding the claw.",
      ],
      [
        "They crouch",
        "BT.2",
        "The elbow is mid but −14 on guard. If they stand up after the duck, turn and reset.",
      ],
    ],
  },
  {
    name: "Heat decisions",
    state: "Weapon, cannon or retain Heat",
    entries: ["uf+3", "DSS.f+3", "DSS.f+1"],
    rule: "The jumping mid and stance cannon launch on Heat Dash. The quick stance punch produces a short grounded chase. Check the wall before holding forward.",
    choices: [
      [
        "They challenge stance",
        "H.1+2",
        "Heat claw flips on normal hit. Check the spin and pick up without a second Tornado.",
        "heatClaw",
      ],
      [
        "They duck",
        "DSS.f+3~F",
        "Spend on the mid when they respect the high. Keep forward held until the Dash.",
        "cannon",
      ],
      [
        "They down jab",
        "uf+3~F",
        "Use the jumping mid against a low check on a read. It starts too slowly to beat every challenge.",
        "fury",
      ],
      [
        "You need speed",
        "DSS.f+1~F",
        "The Heat Dash gives a short finish. Chase with the grounded kick.",
        "blow",
      ],
    ],
  },
  {
    name: "Punch reads",
    state: "Interrupt, absorb or let it miss",
    entries: ["b+2+4", "b+1+2", "d+2,3"],
    rule: "Record a jab, a delayed mid and a throw from the same setup. A punch parry only answers the punch. Stop taking risks once the timing changes.",
    choices: [
      [
        "Same punch every time",
        "b+2+4",
        "Parry the repeated punch. The Heat version changes the reward. Kicks, throws and delays beat this read.",
      ],
      [
        "Predictable high",
        "d+2,3",
        "Duck under the high and commit to the kick only on a strong interrupt read.",
        "body",
      ],
      [
        "Slow mid string",
        "b+1+2",
        "Armour begins on frame 7. Take the grounded chase on hit. You risk −14 on block.",
        "armour",
      ],
      [
        "Long recovery",
        "df+2",
        "Backdash then launch the standing miss. Against low recovery use the tap hopkick.",
        "upper",
      ],
    ],
  },
];
export const wake: Guide["wake"] = {
  Claw: [
    [
      "Quick rise",
      "f+1+2",
      "Take a short dash then hammer as they stand. Confirm the crumple.",
      "hammer",
    ],
    [
      "Stay down",
      "1+2",
      "Use the ground hit only in reach. If they roll clear, realign first.",
    ],
    [
      "Wake-up kick",
      "b+4,3",
      "Brake outside the kick and punish the miss. Avoid committing before it passes.",
    ],
  ],
  Wall: [
    [
      "Tech sideways",
      "b+4",
      "Realign and use the homing mid as they stand. Hold back only on a back-turn read.",
    ],
    [
      "Grounded",
      "1+2",
      "Take a single grounded claw. In Heat this spends meter.",
    ],
    [
      "Standing still",
      "f+2+3",
      "Break with 1. Show a mid first to discourage ducking.",
    ],
    [
      "Spring kick",
      "uf+4",
      "Back up and launch only on a clear miss. Stay grounded if you block.",
      "hop",
    ],
  ],
  "Ground kick": [
    [
      "Back roll",
      "f,f,F+3",
      "Chase the rise for +6 on block. Stop short if they are baiting the run.",
    ],
    ["Side roll", "b+4", "Follow, then check the standing side exit."],
    [
      "Late stand",
      "db+3",
      "Wait for their feet. Hit the standing guard with the low and return to +3 pressure.",
    ],
  ],
  "Heat entry": [
    [
      "They duck",
      "uf+3~F",
      "Jumping mid into launch when already in Heat. Time this for the duck, not as a guaranteed link.",
      "fury",
    ],
    ["They freeze", "db+3", "Take the low while keeping Heat."],
    [
      "They step",
      "b+4",
      "Check movement with the homing mid. Stop before the high unless confirmed.",
    ],
  ],
};
export const throws: Guide["throws"] = [
  {
    move: "f+2+3",
    break: "1",
    use: "Mix this command grab with the two-hand knee against habitual 1+2 breaks.",
  },
  {
    move: "f,F+3+4",
    break: "1+2",
    use: "Dash throw. On success start with the kick pickup.",
    route: "knee",
  },
  {
    move: "uf+1+2,1,2,1+2",
    break: "1+2",
    use: "Finish the throw string to break a floor. Check the landing side before continuing.",
    route: "floor",
  },
  {
    move: "DSS.uf+1+2",
    break: "1+2",
    use: "Use from stance when the opponent has stopped challenging.",
  },
  {
    move: "1+3",
    break: "1 or 2",
    use: "Generic option when you want to keep sides.",
  },
  {
    move: "2+4",
    break: "1 or 2",
    use: "Reverse positions. Hold down for the back-turn branch at +5.",
  },
];
export const tools = toolsFor(positions, {
  "1": "At +1 on guard, watch whether they duck the repeat. Test with a single mid.",
  "3+4,4":
    "Long i14 punish. Both initial kicks must reach before you commit to the duckable high.",
  "ws1,2": "Cash out a blocked −13 low. Save the rising launcher for −15.",
  "f+3,1":
    "Hold forward on the punch for DSS at +3 on guard. They can duck the high.",
  "b+2,3,4":
    "Junkyard flips airborne targets. In neutral the low can be parried before the final kick.",
  "SS.3":
    "Side low into DSS. On normal hit use +7 to check a challenge with a fast mid.",
  "SS.3+4": "Launch a large sidestep whiff. This is punishable on block.",
  "f+2~1":
    "Slide across the punch buttons. Hold forward for +6 into DSS on guard or release for the CH dash pickup.",
});
export const drills = [
  drill(
    "Tap or hold",
    4,
    ["uf+4", "UF+4", "UF+4,3"],
    "Alternate tap, hold and double flip. Call whether Tornado is available before the next input.",
    "Three clean rotations per side.",
  ),
  drill(
    "Blue spark timing",
    5,
    ["4,3~F", "DSS.f+4", "DSS.f+3"],
    "Use the same transition for flying kick and cannon. Move the attack towards the start of DSS until you see sparks.",
    "Eight of ten on each side.",
  ),
  drill(
    "Rising kick confirm",
    4,
    ["ws4~F", "DSS.1", "DSS.f+2"],
    "Set guard and counter hits to random. Use the stance jab after guard and confirm the punch after a CH.",
    "Ten correct decisions without adding the second kick.",
  ),
  drill(
    "Wall approach",
    5,
    ["df+2", "df+1,2", "3,4", "4,3~F"],
    "Move one backdash farther from the wall after each launch. Change the last string and call clean or low splat.",
    "Three different starts with a wall ender.",
  ),
  drill(
    "Burst window",
    4,
    ["df+2", "df+1,2", "2+3", "ws3~F", "DSS.f+3~F"],
    "Take the regular claw flip. Insert the weapon pair before Burst. Dash with the cannon and run in.",
    "Five clean finishes without an early Burst.",
  ),
  drill(
    "Slide defence",
    5,
    ["ws4~F", "DSS.uf+2", "uf+4"],
    "Record Law sliding or rising with 2 after the same crouch. Float the slide or block the mid and launch.",
    "Eight correct out of ten.",
  ),
  drill(
    "Stance exits",
    4,
    ["f+1+2", "b+4", "df+1", "b+2+4"],
    "Record a jab, side walk and delayed knee after the hammer. Pick the mid, homing kick or guard. Parry only a repeat punch.",
    "Two rounds without parrying a knee.",
  ),
  drill(
    "Chase the roll",
    4,
    ["FC.df,d,df+3", "1+2", "f,F+3"],
    "Alternate open and wall slides. Turn for the claw in the open, then recognise the short wall chase.",
    "Five correct follow-ups on each side.",
  ),
];
export const recall = [
  [
    "Tap",
    "Which diagonal gives the i15 hopkick?",
    "Tap up-forward and release. Holding it changes to the slower flip.",
  ],
  [
    "Stance",
    "When do the blue sparks appear?",
    "Time forward with the attack in the first two DSS frames after the transition.",
  ],
  [
    "Block",
    "They blocked the rising kick into DSS. How much space is there?",
    "+4. The stance jab beats an immediate jab but can be ducked.",
  ],
  [
    "Punish",
    "Why stop after one rising kick?",
    "The second kick only combos on counter hit. A normal punish can be blocked after the first.",
  ],
  [
    "Carry",
    "What replaces the flying kick when the wall arrives early?",
    "Drop the long DSS ender. Send with the weapon pair or stop on a splat.",
  ],
  [
    "Heat",
    "What comes right before Burst on the standard extension?",
    "After the claw flip, dash and land both hits of the nunchaku pair.",
  ],
  [
    "Launch",
    "Which Heat Dash does not give the high pickup?",
    "The fast DSS forward punch gives a grounded kick chase.",
  ],
  [
    "Slide",
    "How do you punish a blocked slide?",
    "Rise with 4 into DSS and catch with the up-forward weapon.",
  ],
  [
    "Wall",
    "The splat came before a flip. What changes?",
    "Spend Tornado at the wall, release forward for DSS 3 and delay the wall string finish.",
  ],
  [
    "Whiff",
    "They finish crouching at −15. What reaches?",
    "Tap hopkick. A standing uppercut can lose the launch.",
  ],
  [
    "Defence",
    "When is the armoured strike active?",
    "From frame 7. If blocked, it is −14.",
  ],
  [
    "Side",
    "Which generic throw reverses position?",
    "2+4. Hold down to stay back turned.",
  ],
].map(([topic, question, answer]) => ({ topic, question, answer }));

export const focus: Record<string, string> = {
  Alisa:
    "After a chainsaw retreat wait for the forward swing. Take 3+4,4 at range or launch up close.",
  Anna: "Walk the committed hammer before it comes down. On a close −14 guard use the long kicks.",
  "Armor King":
    "Duck the high after the uppercut only on a string read. Take ws2 and check the wall.",
  Asuka:
    "Hold the last kick and take the tap hopkick. Use the knee throw when she waits for a reversal.",
  Azucena:
    "Wait for the high after the running knee. Rise with 2 only after the high passes.",
  Bob: "Brake outside the spinning approach. Spend the long i14 kick string on a clear miss.",
  Bryan:
    "Block Hatchet and take ws1,2. On a slow sweep use the full rising launch. Never jab after Hatchet hits.",
  Claudio:
    "Duck the running high on a read and rise with 2. A stopped run into hopkick calls for df+1,2 on block.",
  Clive:
    "Wait for the sword to finish travelling. Punish the miss with the long kick string before starting DSS.",
  "Devil Jin":
    "Guard the sweep and rise with 2. Avoid a blind crouch against the delayed wavedash mid.",
  Dragunov:
    "Take ws1,2 on blocked down 2. After two mids, duck the last high on a read and rise with 2.",
  Eddy: "Check Relax with a single mid. Avoid opening with the high kicks until he stands.",
  Fahkumram:
    "Move before the charged knee pins you. Use b+4 to cover the step after you regain position.",
  Feng: "Stop after one mid to bait Kenpo. Take the long kicks once the retreat actually whiffs.",
  Heihachi:
    "Respect the delayed mid. Check the electric with a duck only on a strong read. Launch the whiff with ws2.",
  Hwoarang:
    "Stay down for the second kick of the low-high. Start with ws4 into DSS if the stance recovery is tight.",
  "Jack-8":
    "Block the uppercut and check reach before tapping uf+4. Use 3+4,4 if the dash would be late.",
  Jin: "After blocking down 2, rise with 1,2. Guard the hopkick standing and use df+1,2.",
  Jun: "Make her finish the keepout kick string. Use a long kick punish only after seeing the stop.",
  Kazuya:
    "Walk left before the wavedash realigns. After blocking the sweep rise with 2. Hold all three flash punches for the tap hopkick.",
  King: "Stay upright and break the throw. Read a repeated jab into grab before ducking into ws2.",
  "Kuma / Panda":
    "Use the single-weapon held flip route. Both bears can fall out of the double weapon pickup.",
  Kunimitsu:
    "Step the committed approach and wait for the blade. Use 3+4,4 on the miss, guard on a shallow step.",
  Lars: "Check the entry before the stance kick starts. Use 3+4,4 if the later armour is blocked at −14.",
  Law: "After a blocked slide float with ws4 into DSS. After the crouch mid guard and launch. Duck the second high kick on a read.",
  Lee: "Finish blocking the mid before ducking the high. Rising 2 punishes the whiff. Check slide with rising 4 instead.",
  Leo: "Stop at one poke to check the stance transition. Delay your launch until the high passes.",
  Leroy:
    "Break the rhythm after a jab to bait the parry. Try a command throw the next time he waits.",
  Lidia:
    "Block the karate entry. Challenge the transition only on a known gap with a short jab. Do not commit the flip.",
  Lili: "Track the sidestep with b+4. Delay the high extension until she commits. Reset after a back flip.",
  "Miary Zo":
    "Do not chase a changing angle with the flying kick. Realign and check mid before re-entering DSS.",
  Nina: "Duck the jab after the low and use ws4 to check the cancel. Upgrade to ws2 on a committed whiff.",
  Paul: "Deathfist at the wall gives a close hopkick. In open space check the distance for 3+4,4 and guard at the tip.",
  Raven:
    "Stay low through a confirmed high extension. Rise once the clone timing has passed and check the angle.",
  Reina:
    "Check the committed stance with a fast mid. Duck the high branch only after identifying the follow-up.",
  "Roger Jr.":
    "Stay upright for the tail mid. Guard the low on recognition and use ws2 for a long stagger.",
  Shaheen:
    "Float Sand Storm with ws4 into DSS. Duck the charged high on a read and rise with 2. Guard the elbow option.",
  Steve:
    "Stop after a single mid to draw Quick Hook. Duck a repeated high and rise with 2 before the Flicker reset.",
  Victor:
    "Jab the predictable airborne transition before the blade comes out. On a late read guard all hits and rise with 2.",
  Xiaoyu:
    "Use a low-reaching mid against Phoenix. Hold the high kicks until she stands. Test the claw against the low profile.",
  Yoshimitsu:
    "Stop after the first hit to bait Flash. Launch the confirmed miss. A delayed throw beats passive guard.",
  Zafina:
    "Start with a single mid at low stance height. Use the tap hopkick on a long crouching recovery.",
};
