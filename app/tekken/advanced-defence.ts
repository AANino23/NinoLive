import { plans, type Fighter } from "../bryan/defence-plans";
import { blockWindow, type Move, type Window } from "../bryan/defence";
import type { DefenceKit } from "../bryan/punishment";
import { CHARACTER_PROFILES } from "./punishment-data";

type Player = "feng" | "lars";
function answer(id: Player, m: Move): Window | null {
  const w = blockWindow(m);
  if (!w) return null;
  const { frames: f, crouch } = w;
  const take = (input: string, note: string) => ({ ...w, input, note });
  if (crouch && f === 10)
    return take("FC.d+1", "Stay down and take a crouching jab if close.");
  if (m.crouches) {
    if (crouch && id === "feng" && f >= 13 && f < 15)
      return take(
        "ws1,2",
        "The second mid avoids a high whiff against a low recovery.",
      );
    if (!crouch && f <= 12)
      return id === "feng" && f === 12
        ? take("b+4", "Single mid. Leave off the high against a low recovery.")
        : take("d+1", "The high can miss. Check jab range before committing.");
  }
  const profile = CHARACTER_PROFILES[id];
  const row = (crouch ? profile.crouchLadder : profile.ladder).findLast(
    (x) => Number(x.frames.slice(1)) <= f,
  );
  if (!row) return null;
  return take(
    row.move,
    (m.pushback ? "Pushback can put this out of range. " : "") +
      (row.note ?? ""),
  );
}

