import {
  plans as opponentPatterns,
  type Fighter,
} from "../bryan/defence-plans";
import { blockWindow, type Move, type Window } from "../bryan/defence";
import type { DefenceKit } from "../bryan/punishment";

export function rogerPunish(m: Move): Window | null {
  const w = blockWindow(m);
  if (!w) return null;
  const reply = (input: string, note: string) => ({ ...w, input, note });
  const f = w.frames;
  if (w.crouch) {
    if (f >= 15)
      return reply(
        "ws1",
        "Let go of down and launch. Press 4 in Astronauts to pick up.",
      );
    if (f === 14)
      return reply(
        "ws2,1",
        "Mid into high for the splat. Use ws2,2 if the high misses a low recovery.",
      );
    if (f >= 11)
      return reply(
        "ws4",
        "Take +5 on hit. Roger’s next rising punish starts at i14.",
      );
    return reply("hFC.1", "Stay low and take the crouching jab.");
  }
  if (f >= 18)
    return reply(
      "3+4",
      "Tail Launcher reaches farther. Use the faster hopkick if they recover close.",
    );
  if (f >= 15)
    return reply(
      "uf+4",
      "Buffer the hopkick at close range. Confirm the pickup height before pressing 4.",
    );
  if (f === 14)
    return reply(
      "b+2,4",
      "Mid, mid. Engage Heat or hold forward on the second hit for a short Heat Dash conversion.",
    );
  if (m.crouches)
    return f >= 13
      ? reply("3", "Single mid to beat crouching recovery. Take +8 on hit.")
      : reply(
          "d+1",
          "The standing jab can miss. Test the crouch jab at this range.",
        );
  return reply(
    "2,1",
    f === 13
      ? "Take +9 in Rocket. At a wall, f+2 can splat a standing opponent. In Heat, confirm the high string."
      : "Enter Rocket at +9 or hold back and stay standing at +6.",
  );
}

type Answer =
  | "guard"
  | "whiff"
  | "parry"
  | "1"
  | "2"
  | "1+2"
  | "3"
  | "2,1"
  | "ws1"
  | "ws4"
  | "ws2,1"
  | "ws2,2"
  | "uf+4"
  | "b+2,4"
  | "3+4"
  | "d+1"
  | "f+2"
  | "df+4,3";
