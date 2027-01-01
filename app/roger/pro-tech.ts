import { s, sources, type Step } from "./routes";

type Source = [name: string, url: string];
const move = (input: string): Source => [
  "Wavu · " + input,
  "https://wavu.wiki/t/Roger_Jr._movelist#Roger_Jr.-" + input,
];
const notes: Source = ["alriw · routes", sources.field];
const stances: Source = [
  "Doctor · stances",
  "https://jusful-doctor.com/tekken8-roger-practice1/",
];
const neutral: Source = [
  "Newkyu · neutral",
  "https://newkyu.blog.jp/archives/1086825186.html",
];

export type Situation = {
  when: string;
  result: string;
  steps: Step[];
  play: string;
  risk: string;
  route?: string;
};

export type Technique = {
  id: string;
  name: string;
  title: string;
  cue: string;
  question: string;
  options: Situation[];
  drill: string;
  sources: Source[];
};

const head = [s("uf+2", "Blocked · +5"), s("b+1+2", "Immediate · i15")];
const rocket = [s("2,1", "Hit · +9 ROC"), s("ROC.3", "Low hits · +6")];
const climb = s("f+1+3", "Throw lands · +13");
const step = s("f,n,d,df", "Nature Step");
const charge = s("ws3,3*", "Hold second kick");
const wall = [
  s("uf+3", "Dash in"),
  s("f+2", "Hit high", "W!"),
  s("2", "Wall jab"),
  s("b+2,1,1+2", "Delay last hit"),
];