// Each recording keeps the opponent’s cue, movement and second branch.
// Choose the response by the actual window or the kind of whiff, then
// specialise the timing where reach, hit height or a stance changes it.
type Read = DefenceKit["plans"][Fighter][number];
type Slot = [
  reply: string,
  alternative?: string,
  timing?: string,
  change?: string,
];
function readings(id: Player) {
  const feng = id === "feng";
  const punish = (f: number, low = false) =>
    answer(id, { block: "-" + f, hitLevel: low ? "l" : "m" } as Move)!.input;
  const jab = punish(10),
    pair = punish(12),
    shoulder = punish(13),
    bolt = punish(14),
    launch = punish(15),
    rise = punish(15, true),
    low = punish(13, true);
  const mid = feng ? "b+4" : "df+1";
  const fourteen = feng
    ? "Take the shoulder at −14. Save the hopkick for −15."
    : "Buffer forward and neutral, then back with 2. Finish Blue Bolt with 1. Use the shoulder if the launch timing is uncertain.";
  const lowNote = feng
    ? "Use ws1,3 for Heat. Choose ws1,2 if the high will miss."
    : "Use the two rising mids. At −15 switch to ws1.";
  const bears: Record<string, Slot> = {
    "1,1,1": [
      launch,
      undefined,
      "Wait for the third paw. Buffer the launch on the final block at −16. Challenging after one risks eating the full string.",
    ],
    "HBS.b+1+2,1+2": [
      rise,
      launch,
      undefined,
      "Stand for the mid and launch if you block it close at −15.",
    ],
    "b+2,1": [rise],
    "db+1,2**": [
      "whiff",
      shoulder,
      undefined,
      "The early release clips a late step. Block and take the shoulder in range.",
    ],
    "f,f,F+1+2": ["guard", launch],
  };
  const slots: Record<Fighter, Record<string, Slot>> = {
    Alisa: {
      "DES.d+1": ["whiff"],
      "3,2": [rise, pair],
      "1,1": [rise, jab],
      "b+3+4": [
        launch,
        feng ? "f+3,4" : launch,
        undefined,
        "Wait for both kicks. The second gives a long recovery, so dash in first if the pushback puts her out of reach.",
      ],
    },
    Anna: {
      "HAM.2,2": [
        "whiff",
        undefined,
        "Walk right before the hammer starts. On a close block of both hits you have 14 frames. " +
          fourteen,
      ],
      "db+3+4,4": [
        rise,
        bolt,
        undefined,
        "Stand for the two mids. " + fourteen,
      ],
      "CJM.d+3,3": [rise],
    },
    "Armor King": {
      "f,F+3": ["whiff"],
      "df+2,1": [rise, pair],
      "b+1,2": [pair],
    },
    Asuka: {
      "f+4": ["whiff"],
      "df+1,2": [rise, pair],
      "b+4,2,3": [launch],
      "d+1+2": ["whiff"],
    },
    Azucena: {
      "f,f,F+3,2": [
        "whiff",
        low,
        undefined,
        "Block the low at −14. " + lowNote,
      ],
      "4,1": [rise, jab],
      "df+1,4,1": ["whiff"],
    },
    Bob: {
      "b+2,2": [rise],
      "f,n,d,DF+4": [
        rise,
        jab,
        undefined,
        "Guard both mids for the i10 punish.",
      ],
      "d+4,3": [rise],
      "f,F+4": [
        "guard",
        "ws4",
        undefined,
        "Block the smaller low and take the rising kick.",
      ],
    },
    Bryan: {
      "1": ["whiff"],
      "1+2,1": [
        rise,
        bolt,
        undefined,
        "Stay up for the mid that splats. " + fourteen,
      ],
      "df+2,3": [shoulder, rise],
      "qcb+3": [
        low,
        rise,
        "Block the hatchet at −13. " +
          lowNote +
          " On hit he has +5. Respect the elbow.",
      ],
    },
    Claudio: {
      "f,f,F+2": [rise, shoulder],
      "ws1,1": [rise],
      "uf+4": [
        "whiff",
        undefined,
        "Step left early. With the wall cutting off the step, block and take the shoulder at −13.",
      ],
    },
    Clive: {
      "f+2,1": [rise, shoulder],
      "2,2,2": [jab, "1"],
      "f+3": [
        bolt,
        rise,
        "Stop after one poke and guard the panic swing. " + fourteen,
      ],
    },
    "Devil Jin": {
      "b,f+2,1,2": ["whiff", shoulder],
      "df+1,2": [
        rise,
        shoulder,
        "Block the opening mid and crouch under the high. Launch as his fist passes overhead.",
      ],
      "f,n,d,DF+4": [rise],
    },
    Dragunov: {
      "f,f,F+2": [
        "whiff",
        low,
        "Walk left before his arm comes down. Confirm he has passed you before swinging. On block he keeps advantage.",
        "The low catches the walk. Crouch block at −13. " + lowNote,
      ],
      "b+4,2,1": [rise],
      "f+3,1+2": ["1", jab],
      "df+1,4": [rise],
      "2,1": ["whiff"],
    },
    Eddy: {
      "4,4": ["whiff", mid],
      "1,2,3": [rise],
      "RLX.4,3": [
        shoulder,
        launch,
        "Hold both kicks, then take the i13 shoulder. A jab can pass over Relax.",
        "Guard the single launcher. Use the close launch only if he recovers in reach.",
      ],
    },
    Fahkumram: {
      "3+4": ["whiff"],
      "3,1": [rise, pair],
      "df+1,4": [rise, shoulder],
    },
    Feng: { "df+1": ["whiff"], "b+4,2": [rise, jab], "1,3": [rise, rise] },
    Heihachi: {
      "df+1:2*": ["whiff", rise],
      "1,b+2,4": ["1", low],
      "FUJ.2": ["whiff"],
    },
    Hwoarang: {
      "d+3,4": [
        "ws4",
        launch,
        undefined,
        "His long mid catches ducking. On block, check the distance before launching at −19.",
      ],
      "RFS.2": [
        "whiff",
        jab,
        undefined,
        "Reverse the walk for left flamingo. Guard both mids for the i10 punish.",
      ],
      "ws2,3": [rise, pair],
      "RFS.d+4,3,4": [rise],
    },
    "Jack-8": {
      "df+2": [
        "whiff",
        feng ? "f+3,4" : launch,
        "Step right into guard before the arm extends. On a confirmed stop at −14, use " +
          bolt +
          ".",
        "Hold the extension. The second punch has a long recovery. Close the gap if needed.",
      ],
      "ws2,4": [
        rise,
        low,
        undefined,
        "The other mid forces crouch at −14. " + lowNote,
      ],
      "b+4,4": ["1", "ws4"],
    },
    Jin: {
      "1,2,3": ["whiff", launch],
      "2,1,4": [
        jab,
        "ws4",
        undefined,
        "When the leg turns over for the low, block and take the rising kick.",
      ],
      "d+2": [
        low,
        shoulder,
        "His low is −14. " + lowNote,
        "Guard the hopkick standing and take the i13 shoulder.",
      ],
      "df+2": ["1"],
    },
    Jun: {
      "b+2,1": ["whiff", shoulder],
      "1+4,3,1": [
        "1",
        "ws4",
        undefined,
        "Block the low instead and take the rising kick.",
      ],
      "b+3": [
        feng ? "df+3" : launch,
        "ws4",
        "Punish the single keepout kick only on a stop read. It gives at least 18 frames, but check the distance.",
      ],
    },
    Kazuya: {
      "f,F+3": ["whiff", rise],
      "1,1,2": [
        launch,
        undefined,
        "Guard all three. Buffer your standing launcher during the last punch. A pause after two can bait a late attempt.",
      ],
      "df+1,2": [rise],
      "f,n,d,df:2": ["whiff", pair],
    },
    King: {
      "f+2,1": [rise, launch],
      "f,hcf+1": ["1", "1+2"],
      "f,F+2": ["whiff"],
      "df+2,1": [rise],
    },
    Kuma: bears,
    Panda: bears,
    Kunimitsu: { "2,2": ["whiff"], "f+4": ["whiff"], "3,4": [rise] },
    Lars: {
      "db+1,3": [
        rise,
        "ws4",
        undefined,
        "If he stops at the first low, use the rising kick immediately.",
      ],
      "2,1": [
        "whiff",
        bolt,
        undefined,
        "Watch for a later Silent Entry armour swing. Guard it standing. " +
          fourteen,
      ],
      "db+4": [rise, launch],
    },
    Law: {
      ws4: ["whiff"],
      "UF+4,3": [
        "1",
        launch,
        undefined,
        "On the held flip stop, punish the crouching recovery with the mid launcher if close.",
      ],
      "4,3": [rise],
      "uf+1,3": [
        "parry",
        undefined,
        "Guard the punch and low parry the kick. On a low block you have 13 frames. " +
          lowNote,
      ],
    },
    Lee: { "df+4,4": [rise], "1,3:3:3": [launch], "1": ["whiff"] },
    Leo: {
      "b+1,4": ["whiff", jab],
      "uf+2,1": ["whiff", jab],
      "ws1,4,1": ["parry", "ws4"],
    },
    Leroy: {
      "2,1,2": [rise, jab],
      "df+1,1+2": [rise],
      "HRM.4": ["whiff", shoulder],
    },
    Lidia: {
      "f,f,F+1": ["whiff", jab],
      "f,F+2": ["guard", rise],
      "df+1": [
        "whiff",
        undefined,
        "Step right against the elbow poke in neutral. It covers your left. Block again before checking for the miss.",
      ],
    },
    Lili: {
      "df+3+4,3+4": ["1"],
      "d+2,2,3": [rise, shoulder],
      "d+3+4": [launch],
      "df+1": ["whiff"],
    },
    "Miary Zo": {
      "MOR.1,2": [rise, shoulder],
      "4,4": ["1", rise],
      "df+2": ["whiff", low],
    },
    Nina: {
      "d+4,1": [
        "ws4",
        rise,
        "Crouch through the jab. The fast rising kick checks a tight sidestep cancel. Use the rising launcher only on a long whiff.",
      ],
      "4,4,4": ["whiff"],
      "ub+1": [
        launch,
        undefined,
        "Pause after your first poke to bait the evasive jump. Block and launch at −16 if in reach.",
      ],
    },
    Paul: {
      "df+1~b": ["whiff", rise],
      "qcf+2": [
        "guard",
        undefined,
        "Check the pushback first. With Paul pinned and no separation, launch with " +
          launch +
          " at −17. At tip range, dash up behind guard.",
      ],
      "d+4": [rise, launch],
    },
    Raven: {
      "db+2": ["whiff"],
      "f,f,F+3": [
        "whiff",
        undefined,
        undefined,
        "The short dash into the rising counter-hit mid is safe. Take your turn with a check.",
      ],
      "db+2,1,1": [shoulder],
    },
    Reina: {
      "f,F+2": [
        "whiff",
        rise,
        "Step left before the punch connects, confirm the miss and check for the spin. A late launch can run into armour.",
      ],
      "1,2,3,4": ["d+1", jab],
      "b+1,1,3,3": [
        mid,
        jab,
        "Check after the first kick with your quick mid. If you waited, block the final kick and launch it instead.",
      ],
    },
    "Roger Jr.": {
      "AST.3+4": [rise],
      "f+1+4": ["1", "2"],
      "db+4": ["guard", rise],
      "df+3": [
        "guard",
        shoulder,
        undefined,
        "Guard the hopkick and punish with the i13 shoulder.",
      ],
    },
    Shaheen: {
      "d+3": ["d+1", pair],
      "f+2,4,4": ["parry", pair],
      "df+2": ["whiff", low],
    },
    Steve: { "2,1": ["d+1", jab], "df+1,2": [rise, jab], "df+1": ["whiff"] },
    Victor: {
      "df+3,4,2": ["1"],
      "IAI.1,2,2": [
        mid,
        undefined,
        "After two cuts, check with a quick mid to catch the stop or float the final attack. If you guard all three, launch from crouch.",
      ],
      "f,f,F+2": ["whiff"],
      "uf+1,1": [
        mid,
        undefined,
        "Use a quick mid against the stance cancel. A full block gives you 14 frames. " +
          fourteen,
      ],
    },
    Xiaoyu: {
      "H.f+2,1,2": [
        "whiff",
        shoulder,
        undefined,
        "The alternate kick catches the step. Guard it and take the shoulder.",
      ],
      "1,d+2,1+2": ["whiff"],
      "f,f,F+3": ["whiff", "parry"],
    },
    Yoshimitsu: { "3,1": [rise], "DGF.4": ["whiff"], "1+4": ["whiff", rise] },
    Zafina: {
      "df+1,4": [rise, pair],
      "SCR.3,3": [rise],
      "1+2,4,4": ["1", jab],
      "MNT.1": ["whiff"],
    },
  };
  return Object.fromEntries(
    (Object.keys(plans) as Fighter[]).map((f) => [
      f,
      plans[f].map((pattern) => {
        const [
          reply,
          alternative,
          timing = pattern.timing,
          change = pattern.change,
        ] = slots[f][pattern.move];
        return {
          ...pattern,
          reply,
          alternative,
          timing,
          change,
        } satisfies Read;
      }),
    ]),
  ) as DefenceKit["plans"];
}
export function defence(id: Player): DefenceKit {
  const feng = id === "feng";
  return {
    id,
    slug: id,
    player: feng ? "Feng" : "Lars",
    punish: (m) => answer(id, m),
    plans: readings(id),
    launch: feng
      ? {
          "uf+4": "hop",
          "df+3": "lift",
          "f+3,4": "climb",
          ws3: "rising",
          "FC.df+2": "monkey",
          "f+4~B": "turn",
          parry: "parry",
        }
      : { "f,n,b+2,1": "blue", "f+1+2": "ark", ws1: "rising", parry: "parry" },
    whiff: feng ? ["uf+4", "f+3,4"] : ["f+1+2", "b+3,4"],
    source: feng
      ? "https://tekkendocs.com/t8/feng/guide"
      : "https://wavu.wiki/t/Lars_punishers",
    extra: feng
      ? [
          [
            "1,2,2",
            "i10 · damage",
            "Hold back on the third punch for back turn at +5. Use 1,3 to stay facing forward and close.",
          ],
          [
            "ws1,2",
            "i13 · low recovery",
            "Both hits are mid. You give up the Heat entry when the high would miss.",
          ],
          [
            "df+4,3",
            "i15 · short hopkick",
            "Longer reach into a high wall splat. Check their recovery height.",
          ],
          [
            "f+4~B",
            "i18 · tall recovery",
            "High launcher. For a back-turn pickup, hold back before the kick finishes.",
          ],
          [
            "f+3,4",
            "i21 · long miss",
            "Both kicks must reach. A blocked second kick gives up a launch.",
          ],
        ]
      : [
          [
            "f+2,1",
            "i12 · stay close",
            "High pair into Silent Entry at +6. Hold back to return to neutral at +5.",
          ],
          [
            "df+1",
            "i13 · check",
            "Mid for a crouching recovery if the shoulder would be too risky. Stop after one on a late read.",
          ],
          [
            "b+3,4",
            "i17 · distant miss",
            "The advancing knee reaches farther than Ark Blast. Confirm a standing recovery for the high.",
          ],
          [
            "ws2",
            "i13 · stance pressure",
            "Hold forward for Silent Entry at +6 on hit. A blocked transition is −5.",
          ],
          [
            "FC.df+2",
            "i15 · slide pickup",
            "Use Power Spike when a blocked slide leaves them airborne. A regular standing target needs a counter hit for this launch.",
          ],
        ],
  };
}