type Response = {
  reply: Answer;
  alternative?: Answer;
  timing?: string;
  change?: string;
};
const bears: Record<string, Response> = {
  "1,1,1": {
    reply: "uf+4",
    timing:
      "Wait for all three paws. Launch the last punch at −16. Trying to punish the second leaves Roger open to a counter hit.",
  },
  "HBS.b+1+2,1+2": {
    reply: "ws1",
    alternative: "uf+4",
    change:
      "The mid beats crouching. If you stand and block it close, launch at −15.",
  },
  "b+2,1": { reply: "ws1" },
  "db+1,2**": {
    reply: "whiff",
    alternative: "2,1",
    change:
      "The early release catches the step. Block it, then take the Rocket entry.",
  },
  "f,f,F+1+2": { reply: "guard", alternative: "uf+4" },
};
// The attack, recognition cue and timing belong to the opponent. Give every
// recording an explicit Roger answer. Only reuse player-independent coaching.
const responses: Record<Fighter, Record<string, Response>> = {
  Alisa: {
    "DES.d+1": {
      reply: "whiff",
      timing:
        "Walk left before the low saw starts. If the wall stops you, guard every low hit and take ws4 at −13.",
    },
    "3,2": {
      reply: "ws1",
      alternative: "2,1",
      change:
        "If she delays the mid instead, stand guard and take Rocket at −12.",
    },
    "1,1": { reply: "ws1", alternative: "2,1" },
    "b+3+4": {
      reply: "uf+4",
      alternative: "3+4",
      timing:
        "Wait through the evasive kick. Launch it immediately if she lands close. Let her go if pushback carries her out of range.",
      change:
        "The longer double kick gives a bigger window. Test Tail Launcher for reach before committing.",
    },
  },
  Anna: {
    "HAM.2,2": {
      reply: "whiff",
      timing:
        "Walk right before the hammer starts. If both mids reach guard, punish at −14 with Space Walk.",
    },
    "db+3+4,4": {
      reply: "ws1",
      alternative: "b+2,4",
      change:
        "Stand through both hammer hits. At −14 take the mid Heat engager. The hopkick is too slow.",
    },
    "CJM.d+3,3": { reply: "ws1" },
  },
  "Armor King": {
    "f,F+3": { reply: "whiff" },
    "df+2,1": {
      reply: "ws1",
      alternative: "2,1",
      change:
        "The mid stop gives you −12. Take 2,1 early only if you read the stop.",
    },
    "b+1,2": {
      reply: "2,1",
      timing:
        "Wait for the second hit. Use 2,1 to enter Rocket against the plain −12 ender. Check for stance before committing.",
    },
  },
  Asuka: {
    "f+4": { reply: "whiff" },
    "df+1,2": {
      reply: "ws1",
      alternative: "2,1",
      change:
        "Guard the alternate mid kick and punish with 2,1. Move into Rocket on hit.",
    },
    "b+4,2,3": { reply: "uf+4" },
    "d+1+2": { reply: "whiff" },
  },
  Azucena: {
    "f,f,F+3,2": {
      reply: "whiff",
      alternative: "ws2,1",
      change:
        "Her advancing low clips the walk. Block it and take ws2,1 at −14. Use the mid finish if she stays low.",
    },
    "4,1": { reply: "ws1", alternative: "2,1" },
    "df+1,4,1": { reply: "whiff" },
  },
  Bob: {
    "b+2,2": { reply: "ws1" },
    "f,n,d,DF+4": { reply: "ws1", alternative: "2,1" },
    "d+4,3": { reply: "ws1" },
    "f,F+4": {
      reply: "guard",
      alternative: "ws4",
      change:
        "The small low only gives a rising kick. Take the +5 and check her next response.",
    },
  },
  Bryan: {
    "1": { reply: "whiff" },
    "1+2,1": {
      reply: "ws1",
      alternative: "b+2,4",
      change:
        "The second mid wall splats. Guard it to earn a −14 mid punish and Heat entry.",
    },
    "df+2,3": {
      reply: "2,1",
      alternative: "ws1",
      timing:
        "Take Rocket after blocking the kick. The elbow alone is safe. At the wall, f+2 can turn this −13 into a splat.",
    },
    "qcb+3": {
      reply: "ws4",
      alternative: "ws1",
      timing:
        "Block the hatchet and take ws4. On hit he is +5. Guard the elbow and wait out a second swing.",
    },
  },
  Claudio: {
    "f,f,F+2": {
      reply: "ws1",
      alternative: "2,1",
      change:
        "Stand through the hopkick. Punish with 2,1 in the open or f+2 at the wall.",
    },
    "ws1,1": { reply: "ws1" },
    "uf+4": {
      reply: "whiff",
      timing:
        "Step left early with space. If the wall closes that side, block the hopkick and punish with 2,1.",
    },
  },
  Clive: {
    "f+2,1": {
      reply: "ws1",
      alternative: "2,1",
      change:
        "Stand through the third mid and punish the completed string at −13.",
    },
    "2,2,2": { reply: "2,1", alternative: "1" },
    "f+3": {
      reply: "b+2,4",
      alternative: "ws1",
      timing:
        "Stop after the first poke. Guard the panic swing, then use both mids at −14 to engage Heat.",
    },
  },
  "Devil Jin": {
    "b,f+2,1,2": {
      reply: "whiff",
      alternative: "2,1",
      change:
        "The mid covers a left step. Block all four and use 2,1 in range.",
    },
    "df+1,2": {
      reply: "ws1",
      alternative: "2,1",
      timing:
        "Block the mid, then dip under the high punch. Begin ws1 as the fist passes overhead.",
      change:
        "The mid kick catches a duck. Guard both and enter Rocket with 2,1.",
    },
    "f,n,d,DF+4": { reply: "ws1" },
  },
  Dragunov: {
    "f,f,F+2": {
      reply: "whiff",
      alternative: "ws4",
      timing:
        "Walk left before the running punch comes down. Wait for the shoulder to go past you. If you block it, guard the next beat.",
      change:
        "His low checks the walk. Crouch block and take the quick rising kick. You have +5 on hit.",
    },
    "b+4,2,1": { reply: "ws1" },
    "f+3,1+2": { reply: "1", alternative: "2,1" },
    "df+1,4": { reply: "ws1" },
    "2,1": { reply: "whiff" },
  },
  Eddy: {
    "4,4": { reply: "whiff", alternative: "3" },
    "1,2,3": { reply: "ws1" },
    "RLX.4,3": {
      reply: "3",
      alternative: "uf+4",
      timing:
        "Guard both kicks and take the single i13 mid. Roger’s high jab can miss over Relax.",
      change:
        "Guard the standing launcher instead and use the hopkick if in reach.",
    },
  },
  Fahkumram: {
    "3+4": { reply: "whiff" },
    "3,1": {
      reply: "ws1",
      alternative: "2,1",
      change:
        "The mid kick can be charged or cancelled. Take 2,1 on a plain stop.",
    },
    "df+1,4": {
      reply: "ws1",
      alternative: "2,1",
      change: "The straight mid beats a duck. Block both hits and take Rocket.",
    },
  },
  Feng: {
    "df+1": { reply: "whiff" },
    "b+4,2": { reply: "ws1", alternative: "2,1" },
    "1,3": { reply: "ws1", alternative: "ws1" },
  },
  Heihachi: {
    "df+1:2*": { reply: "whiff", alternative: "ws1" },
    "1,b+2,4": {
      reply: "1",
      alternative: "ws4",
      change:
        "The second mid forces crouch. Block and take the rising kick at −13.",
    },
    "FUJ.2": { reply: "whiff" },
  },
  Hwoarang: {
    "d+3,4": {
      reply: "ws4",
      alternative: "3+4",
      change:
        "His long mid launcher beats crouching. Guard it and use Tail Launcher if the pushback leaves him in reach.",
    },
    "RFS.2": { reply: "whiff", alternative: "2,1" },
    "ws2,3": {
      reply: "ws1",
      alternative: "2,1",
      change: "The single rising mid is −12. Stand block and take 2,1.",
    },
    "RFS.d+4,3,4": { reply: "ws1" },
  },
  "Jack-8": {
    "df+2": {
      reply: "whiff",
      alternative: "3+4",
      timing:
        "Step right into guard. If he stops on the uppercut at −14, Space Walk fits. Check for the punch extension first.",
      change:
        "If he extends, let the punch finish. Use Tail Launcher during the long recovery.",
    },
    "ws2,4": {
      reply: "ws1",
      alternative: "ws2,1",
      change:
        "The alternate mid forces crouch at −14. Use ws2,1 for the wall splat.",
    },
    "b+4,4": { reply: "1", alternative: "ws4" },
  },
  Jin: {
    "1,2,3": { reply: "whiff", alternative: "uf+4" },
    "2,1,4": {
      reply: "2,1",
      alternative: "ws4",
      change: "Watch for the leg to change to a low. Block low and take ws4.",
    },
    "d+2": {
      reply: "ws2,1",
      alternative: "2,1",
      timing:
        "The low is −14 on block. Use the rising mid into high for a splat. The launcher is one frame too slow.",
      change:
        "Stand guard for the hopkick and take the Rocket entry. Favour f+2 with his back to the wall.",
    },
    "df+2": { reply: "1" },
  },
  Jun: {
    "b+2,1": {
      reply: "whiff",
      alternative: "2,1",
      change: "Stay standing through the third punch. Take 2,1 as it finishes.",
    },
    "1+4,3,1": {
      reply: "1",
      alternative: "ws4",
      change:
        "The other ending goes low. Block the kick and take the fast rising kick.",
    },
    "b+3": { reply: "3+4", alternative: "ws4" },
  },
  Kazuya: {
    "f,F+3": { reply: "whiff", alternative: "ws1" },
    "1,1,2": {
      reply: "uf+4",
      timing:
        "Guard the full flash punch string. Buffer the hopkick on the third hit. Use 4 immediately after the launch.",
    },
    "df+1,2": { reply: "ws1" },
    "f,n,d,df:2": {
      reply: "whiff",
      alternative: "2,1",
      change:
        "Guard the tracking mid if he checks your step. Take the Rocket entry at −12.",
    },
  },
  King: {
    "f+2,1": { reply: "ws1", alternative: "uf+4" },
    "f,hcf+1": { reply: "1", alternative: "1+2" },
    "f,F+2": { reply: "whiff" },
    "df+2,1": { reply: "ws1" },
  },
  Kuma: bears,
  Kunimitsu: {
    "2,2": { reply: "whiff" },
    "f+4": { reply: "whiff" },
    "3,4": { reply: "ws1" },
  },
  Lars: {
    "db+1,3": {
      reply: "ws1",
      alternative: "ws4",
      change: "On a confirmed single low, take the rising kick immediately.",
    },
    "2,1": { reply: "whiff", alternative: "b+2,4" },
    "db+4": { reply: "ws1", alternative: "uf+4" },
  },
  Law: {
    ws4: { reply: "whiff" },
    "UF+4,3": {
      reply: "1",
      alternative: "uf+4",
      change:
        "If he stops at the held flip, the mid hopkick catches a crouching recovery. Check the tap version separately.",
    },
    "4,3": { reply: "ws1" },
    "uf+1,3": {
      reply: "parry",
      timing:
        "Guard the punch and tap down-forward into the low kick. If you low block instead, use ws4.",
    },
  },
  Lee: {
    "1": { reply: "whiff" },
    "df+4,4": { reply: "ws1" },
    "1,3:3:3": { reply: "uf+4" },
  },
  Leo: {
    "b+1,4": { reply: "whiff", alternative: "2,1" },
    "uf+2,1": { reply: "whiff", alternative: "2,1" },
    "ws1,4,1": { reply: "parry", alternative: "ws4" },
  },
  Leroy: {
    "2,1,2": { reply: "ws1", alternative: "2,1" },
    "df+1,1+2": { reply: "ws1" },
    "HRM.4": {
      reply: "whiff",
      alternative: "2,1",
      change:
        "If the kick hits guard, wait for the extension. The completed string gives at least 13 frames for the punish.",
    },
  },
  Lidia: {
    "f,f,F+1": { reply: "whiff", alternative: "2,1" },
    "f,F+2": { reply: "guard", alternative: "ws1" },
    "df+1": {
      reply: "whiff",
      timing:
        "Step right early against the elbow in neutral. It catches a step to Roger’s left.",
    },
  },
  Lili: {
    "df+3+4,3+4": { reply: "1" },
    "d+2,2,3": {
      reply: "ws1",
      alternative: "2,1",
      change:
        "Guard the alternate mid. Use 2,1 and choose the next Rocket option based on her response.",
    },
    "d+3+4": { reply: "uf+4" },
    "df+1": { reply: "whiff" },
  },
  "Miary Zo": {
    "MOR.1,2": {
      reply: "ws1",
      alternative: "2,1",
      change:
        "The mid kick checks a crouch. Guard it and take the +9 Rocket entry.",
    },
    "4,4": { reply: "1", alternative: "ws1" },
    "df+2": { reply: "whiff", alternative: "ws2,1" },
  },
  Nina: {
    "d+4,1": {
      reply: "ws4",
      alternative: "ws1",
      timing:
        "Hold the low guard under the jab. Use the fast rising kick to catch her sidestep cancel. Save ws1 for a clear, long whiff.",
    },
    "4,4,4": { reply: "whiff" },
    "ub+1": {
      reply: "uf+4",
      timing:
        "Stop after a poke to bait the evasive launcher. Take the hopkick on a close block. At range, check the reach of Space Walk.",
    },
  },
  Panda: bears,
  Paul: {
    "df+1~b": { reply: "whiff", alternative: "ws1" },
    "qcf+2": {
      reply: "guard",
      timing:
        "Check the gap after blocking Deathfist. With Paul pinned, hopkick at −17. In open space test b+2,4 for reach. If both fall short, take the space.",
    },
    "d+4": { reply: "ws1", alternative: "uf+4" },
  },
  Raven: {
    "db+2": { reply: "whiff" },
    "f,f,F+3": {
      reply: "whiff",
      change:
        "The rising counter-hit mid is safe. Recover your turn with a short check.",
    },
    "db+2,1,1": { reply: "2,1" },
  },
  Reina: {
    "f,F+2": {
      reply: "whiff",
      alternative: "ws1",
      timing:
        "Step left before the punch connects. Check the spin before launching. A late hopkick can collide with stance armour.",
    },
    "1,2,3,4": { reply: "d+1", alternative: "2,1" },
    "b+1,1,3,3": { reply: "3", alternative: "2,1" },
  },
  "Roger Jr.": {
    "AST.3+4": { reply: "ws1" },
    "f+1+4": { reply: "1", alternative: "2" },
    "db+4": { reply: "guard", alternative: "ws1" },
    "df+3": {
      reply: "guard",
      alternative: "2,1",
      change:
        "The hopkick is −13. Use 2,1 up close or f+2 if the wall is behind them.",
    },
  },
  Shaheen: {
    "d+3": {
      reply: "d+1",
      alternative: "2,1",
      timing:
        "If he slides into Sneak on hit, test a down jab against the immediate attack. On a low block take ws2,1 at −14 if he stays in range.",
      change:
        "The mid beats the down jab. Wait and punish the blocked kick with 2,1.",
    },
    "f+2,4,4": {
      reply: "parry",
      alternative: "2,1",
      change:
        "The other high kick can be ducked too. On a standing block take the jab string.",
    },
    "df+2": { reply: "whiff", alternative: "ws2,1" },
  },
  Steve: {
    "2,1": { reply: "d+1", alternative: "2,1" },
    "df+1,2": { reply: "ws1", alternative: "2,1" },
    "df+1": { reply: "whiff" },
  },
  Victor: {
    "df+3,4,2": { reply: "1" },
    "IAI.1,2,2": {
      reply: "3",
      timing:
        "Take the single mid after blocking the second cut to check the stop or float the last swing. If you guard all three, use ws1 from forced crouch.",
    },
    "f,f,F+2": { reply: "whiff" },
    "uf+1,1": {
      reply: "3",
      timing:
        "Check the stance cancel with a single mid. Against the uncancelled swing, guard then use b+2,4 at −14.",
    },
  },
  Xiaoyu: {
    "H.f+2,1,2": {
      reply: "whiff",
      alternative: "2,1",
      change:
        "Guard the kick that covers the step. Use the fast jab string for pressure.",
    },
    "1,d+2,1+2": {
      reply: "whiff",
      timing:
        "Block the first two hits and step left into guard. If the final hit reaches your guard, punish with 2,1 in range.",
    },
    "f,f,F+3": { reply: "whiff", alternative: "parry" },
  },
  Yoshimitsu: {
    "3,1": { reply: "ws1" },
    "DGF.4": {
      reply: "whiff",
      change:
        "Step left if you expect the low. A crouch block gives you time for ws4.",
    },
    "1+4": { reply: "whiff", alternative: "ws1" },
  },
  Zafina: {
    "df+1,4": {
      reply: "ws1",
      alternative: "2,1",
      change:
        "Stay up for the mid continuation. Punish only after the final punch.",
    },
    "SCR.3,3": { reply: "ws1" },
    "1+2,4,4": { reply: "1", alternative: "2,1" },
    "MNT.1": { reply: "whiff" },
  },
};
export function getRogerReads(fighter: Fighter) {
  return opponentPatterns[fighter].map((pattern) => {
    const response = responses[fighter][pattern.move];
    return { ...pattern, alternative: undefined, ...response };
  });
}
export const rogerKit: DefenceKit = {
  id: "roger",
  slug: "roger-jr",
  player: "Roger",
  punish: rogerPunish,
  launch: { "uf+4": "hop", "3+4": "tail", ws1: "ws1", parry: "parry" },
  plans: Object.fromEntries(
    (Object.keys(responses) as Fighter[]).map((f) => [f, getRogerReads(f)]),
  ) as DefenceKit["plans"],
  whiff: ["uf+4", "3+4"],
  source: "https://newkyu.blog.jp/archives/1086829080.html",
  extra: [
    [
      "3",
      "i13 · crouching recovery",
      "Single mid for +8 when the high jab would miss.",
    ],
    [
      "f+2",
      "i13 · wall behind them",
      "Splat a standing target. Go straight to the wall conversion.",
    ],
    [
      "H.f+2,1,2",
      "i13 · Heat active",
      "Commit on a standing punish to cash out the full string. The last high is duckable on block.",
    ],
    [
      "ws2,2",
      "i14 · from crouch",
      "Mid finish for a low recovery. Use ws2,1 for a clean wall splat.",
    ],
    [
      "df+4,3",
      "i15 · whiff by the wall",
      "Mid into high for a direct splat when you need less carry. Confirm the miss.",
    ],
    [
      "3+4",
      "i18 · long recovery",
      "Tail Launcher reaches farther than the hopkick. At −20 on block it needs a clear opening.",
    ],
    [
      "f,F+2",
      "Moving whiff punish",
      "Cover the last step and engage Heat. The forward inputs add time to the i15 startup.",
    ],
  ],
};
