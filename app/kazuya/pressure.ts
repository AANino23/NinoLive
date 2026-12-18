import {
  drill,
  toolsFor,
  type Guide,
  type Position,
} from "../tekken/advanced-data";
export const positions: Position[] = [
  {
    name: "Wavedash timing",
    state: "Approach · one dash before the read",
    entries: ["f,n,d,DF", "f,n,DF"],
    rule: "Start with a single dash into guard. A second dash changes timing and facing, but leaves room for keepout. Pick a response to what the first dash drew out.",
    choices: [
      [
        "They stand and wait",
        "f,n,d,DF+4,1",
        "Sweep into the punch for the knockdown. A blocked sweep gives up a launch.",
      ],
      [
        "They crouch early",
        "f,F+3",
        "Use the mid launcher. At −3 on guard, watch their rising answer before pressing again.",
        "split",
      ],
      [
        "They interrupt the second dash",
        "f,n,d,df:2",
        "Cut the approach short. Catch their high recovery only if you have realigned.",
        "electric",
      ],
      [
        "They walk around the mix",
        "ws3",
        "Cancel into a rising homing mid. Delay until they move. At −5 on guard, reset.",
      ],
      [
        "They fuzzy guard",
        "f,n,d,df+1+2",
        "This slower mid changes the timing. Take +5 on block. A quick jab can beat the wind-up.",
      ],
    ],
  },
  {
    name: "Electric blocked",
    state: "+5 · check the pushback",
    entries: ["f,n,d,df:2"],
    rule: "Measure where the block leaves them. A fast punch can fall short. At the wall there is much less room to back away.",
    choices: [
      [
        "They step at close range",
        "df+2",
        "i14 homing mid beats a jab at +5. On a block it is −12. Wait for the counter crumple.",
        "abolish",
      ],
      [
        "They crouch outside jab range",
        "f,F+2",
        "The advancing mid reaches farther. Take the Heat engagement or reset at −9.",
      ],
      [
        "They freeze near the wall",
        "f+4",
        "Use the slow axe kick to put them in crouch at +4. They can interrupt if they challenge early.",
        "heel",
      ],
      [
        "They make the next move miss",
        "b",
        "Hold position. Whiff punish the reply instead of dashing into a keepout mid.",
      ],
    ],
  },
  {
    name: "Stature Smash",
    state: "+4 on hit · −12 on block",
    entries: ["db+4"],
    rule: "At +4 an i14 attack trades with an ordinary jab. Use the i13 mid to win outright. Change to homing when the first thing they do is step.",
    choices: [
      [
        "They jab",
        "df+4",
        "Use the single mid up close. At tip range a late contact may trade.",
      ],
      [
        "They step",
        "df+2",
        "Track the step. Confirm the crumple before starting the combo. Armour can absorb the mid.",
        "abolish",
      ],
      [
        "They stand still",
        "db+4",
        "Repeat the low once. If they start to crouch, use the launching mid next time.",
      ],
      [
        "They hesitate then press",
        "1,1",
        "Check them early. Confirm both hits before adding 2.",
      ],
    ],
  },
  {
    name: "Heel on guard",
    state: "+4 · forced crouch",
    entries: ["f+4"],
    rule: "At the wall, keep them there. Outside it, watch for a crouch cancel into movement before committing to your next slow mid.",
    choices: [
      [
        "They mash from crouch",
        "df+4",
        "Take the quick mid before a normal rising kick. A crouch jab can change the timing.",
      ],
      [
        "They try to move",
        "df+2",
        "Homing covers the step. A blocked attempt gives away −12.",
        "abolish",
      ],
      [
        "They keep ducking",
        "f,F+3",
        "Delay the launching mid until their low guard becomes predictable.",
        "split",
      ],
      [
        "They stand back up",
        "db+4",
        "Take the low and play the next +4. A second heel leaves a gap.",
      ],
    ],
  },
  {
    name: "Low crushes a high",
    state: "d+1+2 · +3 crouching on hit",
    entries: ["d+1+2"],
    rule: "Look at the hit reaction. Normal hit leaves you crouched with a small lead. A counter hit gives a juggle. A block leaves you at −14.",
    choices: [
      [
        "Normal hit into jab",
        "ws4",
        "One kick keeps it compact. Only finish the second on a known punish.",
      ],
      [
        "They move or press late",
        "ws1+2",
        "The mid gives +8 on normal hit. A fast jab can trade at +3. Confirm the knockdown before the chase.",
        "rising",
      ],
      [
        "They back away",
        "b",
        "Stand into guard and take the space. Avoid swinging a short rising punch into air.",
      ],
      [
        "You saw the counter hit",
        "ws1+2",
        "Start the juggle with the rising mid, then b+2,2.",
        "crush",
      ],
    ],
  },
  {
    name: "Flash Punch",
    state: "i10 · hit confirm into knockdown",
    entries: ["1", "1,1", "1,1,2"],
    rule: "Confirm both jabs before finishing. The final mid is −17 if blocked. On a splat, use the fresh Tornado wall route instead of another wavedash.",
    choices: [
      [
        "Jabs connect",
        "1,1,2",
        "Finish the string. Watch for a wall spark before dashing.",
      ],
      [
        "They duck the second jab",
        "df+4",
        "Use the mid on the next exchange. Keep it short and see whether they step.",
      ],
      [
        "They swing after one jab",
        "1,1",
        "At +1 a second jab interrupts an ordinary i10. Hit confirm again.",
      ],
      [
        "They duck after the knockdown",
        "f,F+3",
        "Realign on the tech, then launch a low guard.",
        "split",
      ],
    ],
  },
  {
    name: "Devil pressure",
    state: "Heat active · watch the gauge",
    entries: ["DVK.f,F+2", "DVK.f,n,d,DF+4,1,1"],
    rule: "Check whether you need another mix, a floor break or a wall splat. Devil extensions use Heat that could have funded a Dash.",
    choices: [
      [
        "They stand on a breakable floor",
        "DVK.f,n,d,DF+4,1,1",
        "Spend time on the extra punch for the throw and floor break. The sweep still risks a launch.",
      ],
      [
        "They duck at range",
        "DVK.f,F+2",
        "Use the advancing mid. Hold back to cancel the throw follow-up when you need to save time.",
      ],
      [
        "They whiff past your step",
        "DVK.SS.2",
        "Only swing on a clear miss. Air laser immediately on hit. A guard leaves you at −15.",
        "twister",
      ],
      [
        "You block a −15 move",
        "df+1,2~F",
        "A bufferable alternative to the electric while in Heat. Release df before 2 and hold forward.",
        "hook",
      ],
      [
        "They block the Dash",
        "df+2",
        "At +5, test for a step or immediate reply. Respect their armour if you have shown this twice.",
        "abolish",
      ],
    ],
  },
];
export const wake: Guide["wake"] = {
  "Flash Punch": [
    [
      "They tech standing",
      "f,n,d,DF+4,1",
      "Dash to realign before the sweep. A late entry can run into a wake-up kick.",
    ],
    [
      "Immediate low guard",
      "f,F+3",
      "Time the mid to reach after they stand. On block reset at −3.",
      "split",
    ],
    [
      "Stay grounded",
      "f,F+4",
      "Step in for the grounded pedal. If it catches a button, convert the counter hit.",
      "pedal",
    ],
    ["Spring kick", "b", "Stop the dash early, guard and punish the recovery."],
  ],
  "At wall": [
    [
      "Quick tech",
      "f+4",
      "Time the heel on their rise for +4 and forced crouch.",
      "heel",
    ],
    [
      "Stay down",
      "OTG.d+3+4",
      "Stomp while close. If they roll out, reposition along the wall.",
    ],
    [
      "Stand and block",
      "uf+1+2",
      "Stonehead gains damage against the wall. A break can switch sides.",
    ],
    [
      "They try to escape sideways",
      "ws3",
      "Use the homing mid from the dash. Guard after a block.",
    ],
  ],
  "After hellsweep": [
    [
      "They stay grounded",
      "f,F+4",
      "Close the gap before pressing 4. A grounded hit ends the sequence.",
      "pedal",
    ],
    [
      "Tech into duck",
      "f,F+3",
      "Delay for the roll. A straight dash on autopilot can go off axis.",
      "split",
    ],
    [
      "Wake-up attack",
      "b",
      "Cancel the dash into guard. Launch a large miss with electric.",
    ],
  ],
  "Glide kick": [
    [
      "Quick stand",
      "f,F+2",
      "Reach the back roll with the mid and take Heat if available.",
    ],
    [
      "They stay down",
      "f,F+4",
      "Dash until the pedal reaches. If the kick catches a button, take the short pickup.",
      "pedal",
    ],
    [
      "They challenge the chase",
      "b",
      "Brake before their kick and check the distance for an electric.",
    ],
  ],
  "Steel Pedal": [
    [
      "Side roll",
      "ws3",
      "Move with the roll. Use the homing mid when they stand.",
    ],
    [
      "They stand still",
      "f,n,d,DF+4,1",
      "Make them cover the low after showing the mid.",
    ],
    [
      "They swing",
      "b",
      "Take a short dash into guard. Pick the punish from their recovery height.",
    ],
  ],
  "Electric ender": [
    [
      "They lie still",
      "f,F+4",
      "Chase first. The grounded pedal reaches farther than stomp.",
      "pedal",
    ],
    [
      "They tech and duck",
      "f,F+3",
      "Realign and take the mid launch on the low read.",
      "split",
    ],
    [
      "They wait to see the dash",
      "f,n,d,df+1+2",
      "Change the rhythm with the slower mid and keep +5 on guard.",
    ],
  ],
};
export const throws: Guide["throws"] = [
  {
    move: "uf+1+2",
    break: "1+2",
    use: "Stonehead gains 15 damage at the wall. A break can swap sides, so check your position first.",
  },
  {
    move: "FC.db+1+2",
    break: "1+2",
    use: "Gates of Hell from crouch. Use the side change to escape the wall once they respect the rising mid.",
  },
  {
    move: "1+3",
    break: "1 or 2",
    use: "Homing throw against a lateral read. You recover back turned on a break.",
  },
  {
    move: "2+4",
    break: "1 or 2",
    use: "Use the generic throw against a step if you want to stay facing them after a break.",
  },
];
export const tools = toolsFor(positions, {
  "1,1,2": "i10 confirm into knockdown. On guard stop at two punches.",
  "b+1,2": "i11 punish on a standing recovery. Wall splat in close.",
  "db+1,2":
    "Reliable i13 Heat Engager. Both punches commit. At −19 on block, use a known window.",
  "f,n,d,df:2":
    "The strike is i11. With motion allow 14 frames. Only the perfect Mist Step input reaches i13.",
  "df+1,df+2":
    "Keep df for Tornado. Release it before the second punch if you want the high Heat Engager instead.",
  "ws1,2":
    "Launch at −13 from crouch and go straight to the pickup. Tornado already spent.",
  ws2: "Launch at −16 with Tornado still available. Homing, but −18 on guard.",
  "3,1":
    "Hold df during the jab for crouch dash. In a juggle press 3 from the transition.",
});
export const drills = [
  drill(
    "Blue spark on demand",
    4,
    ["f,n,d,df:2", "f,n,d,df+2", "f,n,df:2"],
    "Turn Heat off. Try the full motion, then skip down from Mist Step. On the input display check that df and 2 appear on one line.",
    "Ten blue sparks per side without Heat assistance.",
  ),
  drill(
    "Punish the first free frame",
    5,
    ["db+1,2", "f,n,d,df:2", "f,n,df:2"],
    "Record −13 and −14 standing recoveries. Take the mid at −13. For the electric begin forward on recovery. Try the perfect input only after the normal punish is stable.",
    "Count only hits with the punish message. Eight out of ten per window.",
  ),
  drill(
    "Duck or block low",
    3,
    ["ws4,4", "ws1,2", "ws2"],
    "Record a small low, a −13 low and a stagger. Use Twin Pistons on the middle recording and the slower launch only at −16 or worse.",
    "Nine correct responses out of ten. No second Tornado after Twin Pistons.",
  ),
  drill(
    "Counter crumple",
    4,
    ["df+2", "f,n,d,df+1+2", "f,n,df:2", "f,n,d,df:2"],
    "Randomise counter hits. On normal hit take +5. Convert five crumples with the early flip, then try perfect electric into a second electric.",
    "Five correct confirms before attempting the double.",
  ),
  drill(
    "Change at hit eight",
    4,
    ["SS.4,1", "2+3", "df+1,df+2", "df+3+4,1,2"],
    "After double electric, double punch and flip, step left for 4,1. Dash Burst and repeat the flip input for a splat. Move one dash closer and omit Burst.",
    "Land both wall strings three times without spending Heat too early.",
  ),
  drill(
    "Glide without an extra dash",
    3,
    ["3,1~DF", "CD.3"],
    "Hold down-forward as the jab lands. Press only 3 from the transition. Compare the end position with the sidestep elbow route.",
    "Five clean endings per side.",
  ),
  drill(
    "Change the wake-up timing",
    4,
    ["1,1,2", "f,F+4", "f,F+3", "f,n,d,DF+4,1", "b"],
    "Record a tech into duck, delayed stand and wake-up kick after Flash Punch. Practise one dash into guard before changing to the mid or grounded kick.",
    "Call the recovery before committing on eight attempts.",
  ),
  drill(
    "Devil at the wall",
    3,
    ["DVK.SS.2", "DVK.u+1+2", "b+2,4", "db+1,2~F", "1,2,4"],
    "Set a clean wall splat in Heat. Use b+2,4 into the Heat Dash ender. Repeat after a mid-combo Dash and use the basic wall string instead.",
    "Three conversions in each resource state.",
  ),
];
export const focus: Record<string, string> = {
  Alisa:
    "Brake the wavedash outside saw range. Launch a ducked high with Twin Pistons and reserve electric for the upright landing.",
  Anna: "Practise guarding the hammer and timing electric at −14. Use the mid Heat Engager if the distance or timing is awkward.",
  "Armor King":
    "A jab after a wavedash checks a slow throw. When you see the high follow-up to the uppercut, duck and spend the flip with Twin Pistons.",
  Asuka:
    "Stop after the first jab and guard the evasive kick. Approach with a dash into block before risking a second electric.",
  Azucena:
    "Avoid automatic highs into Libertador. A blocked −14 low buys Twin Pistons, even when Demon God Fist is too slow.",
  Bob: "Approach in short dashes so his moving mids fall short. Confirm the second punch is high before committing to the rising launch.",
  Bryan:
    "A blocked Hatchet is a Twin Pistons launch. If the low connects, do not try to steal the next exchange with an electric.",
  Claudio:
    "Duck the running punch only after ruling out the mid. The blocked hopkick gives the −13 mid Heat punish or a perfect electric.",
  Clive:
    "Guard after a single poke to draw the armour. Check pushback before timing the electric. Devil Fist is a chase option on a miss.",
  "Devil Jin":
    "Use Twin Pistons under the high extension. A blocked sweeping low gives time for the slower rising launch and a fresh flip.",
  Dragunov:
    "The answer to a blocked d+2 is Twin Pistons. If you walk around the running punch, confirm the whiff before using electric.",
  Eddy: "Let the kicks end before committing. Use the mid Heat Engager when his recovery sits below an electric.",
  Fahkumram:
    "Watch the Garuda icon. If he enters Rama, guard the elbow first. A blocked Rama low is −13 and gives Twin Pistons.",
  Feng: "Cancel the dash into guard to draw a shoulder. Once Kenpo pulls him away, realign before chasing with the advancing mid.",
  Heihachi:
    "Compare his axe kick and low timing before committing. When he stops after plus frames, block first and electric only a confirmed miss.",
  Hwoarang:
    "Use Twin Pistons on short high whiffs. Against repeated stance pressure, identify the active leg before trying to step.",
  "Jack-8":
    "Distinguish a standing −14 from a forced-crouch −14. The former demands a timed electric, the latter gives Twin Pistons.",
  Jin: "Twin Pistons launches a blocked d+2. On the fast kick string, wait for the low variation before giving up standing guard.",
  Jun: "Approach behind block and wait out the end of the string. At close range punish a confirmed high whiff from crouch.",
  Kazuya:
    "A normal Wind God Fist gives Flash Punch on block. A blue spark gives him advantage. Launch a blocked final Flash Punch manually.",
  King: "Use short wavedashes into guard to make the running throw timing visible. Keep your throw break ready after a blocked jab.",
  "Kuma / Panda":
    "Guard through the third paw and time the electric. A fresh wall flip gives you the bear-specific three-hit Tornado route.",
  Kunimitsu:
    "Limit the wavedash to one beat against SET. Make the dash attack miss before chasing her reappearance with a mid.",
  Lars: "Wait through Silent Entry until the attack is clear. Use the mid punish if his recovery stays low and the electric would pass overhead.",
  Law: "A blocked slide leaves an airborne target. Start with one rising kick. On a true stagger launch with Demon God Fist instead.",
  Lee: "Guard Acid Rain to its end. After ducking the high kick extension take Twin Pistons before he can retreat.",
  Leo: "When the stance dips under electric, stop chasing with highs. Catch the exit with a fast mid or low parry the known ender.",
  Leroy:
    "Dash into guard to bait the parry. Take the electric on a visible upright miss. A late sweep opens the slower rising launch.",
  Lidia:
    "Shorten the wavedash when she can enter stance. Mid-check the transition only if the earlier hit left a real gap.",
  Lili: "Use the rising homing mid from a dash once she starts walking. Avoid throwing consecutive linear electrics from the same distance.",
  "Miary Zo":
    "Check the landing with one jab. If the last swing goes overhead, launch from crouch instead of standing up for electric.",
  Nina: "Stand through the mid variation. A quick duck into Twin Pistons rewards a clear high, but guard again if she stops short.",
  Paul: "Measure Deathfist pushback before committing to a punish. Dash electric is for the miss. A close block and a tip block need separate tests.",
  Raven:
    "Delay the electric until his body is in front again. Use the quick mid when he finishes a transition facing away.",
  Reina:
    "Realign before electric after stepping the advancing punch. Use a small mid to test the spin if the whiff was too short.",
  "Roger Jr.":
    "Do not default to a high against a low stance. Use the mid Heat punish on hopkick block. Launch a ducked throw from crouch.",
  Shaheen:
    "Separate slide float from crouch recovery. Use one rising kick for the slide, Twin Pistons on a grounded −13 low.",
  Steve:
    "Keep the approach short. When he shifts into a sway, wait for the exit before using the homing mid. Duck confirmed highs for Twin Pistons.",
  Victor:
    "Check the second cut with df+4 if you read a stop. On a forced crouch block, use Twin Pistons before attempting a standing electric.",
  Xiaoyu:
    "Test the grounded pedal against the low stance from outside its reach. An electric over Phoenix gives her a full whiff punish.",
  Yoshimitsu:
    "Cancel the dash and let Flash miss before committing. Jab pressure and automatic repeats after an electric can feed his timing.",
  Zafina:
    "Switch from electric to a low-reaching mid when she crawls. Stay outside the stance sweep and launch a large low stagger.",
};
