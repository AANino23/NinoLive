import {
  drill,
  toolsFor,
  type Guide,
  type Position,
} from "../tekken/advanced-data";
export const positions: Position[] = [
  {
    name: "Long knee range",
    state: "Midrange · outside jab range",
    entries: ["3", "3+4", "f+2"],
    rule: "Start with the single knee. Look for their answer to the gap before you commit to an extension. A blocked 3 leaves you at −9.",
    choices: [
      [
        "They reach too early",
        "3+4",
        "Float the start of a dash. A normal hit sends them away. Pick up only on the counter crumple.",
        "cannon",
      ],
      [
        "They stand still",
        "f,F+3",
        "Take the low for +4. At −14 on block this is expensive against Kazuya.",
      ],
      [
        "They duck the jab extension",
        "3,4",
        "The second hit is a mid. It gives up a −12 punish, so use the duck read.",
      ],
      [
        "They whiff close",
        "df+2,3",
        "Mid into high launch. For a smaller opening use 3,1 and keep +7.",
        "switch",
      ],
      [
        "They whiff at the tip",
        "f+2,1",
        "The second mid carries farther than the jab follow-up. Finish only on a confirmed miss.",
      ],
    ],
  },
  {
    name: "Running knee",
    state: "+6 on block",
    entries: ["f,f,F+3"],
    rule: "Check the guard spark. After a block, i13 beats an ordinary jab. A slower charge leaves room to interrupt.",
    choices: [
      [
        "They jab",
        "3,1",
        "Use the knee to win the timing. If you have seen a duck, stop before the high.",
      ],
      [
        "They dip under the high",
        "b+4",
        "Single mid knee, −5 on guard. Only add the rest of the wall string when appropriate.",
      ],
      [
        "They sidestep and guard",
        "b+3",
        "Homing high into Heat. Delay just enough to catch the step. A crouch beats it.",
      ],
      [
        "They freeze",
        "3,4~3*",
        "Commit to the charge after teaching them to wait. With Garuda, a block puts you in Rama.",
        "bare",
      ],
    ],
  },
  {
    name: "Low connects",
    state: "+4 on hit",
    entries: ["f,F+3"],
    rule: "Run the mid check on hit. If the low was blocked you owe a punish. Repeat the low only once they wait for your mid.",
    choices: [
      [
        "They press immediately",
        "df+3+4",
        "The i13 mid pair beats a normal jab. On block you give up −10.",
      ],
      [
        "They crouch in place",
        "3",
        "Stop at one knee and watch whether they stand to punish a high.",
      ],
      [
        "They retreat",
        "f+1+2",
        "The advancing Heat Engager chases the backdash. A block leaves you at −4.",
      ],
      [
        "They swing late",
        "b",
        "Take a short pause and guard. When the swing misses, use the long mid punish.",
      ],
    ],
  },
  {
    name: "Repeat kick",
    state: "+3 after the high is blocked",
    entries: ["3,4~4"],
    rule: "The second kick tracks but is high. You only get the advantage if they actually block it. The late repeat is for the extra float in combos.",
    choices: [
      [
        "They jab at −3",
        "d+2",
        "A fast crouching elbow beats the jab timing. A crouch block still stops it.",
      ],
      [
        "They duck the repeat",
        "3,4~3",
        "On the next approach change the high to the mid. Watch for an interruption during the slide.",
      ],
      [
        "They wait again",
        "f+4",
        "Force crouch with the slow heel. On counter hit, convert to elbow or Heat.",
        "track",
      ],
    ],
  },
  {
    name: "Build Garuda",
    state: "No stock · choose the next exchange",
    entries: ["df+1,2", "b+4,3,2", "f,F+1+2"],
    rule: "The stock changes charged kicks and unlocks Rama entries. In Heat the moves remain available but cost time. Check the gauge before planning two spends.",
    choices: [
      [
        "Elbow knockdown",
        "f,F+1+2",
        "Chase the grounded target. A raw uppercut is −14 if blocked.",
      ],
      [
        "Carry reaches the wall",
        "b+4,3,2",
        "Take Garuda from the wall string. Leave out the extra dash uppercut.",
      ],
      [
        "You need a floor break",
        "df+1,2",
        "Finish the juggle with the elbows. On a solid floor they leave you with the stock.",
      ],
      [
        "You read a committed mid",
        "f+3+4",
        "Armour starts on frame 7. Stock on hit. A raw block gives up −14 and lows or throws beat the armour.",
      ],
    ],
  },
  {
    name: "Spend Garuda",
    state: "Stocked or in Heat",
    entries: ["GRF.df+3+4,3", "GRF.f+2,1,2", "3,4~3*"],
    rule: "At a clean −13 the powered mid string can buy a Rama choice. The long charged entry needs respect. Check for the stance before pressing a Rama button.",
    choices: [
      [
        "Guaranteed mid punish",
        "GRF.df+3+4,3",
        "On hit enter Rama at +13 guard advantage. On block it ends at −9.",
      ],
      [
        "They hold the wall",
        "GRF.f+2,1,2",
        "Spend for a floor break on hit or +2 on block. The last elbow can be stepped.",
      ],
      [
        "They swing into your turn",
        "GRF.1+2",
        "Absorb a predictable strike to enter Rama. Empty activation wastes the stock.",
      ],
      [
        "They block the full charge",
        "3,4~3*",
        "Let the powered charge finish. On a grounded crumple take the pickup instead of the stance mix.",
        "garuda",
      ],
      [
        "They walk during charge",
        "3,4~3*~B",
        "Pull back during the charge for the homing version. A jab can still interrupt the wind-up.",
      ],
    ],
  },
  {
    name: "Rama at +13",
    state: "Guard advantage · they can still defend",
    entries: ["RAM.1", "RAM.4", "RAM.1+3"],
    rule: "A duck beats the throw and guards the low. Start with the elbow near the wall. Rotate to throw when they show standing guard.",
    choices: [
      [
        "Armour or fast challenge",
        "RAM.1",
        "The i19 mid arrives before standard frame-seven armour. Take +1 if blocked, splat on hit.",
      ],
      [
        "Standing guard",
        "RAM.1+3",
        "Unbreakable high throw. Restores Garuda, can break the floor and loses to a duck.",
      ],
      [
        "They duck",
        "RAM.3,4",
        "The high jails behind the mid. Use it for wall damage. Armour or a parry can beat this timing.",
      ],
      [
        "They keep standing",
        "RAM.4",
        "Fast low from the stance. At −13, a low block can cost a launch.",
      ],
      [
        "They freeze through everything",
        "RAM.2",
        "The unblockable takes 40 frames. Only show it after testing their step and interrupt habits.",
      ],
    ],
  },
];
export const wake: Guide["wake"] = {
  "Elbow ender": [
    [
      "Fast stand",
      "f,f,F+3",
      "Follow the roll and time the knee for their guard. Take +6 if blocked.",
    ],
    [
      "They stay down",
      "d+1",
      "Use the grounded elbow. Watch the hit reaction before rising.",
      "down",
    ],
    [
      "Wake-up kick",
      "b",
      "Brake just outside its reach. Whiff punish the recovery with df+2,3.",
    ],
  ],
  "At wall": [
    [
      "Immediate tech",
      "3",
      "Realign with one knee. A blocked knee is the end of your turn.",
    ],
    [
      "They rise guarding",
      "f+4",
      "Delay the heel to pin a late rise. A blocked heel leaves them crouching at −3.",
      "track",
    ],
    [
      "Stay down",
      "d+1",
      "Catch the grounded body. If they side roll out, reposition before charging.",
    ],
    [
      "They retaliate",
      "b",
      "Hold the wall position and punish the wake-up kick on block.",
    ],
  ],
  "Garuda chase": [
    [
      "They tech and wait",
      "3,4~3*",
      "Approach behind the knee. A powered charge on guard goes into Rama.",
      "garuda",
    ],
    [
      "They step on rise",
      "b+3",
      "Delay the homing kick until they stand. Skip it against a duck.",
    ],
    [
      "They press early",
      "GRF.1+2",
      "Armour through a predictable kick. Check for the Rama animation. A delayed low will beat the attempt.",
    ],
  ],
  "After Smash": [
    ["They rise in place", "f,F+3", "Close the gap and test low guard."],
    [
      "They crouch on wake-up",
      "f+1+2",
      "Chase with the mid. Give up the turn on guard.",
    ],
    [
      "They roll sideways",
      "3+4",
      "Wait for alignment and catch the dash back in.",
      "cannon",
    ],
  ],
};
export const throws: Guide["throws"] = [
  {
    move: "uf+1+2",
    break: "1+2",
    use: "Use the two-hand throw for balcony pressure once they respect the knee.",
  },
  {
    move: "RAM.1+3",
    break: "Unbreakable",
    use: "From Rama only. A stand blocker has to duck or avoid it. Take the stock and check the floor.",
  },
  {
    move: "1+3",
    break: "1 or 2",
    use: "Generic throw when you want to keep your current side.",
  },
  {
    move: "2+4",
    break: "1 or 2",
    use: "Take the side switch if your back is at the wall.",
  },
];
export const tools = toolsFor(positions, {
  "1,4": "Standing −10. Use the +8 to test their response to your knee.",
  "2,1": "Close −12 wall punish. Dash if they splat high enough for the flip.",
  "b+1": "Standing −14. Chase with the dash uppercut on hit.",
  "df+3~4":
    "For the extra damage slide from 3 to 4 immediately. Check for the spark.",
  "ws1,2":
    "Rising −13 into Heat. Hold forward in Heat for the short conversion.",
  "ws2,4": "Rising −14. Take the dash uppercut for Garuda.",
  ws3: "Rising −15. Knee launches without spending the flip.",
  "b,f+4":
    "High launch for a big standing recovery. Do not swing through a crouch.",
});
export const drills = [
  drill(
    "Separate the two kick timings",
    4,
    ["df+2,3", "df+3~4", "3,4~4", "b+4"],
    "Slide the first kick quickly. Delay the repeated 4 to the end of the window. Dash b+4 to test the float.",
    "Eight full pickups on each side.",
  ),
  drill(
    "Read the resource",
    3,
    ["3,4~3*", "db+4", "RAM.1"],
    "Repeat the same charged kick with Garuda on and off. Randomise guard. Call flip, crumple or Rama before following up.",
    "Ten correct branches without a second flip.",
  ),
  drill(
    "Wall arrives early",
    4,
    ["db+4", "df+4,3", "3,1,4", "1,2,1,4"],
    "Move the launch one backdash closer after each run. Drop the carry string once the wheel kick splats.",
    "Finish five clean splats and five with one wall hit spent.",
  ),
  drill(
    "Keep or spend Heat",
    4,
    ["db+4", "2+3", "uf+3~F", "f,f,F+3", "H.2+3"],
    "At distance Burst after the wheel kick, repeat the kick and dash. Near the wall keep Heat after Burst and use 3,1 into Smash on a clean splat.",
    "Three of each route without a wasted Dash.",
  ),
  drill(
    "Three low blocks",
    4,
    ["ws1,2", "ws2,4", "ws3"],
    "Randomise Dragunov d+2, a −14 low and a launchable sweep using separate recordings where needed. Call the window on guard.",
    "Eight correct rising punishes out of ten.",
  ),
  drill(
    "Rama defence test",
    3,
    ["GRF.df+3+4,3", "RAM.1", "RAM.1+3", "RAM.3,4"],
    "Record guard, duck and immediate armour after the powered string. Test the elbow first. Throw only on a standing read.",
    "Identify the losing answer for each defence.",
  ),
  drill(
    "Interrupt the habit",
    3,
    ["f,f,F+3", "3", "3,4~3*", "3,4~3*~B"],
    "Have the dummy jab after a blocked running knee, then during the charge instead. Check with 3 and add the charge only after guard.",
    "Win the first timing and recognise the later interrupt.",
  ),
  drill(
    "Keep the wall",
    3,
    ["b+4,3,2", "d+1", "f+4", "b"],
    "Record a tech, a grounded delay and a wake-up kick. After the wall string switch between heel, elbow and guard.",
    "Six reads without losing wall position.",
  ),
];
export const focus: Record<string, string> = {
  Alisa:
    "Walk before the chainsaws reach you. If she uses the two airborne kicks, wait for the second to land before bringing the long mid in.",
  Anna: "Walk right early against the hammer. If you miss the step, take the −14 elbow chase rather than charging into her next stance.",
  "Armor King":
    "Keep the knee between you and his throw range. Duck the high after the uppercut on a read and use the rising knee.",
  Asuka:
    "Use the single knee and elbow to test her reversals. Pause before a charged extension so you can see the panic attack.",
  Azucena:
    "Start walking before the running kicks. If she catches movement with the −14 low, chase the rising double mid with the dash uppercut.",
  Bob: "Guard the spin until the last kick. Take the rising kick on the small low and save the knee launch for a real stagger.",
  Bryan:
    "A blocked Hatchet gives the rising elbow string into Heat. After it hits, block the follow-up elbow before testing your knee.",
  Claudio:
    "Meet the running high with a duck on a read. Against the hopkick, use 3,1 at reach and the double elbow if he lands close.",
  Clive:
    "At sword range, check a short recovery with the long knee. Bait the armour swing and take the −14 elbow when it reaches.",
  "Devil Jin":
    "Duck the high after his mid punch and launch with the knee. At range, guard first and look for the end of the flight follow-up.",
  Dragunov:
    "Walk left before the running punch. If he uses d+2 instead, low block for ws1,2 into Heat. Do not swing after blocking the running punch.",
  Eddy: "Keep your first check mid when Relax is possible. Use a single knee to confirm his height before adding a high extension.",
  Fahkumram:
    "Interrupt a predictable charge before it completes. If he reaches powered Rama, stop jabbing and look for the elbow versus throw.",
  Feng: "Stop at the single knee against Kenpo. Chase a confirmed retreat with the advancing mid, and avoid long charge gaps near the wall.",
  Heihachi:
    "Take a single step into guard before his advancing punch. Use the long mid for a bent recovery and keep the high launcher for upright misses.",
  Hwoarang:
    "Learn the high ending in each Flamingo side. Duck for the rising knee. A single jab can float a loose transition without risking a launch.",
  "Jack-8":
    "Step right into guard before the uppercut. On a stop at −14 take the elbow. If the stance mid forces crouch at −14, use ws2,4.",
  Jin: "Block d+2 and take ws2,4 into the stock. On the hopkick take 3,1 or the close wall elbow pair.",
  Jun: "Do not rush after stepping the first punch. At the tip of her keepout kick check the extension before using the long punish.",
  Kazuya:
    "The electric is plus on guard. Wait out the second one. If he finishes Flash Punch on block, launch with df+2,3.",
  King: "Use the knee to make the throw approach expensive. Stop charging if he starts grabbing through the gap or through armour.",
  "Kuma / Panda":
    "Wait out all three paws before launching. At the wall use the extra 3,1 before the jab string only on the large body.",
  Kunimitsu:
    "Keep the knee at SET range. If the running approach stops early, stay in guard until you see the second movement.",
  Lars: "Against the low into stance, check whether he stops. Use the small rising kick on a short recovery and elbow punish the blocked armour.",
  Law: "For a blocked slide, float with ws4 then elbow. A clean upright stagger takes the knee launch. Keep the two recordings separate.",
  Lee: "Hold the full acid rain string. If the final hit is blocked and in range use the mid launch. Keep knees short around backsway.",
  Leo: "Make the knee stance turn before you commit to a high. Let the low ender arrive, then parry into the early-flip route.",
  Leroy:
    "Use a knee to challenge a predictable parry attempt only after testing the specific stance. An empty dash lets the parry expire.",
  Lidia:
    "On a running approach, step early and wait for the stance animation to finish. A long knee keeps you outside her jab pocket.",
  Lili: "Show the homing high early to test her step. If she ducks beneath it, delay the mid knee until she realigns.",
  "Miary Zo":
    "Wait through the airborne turn. A jab checks the float, while a confirmed grounded high whiff gives ws3.",
  Nina: "Avoid charging inside her sidestep cancels. A short rising kick checks a tight cancel. Save the knee launch for a long whiff.",
  Paul: "At Deathfist range, test the long mid punish against the actual pushback. Use one knee if the elbow cannot reach.",
  Raven:
    "Do not chase the first back-turn movement. Catch the recovery with the long mid once the second swing has passed.",
  Reina:
    "Step left before the advancing punch and watch for the spin. A single knee can check an early stop. Guard through the armour read.",
  "Roger Jr.":
    "Respect the mid in Animal Stance. Duck the throw on a read and take the rising knee. Use the close elbow pair against a blocked hopkick.",
  Shaheen:
    "When the slide floats in front of you, start with the rising kick. For a grounded −14 low use the two rising mids and chase.",
  Steve:
    "Do not give the back-one counter hit a long charge gap. Keep a single knee ready for the sway exit and launch a ducked high.",
  Victor:
    "Use the knee after the second sword cut to catch the stop or float. If you guard the full sequence, check the crouch state before punishing.",
  Xiaoyu:
    "Use the down elbow to check a low profile. If she rolls away, realign before charging. Avoid the high launcher against Phoenix.",
  Yoshimitsu:
    "Leave a deliberate stop after the first knee to draw Flash. Step back, watch the recovery and use the long mid.",
  Zafina:
    "Wait for the stance height to change before starting the high launcher. Use a grounded elbow at close range against a low profile.",
};
