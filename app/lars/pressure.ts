import {
  drill,
  toolsFor,
  type Position,
  type Guide,
} from "../tekken/advanced-data";

export const positions: Position[] = [
  {
    name: "Dynamic Entry",
    state: "DEN · +15 on hit or −4 on block",
    entries: ["f+3", "df+3~D", "df+1,1~D"],
    rule: "Manual entry buys distance. It gives no frame advantage by itself. A connecting df+3 held down gives +15 into stance. After a blocked knee you are −4, so a slow mid can be interrupted.",
    choices: [
      [
        "They try to step",
        "DEN.3",
        "Homing mid. On block it forces Silent Entry at +5. In Heat, choose between keeping the stance and holding forward to cash out.",
        "bow",
      ],
      [
        "They swing at the transition",
        "DEN.2",
        "Mid counter launcher. At +15 it beats an immediate jab. At disadvantage the evasive movement is a read.",
        "rim",
      ],
      [
        "They wait standing",
        "DEN.4~D",
        "Hold down to enter Limited Entry at +3 on hit. At −12 on block, they can punish you. The slow low is a conditioning tool.",
      ],
      [
        "They challenge high",
        "DEN.1",
        "Fast i11 high. Finish the single elbow at +1 on block. Holding forward instead goes to Silent Entry at −3.",
      ],
      [
        "They chase the stance",
        "DEN.B",
        "Back out before attacking. Let their keepout finish, then launch a confirmed recovery.",
      ],
    ],
  },
  {
    name: "Silent Entry",
    entries: ["df+2", "f+2,1", "b+3~F", "DEN.3"],
    state: "SEN · read how you entered",
    rule: "After Bow Shock on block you have +5. After Flash Bullet you have +9 on hit but −3 on block. A blocked b+3 held forward leaves −5. Do not run the same sequence from all three.",
    choices: [
      [
        "They jab at +5",
        "SEN.1",
        "The i12 mid beats the jab. On confirmed contact, hold forward in Heat only when you want the short dash ender.",
        "thrust",
      ],
      [
        "They duck on the low timing",
        "SEN.3",
        "The i14 launcher beats an immediate crouch or a jab at +5. It is −13 on block, so use the fast thrust until the duck is clear.",
        "sen3",
      ],
      [
        "They stand still",
        "SEN.2",
        "Low for +6 into a crouching opponent. It evades highs early but loses to the right fast mid. Convert the counter-hit flip.",
        "sen2",
      ],
      [
        "They step and wait",
        "SEN.4",
        "Homing high into +4 on block. They can duck it. Change to a mid once you see that response.",
      ],
      [
        "They attack after blocking the entry",
        "SEN.1+2",
        "Armour starts on frame six. A fast low or throw can beat it, and the blocked mid costs 14 frames. Use it against a recorded mid challenge.",
      ],
    ],
  },
  {
    name: "Limited Entry",
    entries: ["2,1", "db+1,3~D", "DEN.4~D", "SEN.D"],
    state: "LEN · +8 after 2,1 hits",
    rule: "The punish pair forces stance. Both options start at i16, fast enough to beat an i10 jab after the +8 hit. At +3 from the low transitions a fast mid can interrupt. A blocked 2,1 is −6.",
    choices: [
      [
        "Standing guard",
        "LEN.1",
        "Take +4 into crouch. At −12 on block, record the mid response before repeating the low.",
      ],
      [
        "They crouch",
        "LEN.2",
        "Safe mid at −9. Use it to discourage ducking. With Heat active, the powered version spends Tornado on the hit.",
      ],
      [
        "Heat and a wall behind you",
        "H.LEN.1",
        "The low hit throw switches sides. Preserve the wall position if you already have them pinned.",
      ],
      [
        "Heat and they duck",
        "H.LEN.2",
        "Convert the mid immediately with the low-parry pickup. The move spends some Heat time even if they block.",
        "len",
      ],
    ],
  },
  {
    name: "Jab confirms",
    entries: ["1", "1,1", "1,1,1", "2,1"],
    state: "Hit, counter hit or stop",
    rule: "Separate the i10 block punish from the jab counter-hit confirm. A normal first jab does not guarantee all three hits of Delta Slicer.",
    choices: [
      [
        "You have a real i10 punish",
        "2,1",
        "Go directly into Limited Entry at +8. Pick the mid first if their immediate response is a crouch.",
      ],
      [
        "The jab catches a button",
        "1,1,1",
        "Finish on the counter hit or a confirmed second hit. The final blow is −12 on block. Hold forward for the active Heat dash.",
        "delta",
      ],
      [
        "They block the first two",
        "1,1",
        "Stop and guard at −8. Watch for the return string. A third hit is a gamble against a patient player.",
      ],
      [
        "They lean under jabs",
        "df+1",
        "Check with the short mid. At +5 on hit another mid beats a jab. At −3 on block return to movement.",
      ],
    ],
  },
  {
    name: "Running pressure",
    entries: ["f,f,F+3", "f,f,F+1", "f,F+1+2"],
    state: "+6 mid or +4 high on block",
    rule: "Use the running mid to catch a crouch. The high punch gives Silent Entry unless you hold back. Pay attention to the side of the wall before chasing a retreat.",
    choices: [
      [
        "They jab after the running mid",
        "df+2",
        "At +6 this i14 elbow wins against a jab. Confirm CH for the thrust. A blocked elbow gives up your advantage.",
        "flash",
      ],
      [
        "They step the run",
        "b+1",
        "Shorten the approach and use the homing mid. It is −9 on block. Check for the counter before chasing.",
      ],
      [
        "They swing early at range",
        "f,F+1+2",
        "The dash elbow gives a juggle on counter hit. On a normal hit check wall position. A block is −9.",
        "corona",
      ],
      [
        "They stand and watch",
        "db+4",
        "High-crushing low with +5 on hit. A block gives up a full launch. Use it with a specific high or stand read.",
        "shadow",
      ],
    ],
  },
  {
    name: "Down to crouch",
    entries: ["db+4", "FC.1+2", "SEN.D"],
    state: "Crouching · hit height matters",
    rule: "After a normal sweep hit the opponent is crouching. Watch the hit reaction. A counter gives the rising kick combo. On a normal hit you still have to win the next exchange.",
    choices: [
      [
        "They swing from crouch",
        "ws2~F",
        "At +5 the i13 mid beats an i10 challenge. Confirm the +6 stance entry on hit. On block, avoid pressing automatically.",
      ],
      [
        "They keep trying to high crush",
        "FC.df+2",
        "Safe mid. The full pickup needs a counter hit or an airborne slide recovery.",
        "power",
      ],
      [
        "You block a big low",
        "ws1",
        "At −15 release down and use Streamer. Hold forward only for the side-switch route.",
        "rising",
      ],
      [
        "They wait for the mid",
        "FC.1+2",
        "Double low at −12 on block. Take the small advantage on hit and watch their rising response.",
      ],
    ],
  },
];
export const wake: Guide["wake"] = {
  "SEN spike": [
    [
      "Stay down",
      "d+1+2",
      "Check the landing distance before committing to the ground pound. A quick stand and block makes the low −20.",
    ],
    [
      "Tech into duck",
      "f,f,F+3",
      "Run behind the spike and line up the mid. If they block you have +6. Test both tech directions.",
    ],
    [
      "Immediate wake-up kick",
      "b",
      "Stop the chase at kick range. Guard or let it miss. Launch only after a visible recovery.",
    ],
  ],
  "Wall slide": [
    [
      "They stay grounded",
      "db+4",
      "Use the low only when the body is still close. Standing up into low guard earns them a launch.",
    ],
    [
      "They tech sideways",
      "b+1",
      "Track the rise with the homing mid. Turn to face them before swinging.",
    ],
    [
      "They crouch instantly",
      "df+1",
      "Keep them pinned with a short mid. On hit you have +5. Confirm before attempting a stance transition.",
    ],
  ],
  "Shoulder knockdown": [
    [
      "They quick rise",
      "f+3",
      "Dash with DEN and watch the rise. Use the homing mid against movement or cancel against an early swing.",
    ],
    [
      "They spring up",
      "b",
      "Short dash into guard, then wait for the landing. A shoulder thrown too early is −18.",
    ],
    [
      "They delay and duck",
      "f,F+1+2",
      "Approach behind the elbow if they stand crouching. If the rise catches you swinging, return to the dash guard.",
      "corona",
    ],
  ],
};
export const throws: Guide["throws"] = [
  {
    move: "f,f,F+2+4",
    break: "1+2",
    use: "Standing running throw. Match your approach to the running mid. The airborne version is a combo ender.",
  },
  {
    move: "uf+1+2",
    break: "1+2",
    use: "Close command grab. Pair with df+1 against opponents ducking the grab animation.",
  },
  {
    move: "uf+3+4,1+2",
    break: "1+2",
    use: "The flip grab is also a two-hand break. Show the mid branch if they start crouching.",
  },
  {
    move: "1+3",
    break: "1 or 2",
    use: "Ordinary front throw. Either punch breaks it. Use the spike to check how they get up.",
  },
  {
    move: "2+4",
    break: "1 or 2",
    use: "The other generic swaps sides. Use it to escape the wall when they stand still.",
  },
];
export const tools = toolsFor(positions, {
  "f,n,b+2,1":
    "i14 mid launcher. Buffer forward and release during block stun. Back and 2 must arrive together.",
  "f+1+2":
    "i15 Ark Blast. Your default standing launch and compact whiff punish.",
  "f+1+4": "i13 mid shoulder. Big risk on a late attempt.",
  "f+2,4":
    "i12 high pair for a wall splat. Switch to f+2,1 if you want Silent Entry.",
  "b+3,4": "Long-range whiff punish. High on the second hit.",
  "uf+3": "Lightning Screw ends crouching. Start with FC.df+2. Blocked at −26.",
  "ws2,1": "i13 rising punish. Two mids and +2 on hit.",
  ws4: "Small low punish at i11. The same kick starts the Shadow Cutter CH route.",
  "3+4":
    "Heat engager for a full launch with Heat Dash. Different from the short SEN.1 cash-out.",
  "df+3":
    "Hold down to enter DEN. The transition is +15 on hit and −4 on block.",
  "f,f,F+3": "Running mid. +6 on block gives a mid check.",
  "df+1,1":
    "Mid-high string. Hold down on hit for +10 in DEN. They can duck the high on a read.",
  "b+3": "Hold forward on a confirmed hit for +11 into SEN.",
});
export const drills = [
  drill(
    "Blue Bolt timing",
    5,
    ["f,n,b+2,1", "f+1+4", "f+1+2"],
    "Set Clive to use f+3 at −14, a safe stop and a longer recovery. Buffer forward during guard. Release and input back with 2 on recovery.",
    "Eight clean Blue Bolts on each side. No launch attempts on the stop.",
  ),
  drill(
    "One pickup, three starts",
    4,
    ["f+1+2", "uf+4", "f,n,b+2,1", "df+3~D", "DEN.2"],
    "Cycle the three launchers. Use the same hold-down transition, right jab and Silent Entry sequence. Change only your delay for height.",
    "Five uninterrupted rounds through the set.",
  ),
  drill(
    "−3 versus +9",
    4,
    ["df+2", "SEN.1", "SEN.3"],
    "Randomise guard and normal hit with an immediate jab. Confirm the elbow before using Silent Entry. Add random CH once the ordinary hit is clean.",
    "Ten correctly called hit states.",
  ),
  drill(
    "Shadow Cutter conversion",
    4,
    ["db+4", "ws4", "2", "df+2", "SEN.4"],
    "Alternate normal and counter hits. On CH pick up with the rising kick. On normal hit use ws2 and check the stance response.",
    "Eight clean decisions without using the CH route on normal hit.",
  ),
  drill(
    "Burst after the elbow",
    5,
    ["f+3", "DEN.1", "2+3", "f+2,1", "SEN.1~F", "f,f,F+3"],
    "Start from Ark Blast. After the spin take one DEN elbow, dash into Burst and buffer the running kick on Heat Dash.",
    "Land three on each side, then change to a wall splat.",
  ),
  drill(
    "One wall hit less",
    4,
    ["df+3~D", "DEN.2", "df+1", "db+2,1", "f+1+4"],
    "Move one step closer each run. Identify when the knee reaches the wall before Rimfire. Remove the mid when height is lost.",
    "Keep the final shoulder through three starting distances.",
  ),
  drill(
    "LEN in Heat",
    3,
    ["2,1", "H.LEN.1", "H.LEN.2"],
    "Place yourself against the wall. Alternate the side-switch low and mid launch. Swap sides and repeat with them pinned.",
    "No accidental side switches when you own the wall.",
  ),
  drill(
    "Slide or stagger",
    4,
    ["FC.df+2", "ws1", "ws2,1"],
    "Record a slide, a stagger sweep and Dragunov’s d+2. Identify airborne recovery, a launchable low and a short window.",
    "Use three different responses three times each.",
  ),
];
export const focus: Record<string, string> = {
  Alisa:
    "Save Blue Bolt for an actual block window. Walk the saw low early and use the long knee pair on a standing whiff.",
  Anna: "Practise the hammer pair at close range for Blue Bolt. Use Streamer only after the high kick passes overhead.",
  "Armor King":
    "Keep the mid shoulder ready for a low recovery. If he stops after the first mid, take Death Mask only on that read.",
  Asuka:
    "Approach behind guard. Use the elbow on a read against reversals. Wait for the third hit before committing to Ark Blast.",
  Azucena:
    "Start the walk before the running knee. Against a crouch block on the low, take both rising mids. Save the launcher for a clear high miss.",
  Bob: "Stay close enough to make the crouch dash commit. Block the sweep for Streamer. His short low only gives the rising kick.",
  Bryan:
    "Use the rising pair on a blocked hatchet. Blue Bolt the mid after his homing opener. If the second attack is high, duck and rise with 1.",
  Claudio:
    "The running punch and the hopkick need different answers. Duck the high into Streamer. Block the kick into Power Slug.",
  Clive:
    "One short poke can bait the armour. Buffer Blue Bolt while blocking it. At sword-tip range, check the reach before finishing.",
  "Devil Jin":
    "Wait for the wing or dash commitment before going into DEN. Punish the mid ending with shoulder and launch the sweep with Streamer.",
  Dragunov:
    "Walk the running punch early. Block the tracking low for ws2,1. Against the two mids into a high, rise with 1 and decide whether to switch sides.",
  Eddy: "Keep a short mid ready against the handstand transition. Shoulder reaches lower than your standing high pair. Use Ark Blast on a committed standing miss.",
  Fahkumram:
    "Do not commit DEN across his long kicks. Start from guard and confirm the charge or cancel. A plain stop can give you Death Mask.",
  Feng: "Leave a beat after your jab to draw his palm. Use a short mid against movement. If Kenpo creates a miss, let the sway end before chasing.",
  Heihachi:
    "Keep the jab available between the two punches and the airborne kick. If he uses the forced-crouch branch instead, switch to the rising mid pair.",
  Hwoarang:
    "Check which flamingo leg is up before walking. After blocking the low, stay under the high for ws4. If the low hits, respect the follow-up.",
  "Jack-8":
    "Check the second arm before trying to launch the first. At close range Blue Bolt punishes the stop. On the extension, dash in for Ark Blast.",
  Jin: "His low gives 14 frames from crouch, so take ws2,1. Blue Bolt is a standing punish. Save it for a different recovery.",
  Jun: "Bait the long kick by stopping your approach. Launch a confirmed stop, or stay down to block the low and take the quick rising kick.",
  Kazuya:
    "A delayed wave dash can realign. Use a short step into guard and confirm the flash punch finish. Ark Blast removes the extra Blue Bolt input here.",
  King: "Break the throw before looking for a stance challenge. Guard the long mid, duck the high on a read and use Streamer to reverse a bad wall position.",
  "Kuma / Panda":
    "Keep the delayed paw extension in mind. Use Ark Blast on the full string and check the knee alignment before committing to the wall ender.",
  Kunimitsu:
    "Wait for her dash to commit before changing lanes. Confirm a miss before the advancing knee. Use a rising launch after the high pair.",
  Lars: "Distinguish his three stances before moving. Punish the blocked Silent Entry armour with Blue Bolt. Use Streamer on the sweep.",
  Law: "FC.df+2 picks up a slide that stays airborne. Use ws1 on a standing stagger. Train them against the same crouch approach.",
  Lee: "Use shorter strings to draw a keepout attack. Wait for the full kick sequence before Ark Blast. A two-hit stop changes the window.",
  Leo: "Practise the lateral escape before the stance knee. If Leo realigns, guard first. Take the i10 pair on a short recovery and confirm LEN.",
  Leroy:
    "Give the parry time to miss. Avoid chasing every Hermit entry with a jab. Confirm the extension and punish with a mid.",
  Lidia:
    "Block the advancing mid and identify the stance. Take the short punish after the unsafe mid. Do not race every stance change with a jab.",
  Lili: "Use b+1 to check her movement. Bait the evasive low-profile launcher with a single jab, then block and take Ark Blast.",
  "Miary Zo":
    "Use the shoulder after guarding the stance mid. If the alternative is a high, duck and use Streamer. Avoid a blind dash after her launcher.",
  Nina: "Test her low-jab cancel with the fast rising kick. Against the evasive jump, pause, guard and launch. Keep the wall behind her with the shorter carry.",
  Paul: "Only launch Deathfist when the wall kills the pushback. At range test the advancing knee pair. A failed launch gives back the space you earned.",
  Raven:
    "Use a short mid against back turn. Check the final recovery in Heat before pressing. A stopped sequence can leave him ready to counter.",
  Reina:
    "Hold off after the dash punch until the spin is clear. A quick mid checks the kick-string gap. If you guard the whole thing, launch the final kick.",
  "Roger Jr.":
    "The jump entry can end in a grab or a mid. Duck only on the throw read. Block the hopkick for the i13 shoulder.",
  Shaheen:
    "Separate the airborne slide pickup from the −14 low block. Power Spike catches the float. Two rising mids punish a standing recovery.",
  Steve:
    "Use the elbow to test his weave timing. Stop after a blocked entry. Against the Flicker jab, a down jab is a read on the next punch.",
  Victor:
    "Check the stance cancel with df+1. Blue Bolt punishes the committed swing. After all three sword cuts, release down into Streamer.",
  Xiaoyu:
    "Avoid high pairs over Phoenix. Take a mid shoulder on a confirmed −13 recovery. Use a walk only when you have identified the line.",
  Yoshimitsu:
    "Delay the next stance attack to draw Flash. Return to guard against the immediate mid. On a clean miss, launch before he can move.",
  Zafina:
    "Use a single mid against the transition. A high punish can pass over the low stance. Guard the final hit and check her recovery height.",
};