export const techniques: Technique[] = [
  {
    id: "wall-swap",
    name: "Throw break swap",
    title: "Escape the wall on a throw break",
    cue: "Uluru Hurricane Bomb switches sides when they break it with 2. That changes which throw you want in the corner.",
    question: "Pick your position",
    options: [
      {
        when: "Behind Roger",
        result: "2 break · swap sides",
        steps: [s("f+2+3", "Uluru · i14")],
        play: "If they always break with 2, let them. The break puts them in your corner. If they miss the break, take the throw damage and check the floor.",
        risk: "You’re −3 after the break. Turn with the camera and guard. A duck evades the throw entirely.",
        route: "throw",
      },
      {
        when: "Behind them",
        result: "Blue spark · 70 at wall",
        steps: [s("f,b,db,d,df,F+1", "Swing · 1 break")],
        play: "Face the wall. Roger throws forward, so line them up between you and the wall. The full motion gives the 70-damage wall impact. The shortcut f+1+4 gives 65 there.",
        risk: "They can still break with 1. A broken Uluru here would give up your wall position.",
      },
      {
        when: "Roger in Rocket",
        result: "1 break · shortcut",
        steps: [s("2,1", "Hit · +9 ROC"), s("ROC.1+3", "Swing from Rocket")],
        play: "At their wall, use 1+3 directly in Rocket for Whirling Punishment. The same buttons from standing give your generic throw. Switch to ROC.2+4 for the 2 break when the floor matters.",
        risk: "The stance shortcut has no blue-spark bonus. If they’re ducking the grab on sight, check them with ROC.3+4.",
      },
    ],
    drill:
      "Put Roger against a flat wall. Record a 2 break, then repeat with no break. Watch the side switch on the escape. Reverse positions and compare the two swing inputs.",
    sources: [move("f+2+3"), move("f+1+4"), neutral],
  },
  {
    id: "tail",
    name: "Beat low parry",
    title: "Give their low parry a tail",
    cue: "Roger’s tail counts as a weapon. A timed down-forward can parry a normal low kick, but it won’t take these lows.",
    question: "Which opening do you have?",
    options: [
      {
        when: "Standing",
        result: "i16 · high crush",
        steps: [s("d+3", "Tail Mopping")],
        play: "When they tap down-forward to catch a quick low, use the tail instead of d+4. You get a small hit and can slip under a high.",
        risk: "Normal hit leaves you at −1 in crouch. They can still low block for a −14 punish.",
      },
      {
        when: "In crouch",
        result: "CH · +13 AST",
        steps: [s("hFC.3", "Tail Brush"), s("AST.1", "Only on CH")],
        play: "Use the long tail low when they fish for a parry. A counter hit puts you airborne. Take the fast mid against a challenge or an early duck.",
        risk: "Normal hit gives +6 on the ground. The mid is a stance decision after a counter hit. Low block costs you −14.",
      },
      {
        when: "Heat active",
        result: "On hit · +10 BOB",
        steps: [
          s("H.d+3+4", "Tail sweep", "Heat only"),
          s("BOB.2", "Read a duck", "T!"),
        ],
        play: "If they try to low parry the sweep, take Bobbin. Watch for the second crouch as they try to duck the unblockable. The mid launches that read.",
        risk: "The sweep costs Heat and is −14 on guard. They can armour through the slower Bobbin mid.",
        route: "bob",
      },
    ],
    drill:
      "Defend against a recording of d+4, then d+3. Time down-forward separately for each impact. Swap to down-back and punish the blocked tail.",
    sources: [
      move("d+3"),
      move("hFC.3"),
      move("H.d+3+4"),
      ["Wavu · low parry", "https://wavu.wiki/t/Parry#Low_parry"],
    ],
  },
  {
    id: "trade",
    name: "Trade into hopkick",
    title: "Look at Roger’s life bar before you launch",
    cue: "At +5, the i15 headbutt meets an immediate i10 jab on the same frame. Taking a light hit can let Roger recover early enough to upgrade the follow-up.",
    question: "What happened to the headbutt?",
    options: [
      {
        when: "Light jab trade",
        result: "Trade only · i15 launch",
        steps: [...head, s("uf+4", "Both take damage")],
        play: "Look for both life bars moving together. When a light jab cuts Roger’s recovery short, hopkick while they’re still in the headbutt stun.",
        risk: "This depends on the hit you traded with and the distance. A heavy trade or a tip-range clash can lose the pickup.",
        route: "hop",
      },
      {
        when: "Clean counter hit",
        result: "+14c · i14 punish",
        steps: [...head, s("b+2,4", "Space Walk")],
        play: "Only their life bar moved and you saw the counter-hit stun. Use the mid pair while they’re forced into crouch. Take Heat if available.",
        risk: "A hopkick is one frame late on the clean stun. On a normal headbutt hit you have +6c instead.",
        route: "chhead",
      },
      {
        when: "They block",
        result: "+1 · forced crouch",
        steps: [...head],
        play: "Stop after the headbutt. Watch their rising response before trying to take another turn. A little space here can make their short reply whiff.",
        risk: "A repeat headbutt can fall short. The +1 on block won’t protect a second i15 mid from a fast button.",
      },
    ],
    drill:
      "At point blank, record guard into immediate jab, then guard into a slower attack. Randomise them. Leave forced CH off and set guard after hit so a late hopkick gets blocked.",
    sources: [notes, move("b+1+2"), move("uf+2")],
  },
  {
    id: "back-turn",
    name: "Back-turn cancel",
    title: "Cut the spin short with back",
    cue: "Hold back after either pair of punches. Roger finishes back turned, changing the first pair from −12 to −3 on block and from −8 to +1 on hit.",
    question: "Where did you stop?",
    options: [
      {
        when: "First pair hits",
        result: "+1 BT · i8 jab",
        steps: [s("d+1+2~B", "Hold back"), s("BT.1", "Check a button")],
        play: "Use the back jab to check a standing opponent who expects the usual minus frames. It reaches them before an immediate i10 jab at close range.",
        risk: "The jab is high and the choice is a read. Their crouch beats it. Don’t treat the back-turn cancel as a guaranteed follow-up.",
      },
      {
        when: "First pair blocked",
        result: "−3 BT · jab loses",
        steps: [s("d+1+2~B", "Exit after two hits")],
        play: "Take the smaller disadvantage and turn to defend. Your i8 back jab now arrives on their frame 11, so a buffered i10 jab beats it.",
        risk: "Back turned at −3 still carries risk. Test your turn against their fastest mid and jab before you rely on the exit.",
      },
      {
        when: "After four hits",
        result: "−3 guard / +1 hit",
        steps: [s("d+1+2,1+2~B", "Hold back on pair 2")],
        play: "The second pair has the same back-turn exit. This saves eight frames on block compared with stopping at −11 facing forward.",
        risk: "All four punches are high. The final mid is −13 on guard and needs a counter hit on hit four to combo.",
      },
    ],
    drill:
      "Switch on frame display. Stop after two hits with and without back. Repeat after four, then have the dummy jab after hit and after guard to see the timing reverse.",
    sources: [move("d+1+2"), move("d+1+2,1+2"), move("BT.1")],
  },
  {
    id: "fuzzy",
    name: "Catch a fuzzy duck",
    title: "Hit the gap between mid and throw",
    cue: "A defender can stand for the i18 Astronauts mid and duck for the i22 throw. The i21 mid targets the moment they change guard.",
    question: "How are they defending at +13?",
    options: [
      {
        when: "Stand, then duck",
        result: "i21 · +3 on guard",
        steps: [
          climb,
          s("AST.3", "Late mid"),
          s("f,n,d,df+1", "Close wall knockdown"),
        ],
        play: "Watch for a brief crouch just before the grab would land. Cosmo Fluff hits a defender who ducks early. If it knocks them down close to the wall, chase with the Nature Step upper.",
        risk: "A precise late duck can still guard this mid. Skip the upper in open space or on block.",
      },
      {
        when: "Jab or sidestep",
        result: "i18 · 5f gap",
        steps: [climb, s("AST.1", "Immediate mid")],
        play: "At +13 the fast mid arrives before a normal jab. It can also catch movement this early, so you can cover a duck and a step with one choice.",
        risk: "The mid has no homing property. A blocked b+3+4 only gives +5 and leaves room for them to jab you out of the air.",
      },
      {
        when: "Stay standing",
        result: "i22 · unbreakable high",
        steps: [climb, s("AST.3+4", "Throw the guard")],
        play: "After they’ve stopped switching guard, use Space Slam. The first grab did zero damage. This second one is where you cash in.",
        risk: "They can duck or step the grab. If you see them switch low again, use the mid timing.",
      },
    ],
    drill:
      "Record a defender who blocks AST.1 and ducks AST.3+4 from the same climb. Replay against AST.3. Move the duck one frame later to see when the mid stops catching it.",
    sources: [stances, move("AST.3"), notes],
  },
  {
    id: "rocket-loop",
    name: "Rocket re-entry",
    title: "Turn the Rocket low into another entry",
    cue: "On hit the low gives +6. An immediate i15 df+2 reaches them on frame nine and tracks better to the defender’s left than to their right.",
    question: "What follows the low?",
    options: [
      {
        when: "Jab or step left",
        result: "9f gap · CH launch",
        steps: [
          ...rocket,
          s("df+2", "Check their left"),
          s("ROC.1+2,1+2", "CH only", "T!"),
        ],
        play: "Beat the jab and watch for the counter hit. On a normal hit, you’re back at +9 in Rocket. Use the low again only once they’ve shown respect.",
        risk: "The left tracking is directional. A right step, spacing or armour can change the result. On block df+2 leaves you at −7 outside stance.",
        route: "chdf",
      },
      {
        when: "Step right",
        result: "Homing mid · −8",
        steps: [...rocket, s("df+3", "Cover both sides")],
        play: "If they routinely step to their right after the low, take the single homing mid. A single hit gives +2 and lets you check their next move.",
        risk: "At i19 this leaves a 13-frame gap. The jab that lost to df+2 wins here. Use it on a movement read.",
      },
      {
        when: "Low blocked",
        result: "−11 · stop",
        steps: [s("2,1", "Hit · +9 ROC"), s("ROC.3", "They low block")],
        play: "Drop the loop. On the next entry, use the fast hip attack if you expect them to stay crouched for the low.",
        risk: "They have a rising kick punish. Trying to buffer another df+2 gives away your next decision.",
      },
    ],
    drill:
      "Record jab, sidestep left and sidestep right after the low connects. Randomise the recordings. Compare the single homing mid with df+2 against your actual matchup.",
    sources: [
      stances,
      [
        "Doctor · tracking",
        "https://jusful-doctor.com/tekken8-roger-knowledge/",
      ],
      move("df+2"),
    ],
  },
  {
    id: "nature-step",
    name: "Nature Step timing",
    title: "One diagonal separates the low from the mid",
    cue: "During Nature Step, hold down-forward through the kick for Tail Brush. Release into the rise and the same button gives ws3.",
    question: "What are you trying to draw?",
    options: [
      {
        when: "Standing guard",
        result: "Hold ↘ · +6 on hit",
        steps: [step, s("hFC.3", "Keep ↘ held + 3")],
        play: "Press 3 while you’re still holding the diagonal. The step puts the tail low in reach from farther out. Watch for the Astronauts transition on counter hit.",
        risk: "If the rising kick comes out, you released early. Tail Brush is −14 on block, so check whether they’re already crouching.",
      },
      {
        when: "Crouch block",
        result: "Mid · +7 ROC on guard",
        steps: [
          step,
          s("hFC.1+2", "Press both punches"),
          s("ROC.3+4", "Close hit only"),
        ],
        play: "Use the same approach, then press 1+2 for Kangaroo Attack. Take the hip on a close knockdown. At the very tip the mid can connect while the hip still falls short.",
        risk: "They can step the approach. On guard you’re at +7, so the i18 Rocket low leaves an 11-frame gap. A jab beats it.",
        route: "fc",
      },
      {
        when: "Jab after guard",
        result: "Hold back · +3 standing",
        steps: [
          step,
          s("hFC.1+2~B", "Cancel Rocket"),
          s("1", "Check in range"),
        ],
        play: "Hold back as they block the mid. You give up four frames to return to standing. Use the fast check if you’re close, or wait and let a short reply miss.",
        risk: "The cancel changes your options on block. A high check can lose to a crouching reply or whiff after pushback.",
      },
    ],
    drill:
      "Turn on command history. Alternate holding and releasing the diagonal for 3. Then mark the farthest distance where the mid still hits and test whether the hip connects there.",
    sources: [
      neutral,
      stances,
      move("hFC.1+2"),
      ["Newkyu · Rocket", sources.rocket],
    ],
  },
  {
    id: "charge",
    name: "Charged stomp",
    title: "Change the second kick from high to mid",
    cue: "Charging the second kick flips the hit level and the block situation. The charged version only combos if the first kick counter-hits.",
    question: "Which contact are you playing for?",
    options: [
      {
        when: "Normal punish",
        result: "Tap · mid, high",
        steps: [s("ws3,3", "Tap twice")],
        play: "The quick high combos from a normal first hit. Take +3. If the initial mid gets blocked, a defender looking for the second kick can duck it.",
        risk: "The −3 block value assumes they guard the high. Stopping after the first kick is −17.",
      },
      {
        when: "They duck hit two",
        result: "Hold · +7, forced crouch",
        steps: [charge, s("df+2", "After guard · 8f gap")],
        play: "Hold the second 3 when they duck the high. If they block the charged mid, check a quick rising button with df+2. Confirm the counter hit before you start the Rocket juggle.",
        risk: "Charging opens a gap before the second kick. They can interrupt the charge. The +7 applies only once they’ve guarded it.",
        route: "chdf",
      },
      {
        when: "First hit counters",
        result: "Intact floor · 60 damage",
        steps: [charge, s("uf+3+4", "Chase the knockdown")],
        play: "If the first kick counter-hits while you’re already charging the second, finish with the jumping stomp on solid ground.",
        risk: "The charged kick can break a floor. Look down before you commit to the ground follow-up.",
      },
    ],
    drill:
      "Record a duck after the opening mid. Run tap and hold against it. Then add a jab during the charge and check how late they can challenge.",
    sources: [move("ws3,3"), move("ws3,3*"), notes],
  },
  {
    id: "heat",
    name: "Last sliver of Heat",
    title: "Finish the string after the bar empties",
    cue: "If the second hit spends the last of your Heat, the third input is still available. Make the decision before you watch the bar disappear.",
    question: "What have you seen?",
    options: [
      {
        when: "A clear punish",
        result: "i13 · all three connect",
        steps: [s("H.f+2,1,2", "Finish on time", "Heat only")],
        play: "Use the full high string on a standing −13 punish in range. Keep the rhythm even when hit two drains the gauge. Look for the wall splat on hit three.",
        risk: "You must start in Heat. On block the first two jail, but a defender can duck the last high and launch.",
      },
      {
        when: "They duck the last high",
        result: "Mid · −9 on block",
        steps: [s("H.f+2,1,df+2", "Change hit three", "T!")],
        play: "Use down-forward with the last punch to catch the duck. The mid spends Tornado on hit, so go straight to the spin pickup.",
        risk: "Choose this on a read. Even if both opening hits connect, the mid can be blocked.",
        route: "rush",
      },
      {
        when: "Already in Rocket",
        result: "Heat · stance input",
        steps: [
          s("2,1", "Hit · +9 ROC"),
          s("H.ROC.2,1,2", "Start with 2", "Heat only"),
        ],
        play: "Rocket has its own version of the Heat string. Press 2 directly from stance, then 1,2. The opening high is your +3-on-guard Rocket punch if you stop there.",
        risk: "The +9 entry is pressure. They can duck the opening high, and the last high is still a separate duck point.",
      },
    ],
    drill:
      "Turn infinite Heat off. Start the high string just before expiry. Check for zero on hit two and a third hit on the combo counter. Repeat against guard into duck.",
    sources: [
      ["Newkyu · Heat", sources.heat],
      move("H.f+2,1,2"),
      move("H.f+2,1,df+2"),
    ],
  },
  {
    id: "reversal",
    name: "Reversal bait",
    title: "Challenge a reversal with Roger’s chest",
    cue: "Asuka and Nina can turn a predictable punch against you. Tasmanian Express hits with Roger’s chest and slips past their standard limb reversals.",
    question: "What did they do in Heat?",
    options: [
      {
        when: "Reversal or high",
        result: "Armour from frame 6",
        steps: [
          s("H.f+3+4", "Chest attack", "Heat only"),
          s("BOB.1", "On hit vs standing"),
          s("f,n,d,df+1", "Chase the high"),
        ],
        play: "Use the armoured mid on the reversal read. If it hits, Bobbin starts at +10. Take the unblockable against a standing response and chase the knockdown with the full upper.",
        risk: "Lows and throws beat the armour. The follow-up high is duckable. Don’t extend this reversal read to every special parry.",
        route: "bobhigh",
      },
      {
        when: "Duck after impact",
        result: "On hit · +10 BOB",
        steps: [
          s("H.f+3+4", "Chest connects", "Heat only"),
          s("BOB.2", "Catch the duck", "T!"),
        ],
        play: "The launcher hits their crouch. At +10 its i17 startup leaves a seven-frame gap. It beats a jab, but armour can become active in time.",
        risk: "The mid leaves you neutral on guard. Resist the urge to treat that block like another +10 entry.",
        route: "bob",
      },
      {
        when: "They block the chest",
        result: "0 · no stance",
        steps: [s("H.f+3+4", "Blocked", "Heat only")],
        play: "Check the distance. At neutral with pushback, let their short retaliation miss and look for a whiff punish.",
        risk: "You only get Bobbin on a hit. Pressing 1 here gives a standing jab that can fall short.",
      },
    ],
    drill:
      "Record Asuka’s reversal after a blocked jab. Test a second jab, then the chest attack. Replace the reversal with guard and check that you stay standing.",
    sources: [move("H.f+3+4"), ["Newkyu · Heat", sources.heat]],
  },
  {
    id: "ortiz",
    name: "Ortiz Farm wall",
    title: "Turn the floor break into a high splat",
    cue: "On Ortiz Farm, check the wall line as you fall. Spend Tornado on the kick string to reach the wall with enough height for a jab.",
    question: "What broke the floor?",
    options: [
      {
        when: "Heat Smash",
        result: "Aligned wall · 103 damage",
        steps: [
          s("H.2+3", "On hit", "Floor break"),
          s("uf+3", "Dash on landing"),
          s("f+4,3,3", "Kick string", "T!"),
          ...wall,
        ],
        play: "Dash for the first spin after Smash. Dash again out of Tornado and hit f+2 high on the wall. Add the single jab while their feet are still up.",
        risk: "If f+2 splats low, skip the jab. The listed total needs the right distance, height and angle.",
        route: "smash",
      },
      {
        when: "Floor throw",
        result: "Aligned wall · 92 damage",
        steps: [
          s("f+2+3", "Uluru", "Floor break"),
          s("uf+3", "Straight on landing"),
          s("f+4,3,3", "Kick string", "T!"),
          ...wall,
        ],
        play: "After the floor throw, take the first spin without the Smash dash. Save the dash for after the flip. Delay the final double punch as they slide.",
        risk: "Check the wall before the kick string. A sideways fall can leave the finishing punch out of line.",
        route: "throw",
      },
      {
        when: "Throw, no wall line",
        result: "Open floor · 80 damage",
        steps: [
          s("f+2+3", "Uluru", "Floor break"),
          s("uf+3", "On landing"),
          s("df+4", "One kick"),
          s("df+2", "Rocket"),
          s("ROC.1+2,1+2", "Flurry", "T!"),
          s("uf+3", "Dash in"),
          s("f+2", "Finish"),
        ],
        play: "When the wall is too far away, use the single tail kick into Rocket. Flip with the flurry and finish in the open.",
        risk: "This branch starts from a throw. The open-floor Smash pickup starts with a dash into standing 4.",
        route: "smash",
      },
    ],
    drill:
      "Reset on Ortiz Farm with a wall straight ahead. Repeat from an angle. Track the height of f+2 and drop the jab as soon as their feet slide below it.",
    sources: [notes, move("f+2+3"), move("H.2+3")],
  },
];
