import { EXTRA_OPPONENT_PUNISHES } from "./opponent-punishes-extended";
import { getMatchupDataName } from "./matchup-roster";

export type GuideCharacterId =
  | "steve"
  | "feng"
  | "ling"
  | "dragunov"
  | "fahkumram"
  | "kazuya"
  | "bob"
  | "alisa"
  | "law"
  | "shaheen"
  | "victor"
  | "lars"
  | "bryan"
  | "roger"
  | "nina" | "anna" | "armor-king" | "asuka" | "azucena" | "claudio" | "clive" | "devil-jin";

export type PunishTier = {
  frames: string;
  move: string;
  /** True when this punish gives a full combo launch — the max-reward option at its tier. */
  launch?: boolean;
  note?: string;
};

export type OpponentPunishableMove = {
  move: string;
  /** Frames of disadvantage on block, stored as a positive magnitude (12 means -12). */
  minus: number;
  /**
   * True when blocking the move leaves you crouching — lows, plus the mids Wavu marks
   * with a "c" on their block frames. Those have to be punished while standing, so the
   * recommendation comes from the crouch ladder instead of the standing one.
   */
  crouching?: boolean;
  note: string;
};

export type CharacterPunishProfile = {
  displayName: string;
  /** Punishes from a standing block. */
  ladder: PunishTier[];
  /** Punishes after blocking a low, i.e. from crouch. */
  crouchLadder: PunishTier[];
  whiffPunish: string;
};

export const CHARACTER_PROFILES: Record<GuideCharacterId, CharacterPunishProfile> = {
  // Wavu punishers and the live Okizeme move feed, checked 2 January 2027.
  "devil-jin": {
    displayName: "Devil Jin",
    whiffPunish: "f,n,d,df:2 / f,F+2",
    ladder: [
      { frames: "i10", move: "1,1,2", note: "High-high-mid Flash Punch; use only on an upright recovery." },
      { frames: "i12", move: "b+1,2", note: "High-mid with strong reach; the opener still misses a crouch." },
      { frames: "i13", move: "df+4,4", note: "Two mids for a crouching recovery. The finished string is punishable on guard." },
      { frames: "i14", move: "b+2,3", note: "High-mid Heat Engager. Electric is a stricter execution option, not the automatic tier." },
      { frames: "i15", move: "d+3+4", launch: true, note: "Two-mid can-can launch at close range; confirm pushback." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4,4", note: "Rising mid pair; spike on a confirmed punish." },
      { frames: "i13", move: "ws1,2", note: "Two rising mids; the high alternative ws1,4 can miss a low recovery." },
      { frames: "i14", move: "ws2", launch: true, note: "Instant Tornado from a grounded low stagger; float airborne slides early." },
    ],
  },
  // Wavu punishers and TekkenDocs Season 3 guide, checked 1 Jan 2027.
  clive: {
    displayName: "Clive",
    whiffPunish: "df+2 / f+1+2",
    ladder: [
      { frames: "i10", move: "1,2", note: "High then mid; the quick punish builds Zantetsuken." },
      { frames: "i12", move: "2,1", note: "Two highs; wall splat on upright recovery." },
      { frames: "i13", move: "1+2", note: "Safe mid Heat Engager. Use when the high pair will miss." },
      { frames: "i14", move: "df+1,2,1", note: "Wall splat, but the middle hit is high; do not use on crouching recovery." },
      { frames: "i15", move: "df+2", launch: true, note: "Standing sword launch at close to mid range." },
      { frames: "i16", move: "f+1+2", note: "Long Heat Engager for pushback; confirm range before choosing it." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4", note: "Single rising mid; float an airborne slide immediately." },
      { frames: "i13", move: "ws1,2", note: "Double mid wall splat and Zantetsuken gain." },
      { frames: "i15", move: "ws2", launch: true, note: "Grounded stagger launch, not the airborne slide answer." },
    ],
  },
  // Wavu punishers, Tetsu's Season 3 guide and Okizeme move feed; 31 Dec 2026.
  claudio: {
    displayName: "Claudio",
    whiffPunish: "uf+4 / b+4,2",
    ladder: [
      { frames: "i10", move: "1,2", note: "Fast two-high punish. Confirm upright recovery." },
      { frames: "i12", move: "f+2,2", note: "Long high into mid; gains Starburst on hit. −26 if blocked, so never throw it out as a poke." },
      { frames: "i13", move: "d+1+2", note: "Mid for a crouching recovery or close pushback. −18 on block." },
      { frames: "i14", move: "3,2", note: "Mid-high Heat Engager. The second hit can be ducked if the first is guarded." },
      { frames: "i15", move: "uf+4", launch: true, note: "Mid launch including crouching recovery. Check reach before a tip punish." },
      { frames: "i17", move: "b+4,2", note: "Longer pair after pushback; it starts too late for a true −15 punish." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4", note: "Single rising mid. Float an airborne slide instead of attempting ws2." },
      { frames: "i12", move: "ws1,1", note: "Mid-high. STB.ws1,2 is the mid wall option when Starburst is lit." },
      { frames: "i14", move: "FC.df+2,1+2", note: "Full-crouch mid pair grants Starburst. Check that both hits connect." },
      { frames: "i15", move: "ws2", launch: true, note: "Full launch from a grounded low stagger. Do not use for an airborne slide float." },
    ],
  },
  anna: {
    displayName: "Anna",
    ladder: [
      {
        frames: "i10",
        move: "2,3",
        note: "Finish in Chaos Judgement at +8.",
        launch: false,
      },
      {
        frames: "i13",
        move: "b+2,2",
        note: "Both high. Take df+1 if they stay low.",
        launch: false,
      },
      {
        frames: "i14",
        move: "3,2",
        note: "Two mids leave them crouching.",
        launch: false,
      },
      {
        frames: "i15",
        move: "df+2",
        note: "Launches crouching too.",
        launch: false,
      },
    ],
    crouchLadder: [
      {
        frames: "i11",
        move: "ws3",
        note: "+8 into Chaos Judgement.",
        launch: false,
      },
      {
        frames: "i13",
        move: "ws1,2",
        note: "Two mids for the short window.",
        launch: false,
      },
      {
        frames: "i16",
        move: "ws2",
        note: "Full lift after a stagger.",
        launch: false,
      },
    ],
    whiffPunish: "df+2 / uf+4",
  },
  "armor-king": {
    displayName: "Armor King",
    ladder: [
      { frames: "i10", move: "2,1", note: "High into mid, +7.", launch: false },
      {
        frames: "i12",
        move: "b+1,2",
        note: "Take +8 before the throw read.",
        launch: false,
      },
      {
        frames: "i13",
        move: "f+1+4",
        note: "Reach for a knockdown. Do not throw this out on guard.",
        launch: false,
      },
      {
        frames: "i14",
        move: "db+2,3",
        note: "Two mids. The high alternative can miss.",
        launch: false,
      },
      {
        frames: "i15",
        move: "uf+4",
        note: "Hopkick for grounded recovery.",
        launch: false,
      },
    ],
    crouchLadder: [
      {
        frames: "i11",
        move: "ws4",
        note: "Float a slide instead of launching.",
        launch: false,
      },
      {
        frames: "i12",
        move: "ws2",
        note: "Stop on normal hit.",
        launch: false,
      },
      {
        frames: "i13",
        move: "ws3,1",
        note: "Two mids engage Heat.",
        launch: false,
      },
      { frames: "i15", move: "ws1", note: "Full launch.", launch: false },
    ],
    whiffPunish: "f,n,d,df+2 / f+1+4",
  },
  asuka: {
    displayName: "Asuka",
    ladder: [
      {
        frames: "i10",
        move: "1,2",
        note: "+6. Keep the extension in reserve.",
        launch: false,
      },
      {
        frames: "i12",
        move: "2,3",
        note: "Knock down at close range.",
        launch: false,
      },
      {
        frames: "i13",
        move: "uf+1,2",
        note: "High opener, so confirm standing recovery.",
        launch: false,
      },
      {
        frames: "i14",
        move: "uf+2",
        note: "Attack throw on standing front hit.",
        launch: false,
      },
      {
        frames: "i15",
        move: "df+2",
        note: "Safe but no crouch launch.",
        launch: false,
      },
      {
        frames: "i16",
        move: "1+2",
        note: "Lift crouching targets.",
        launch: false,
      },
      {
        frames: "i17",
        move: "f+2",
        note: "Long reach for pushback.",
        launch: false,
      },
    ],
    crouchLadder: [
      {
        frames: "i11",
        move: "ws4",
        note: "+8. Fast rising mid.",
        launch: false,
      },
      {
        frames: "i13",
        move: "ws2,1",
        note: "Use on upright recovery.",
        launch: false,
      },
      {
        frames: "i14",
        move: "ws1,4",
        note: "Follow with f+3+4.",
        launch: false,
      },
      { frames: "i18", move: "ws3", note: "Full rising combo.", launch: false },
    ],
    whiffPunish: "f+2 / df+2",
  },
  azucena: {
    displayName: "Azucena",
    ladder: [
      {
        frames: "i10",
        move: "1,2",
        note: "Take +8. At −14 on block this needs a confirmed window.",
        launch: false,
      },
      { frames: "i12", move: "4,1", note: "Back turn at +4.", launch: false },
      {
        frames: "i13",
        move: "df+1,4",
        note: "Check that the high will connect.",
        launch: false,
      },
      {
        frames: "i14",
        move: "3,2",
        note: "Two mids. Use 3,3 to engage Heat on standing recovery.",
        launch: false,
      },
      {
        frames: "i15",
        move: "df+2",
        note: "Launch even on crouching recovery.",
        launch: false,
      },
    ],
    crouchLadder: [
      {
        frames: "i11",
        move: "ws4,1",
        note: "Float a slide or take +6.",
        launch: false,
      },
      {
        frames: "i13",
        move: "ws1",
        note: "Stay mid on low recovery.",
        launch: false,
      },
      { frames: "i15", move: "ws2", note: "Full launch.", launch: false },
    ],
    whiffPunish: "df+2 / f+1+2",
  },
  roger: {
    displayName: "Roger Jr.",
    whiffPunish: "uf+4 / f,F+2",
    ladder: [
      { frames: "i10", move: "2,1", note: "Enter Rocket at +9 or hold back to stay standing at +6. Use this through −13 in the open." },
      { frames: "i14", move: "b+2,4", note: "Mid pair into Heat. At the wall, f+2 can splat a standing target one frame earlier." },
      { frames: "i15", move: "uf+4", launch: true, note: "Normal-hit hopkick. Save df+2 for a counter-hit read." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4", note: "Fast mid from crouch. Roger has no listed i12/i13 while-standing upgrade." },
      { frames: "i14", move: "ws2,1", note: "Natural mid-high string; can wall splat." },
      { frames: "i15", move: "ws1", launch: true, note: "Launch from crouch. Press 4 in Astronauts and spend Tornado later in Rocket." },
    ],
  },
  steve: {
    displayName: "Steve",
    whiffPunish: "1+2 / u+2",
    ladder: [
      { frames: "i10", move: "1,1,2", note: "Three highs. Take +4 standing, or enter Ducking for +8 and watch for a jab." },
      { frames: "i12", move: "2,2", note: "29 damage and +6. For a stance choice use 2,1 into Peekaboo or Flicker." },
      { frames: "i13", move: "b+1,2", note: "Both highs into Lion Heart at +8. A block punish is a normal hit, so finish the string." },
      { frames: "i14", move: "1+2", note: "Sonic Fang. Two mids with reach and a Heat entry. In Heat, hold forward for a short Dash finish." },
      { frames: "i15", move: "f+1+2,2", note: "Shotgun for 42 damage and knockdown. Use Sonic Fang when there is pushback." },
      { frames: "i17", move: "u+2", launch: true, note: "Up and 2 together. Keep forward out of the input to get the i17 launch." },
    ],
    crouchLadder: [
      { frames: "i11", move: "WS.1,2", note: "Two rising mids. Finish without delay and take +3 against crouch." },
      { frames: "i13", move: "WS.2,2", note: "Nighthawk takes you into Lion Heart at +11. Hold back on the second punch to stay out at +7." },
      { frames: "i14", move: "1+2", note: "Sonic Fang for reach or Heat. Keep the rising pair for Lion Heart pressure." },
      { frames: "i16", move: "FC.df+2", launch: true, note: "Stay crouched and press df+2. Standing up first gives Crescent Hook and loses the launch." },
    ],
  },
  feng: {
    displayName: "Feng Wei",
    whiffPunish: "uf+4 / f+3,4",
    ladder: [
      { frames: "i10", move: "1,3", note: "Stay close at +8. Use 1,2,2 for damage or hold back on its final hit for back turn at +5." },
      { frames: "i12", move: "b+4,2", note: "Mid, high. Hold down-forward on contact for Lingering Shadow at +8. Stop at the knee if they recover too low." },
      { frames: "i13", move: "b+1+2", note: "Iron Fortress engages Heat or knocks down. In Heat hold forward to dash for a short follow-up. −19 if blocked." },
      { frames: "i15", move: "uf+4", launch: true, note: "Launch up close. The hopkick is short. At the tip, use df+4,3 against a standing target." },
      { frames: "i18", move: "df+3", launch: true, note: "Mid launcher that spends Tornado. Start with uf+3. Use f+4 for a high launch against a tall recovery." },
      { frames: "i21", move: "f+3,4", launch: true, note: "Long double kick on a large recovery. Check the second kick connects before committing to the dash pickup." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4", note: "Quick rising kick, +7 on hit. Hold your ground and check their response." },
      { frames: "i13", move: "ws1,3", note: "Heat engager. Switch to ws1,2 if the high would miss a crouching target." },
      { frames: "i15", move: "ws3", launch: true, note: "Bow Kick shares the hopkick route. Recover standing and start with df+1." },
      { frames: "i18", move: "FC.df+2", launch: true, note: "Keep the crouch and launch a stagger with Monkey Strike. Open with uf+3." },
    ],
  },
  // wavu.wiki/t/Xiaoyu_punishers, okizeme.gg/api/xiaoyu and TekkenDocs v3.01, checked 2026-12-20.
  ling: {
    displayName: "Ling Xiaoyu",
    whiffPunish: "b+1+2 / 3",
    ladder: [
      { frames: "i10", move: "1,d+2", note: "High into mid, +8 on hit into back turn. Hold back on d+2 for Hypnotist at +9. Use b+1 if they recover crouching." },
      { frames: "i12", move: "f+1+2", note: "Clouded Peak. Mid shoulder for a +15d knockdown. Breaks walls." },
      { frames: "i13", move: "b+4,1", note: "Fastest Heat Engager. Both hits are mid, so it also covers a crouching recovery." },
      { frames: "i14", move: "3", launch: true, note: "Cloud Kick. High launch with long reach. Wavu lists 65. Use b+4,1 against a crouching recovery. df+2,1+2 splats at the wall." },
      { frames: "i15", move: "b+1+2", launch: true, note: "Cross Lifting Palms. Mid launch, 73 with the Hypnotist ender. It tracks to both sides." },
      { frames: "i20", move: "ub+3", launch: true, note: "From the Ashes. Her most damaging punish at 83. She lands in Phoenix." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4", note: "Skyscraper Kick, +20a on hit with no combo. −10 if blocked, and pushback can put it out of reach." },
      { frames: "i12", move: "ws1,4", note: "Two rising mids, +12g on hit. −10 and back turned if blocked." },
      { frames: "i14", move: "ws1+2,1+2", note: "Both mids. Counter hit on the second launches." },
      { frames: "i16", move: "uf+3", launch: true, note: "Bolting Rabbit. Her fastest launch from crouch, 66 with the Hypnotist ender." },
      { frames: "i20", move: "ub+3", launch: true, note: "From the Ashes. Most damage from crouch. ws2* (i22) is −3 if you misjudge the window." },
    ],
  },
  // https://wavu.wiki/t/Dragunov_punishers · https://tekkendocs.com/t8/dragunov
  // df+1,4 is natural on counter hit only; it is not a guaranteed i13 punish.
  dragunov: {
    displayName: "Dragunov",
    whiffPunish: "df+2 / SNK.1",
    ladder: [
      { frames: "i10", move: "2,1", note: "Take +8 or hold down-forward for Sneak at +10. Both punches are high." },
      { frames: "i12", move: "4,1", note: "High pair, +8 on hit. Use the fast mid df+4 against a low recovery." },
      { frames: "i14", move: "b+4,3", note: "Mid into high Heat Engager. Take f+4,3 instead for raw damage or a wall splat." },
      { frames: "i15", move: "df+2", launch: true, note: "Launch with the mid. If the punish catches them side-on, flip early after 4,1." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4", note: "Fast crouching punish." },
      { frames: "i12", move: "ws1+2", note: "Frost Tackle for range and Heat. The Dash gives a short knockdown. Use ws1,3 to splat without engaging." },
      { frames: "i15", move: "ws2", launch: true, note: "Full rising launch. Use one ws4 instead if the slide leaves them airborne." },
    ],
  },
  fahkumram: {
    displayName: "Fahkumram",
    whiffPunish: "df+2,3 / b,f+4",
    ladder: [
      { frames: "i10", move: "1,4", note: "Two highs for +8. Check with 3 before testing a delayed charge." },
      { frames: "i12", move: "2,1", note: "33 damage at elbow range. Take the wall splat if their back is close." },
      { frames: "i13", move: "3,1", note: "Long mid into high for +7. Use 2,1 for damage in close." },
      { frames: "i14", move: "b+1", note: "Elbow knockdown. Chase immediately with f,F+1+2 to stock Garuda." },
      { frames: "i15", move: "df+2,3", launch: true, note: "Mid into high, both guaranteed on hit. Confirm the window before finishing." },
      { frames: "i18", move: "b,f+4", launch: true, note: "High launcher against a standing recovery. Use df+2,3 if they finish low." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4", note: "Take +5. If the low hit late, keep this short." },
      { frames: "i13", move: "ws1,2", note: "Heat Engager. Confirm the elbow into the high. In Heat, hold forward to dash." },
      { frames: "i14", move: "ws2,4", note: "Two mids. Chase the knockdown with f,F+1+2 for Garuda." },
      { frames: "i15", move: "ws3", launch: true, note: "Launch with the knee and pick up with db+4. Keep Tornado for the wall." },
    ],
  },
  kazuya: {
    displayName: "Kazuya",
    whiffPunish: "f,n,d,df:2 / db+1,2",
    ladder: [
      { frames: "i10", move: "1,1,2", note: "Confirm the second jab before committing to the knockdown. Take the splat at the wall." },
      { frames: "i11", move: "b+1,2", note: "30 damage and wall splat. The first punch is high." },
      { frames: "i12", move: "1+2", note: "Fast double mid. Check range after pushback. Use b+1,2 for standing targets in close." },
      { frames: "i13", move: "db+1,2", note: "Reliable mid Heat Engager. Both hits commit. A perfect Mist Step electric can launch here with frame-perfect timing." },
      { frames: "i14", move: "f,n,d,df:2", launch: true, note: "Manual high launch. Start forward on recovery and sync df with 2. Take db+1,2 if unsure. At −15, df+1,4 gives a knockdown." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4,4", note: "Confirm the low is punishable. If uncertain, stop after one kick." },
      { frames: "i13", move: "ws1,2", launch: true, note: "Twin Pistons launches immediately. Tornado is already used, dash into the rising pickup." },
      { frames: "i16", move: "ws2", launch: true, note: "Demon God Fist saves Tornado. At −15 or on a late block take Twin Pistons." },
    ],
  },
  // wavu.wiki/t/Victor_punishers, okizeme.gg/api/victor and TekkenDocs v3.00.02, checked 2026-12-21.
  victor: {
    displayName: "Victor Chevalier",
    whiffPunish: "df+2 / b+3,1",
    ladder: [
      { frames: "i10", move: "1,1,2", note: "Three highs for 22 and +3. Hold forward on the last hit for Perfumer at +7." },
      { frames: "i12", move: "2,2,2", note: "32 damage into Iai. The opener is high. Wall crush on hit. 2,1 is the Perfumer option." },
      { frames: "i13", move: "uf+1,1", note: "Two mids for 30 and +15gc. Also the answer when they recover crouching. Splats at the wall." },
      { frames: "i14", move: "f+4,1", note: "Heat Engager for 36. The second hit is high, so use uf+1,1 against a crouching recovery." },
      { frames: "i15", move: "df+2", launch: true, note: "Arcadia. Mid launch, 73 with Wavu's knee route. Wavu: full combo at closer ranges only. Use b+3,1 at −17 when pushback leaves them out of reach." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4", note: "Praise Smash, 16 damage and +5." },
      { frames: "i13", move: "uf+1,1", note: "TekkenDocs' go-to −13 rising punish. ws1+2 does less but holds f into Perfumer." },
      { frames: "i14", move: "ws3,2", note: "Knockdown. TekkenDocs: 9 more than uf+1,1." },
      { frames: "i15", move: "ws1", launch: true, note: "Oval Cut. Rising launch, 79 with Wavu's knee route." },
    ],
  },
  // Wavu Bob punishers and the Okizeme move feed, checked 19 December 2026.
  bob: {
    displayName: "Bob",
    whiffPunish: "db+1+2 / f,F+2",
    ladder: [
      { frames: "i10", move: "1,1,2", note: "24 damage into +3. All three are high. Take 1,4 for +5 if you want the next check." },
      { frames: "i12", move: "f+2,3", note: "32 damage and a wall splat. The opener is high. In Heat use f+2,1+2,1 if the extra damage is worth the timer." },
      { frames: "i13", move: "df+4,4", note: "High into knee for 36 and Heat. Up close, b+2,1 catches crouch and holding forward on hit gives Spinner Ball at +12g." },
      { frames: "i14", move: "d+1+2,2,1", note: "38 before the grounded follow-up. Starts high. Use this at −15 too. At −16 a clean United Step 1 launches standing recovery." },
      { frames: "i16", move: "f,n,d,df+1", launch: true, note: "High. The punch takes 13 frames plus the motion. Start immediately and finish with df+1. If the input is late, take the i14 string instead." },
      { frames: "i17", move: "db+1+2", launch: true, note: "Buffer the mid launcher. Reaches many pushback moves including a close Deathfist. Check for tip range before committing." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4", note: "16 damage and +5. Use this to float an airborne slide, then pick up with db+2." },
      { frames: "i13", move: "ws1,2", note: "Mid to high Heat Engager. Use ws1,3 for two mids if they stay under the elbow." },
      { frames: "i14", move: "ws2,1", launch: true, note: "Immediate mid pair. Release down and press 2 then 1 without delay. The second is −20 if you misjudge the window." },
    ],
  },
  // okizeme.gg/api/alisa and wavu.wiki/t/Alisa_punishers, checked 2026-12-19.
  alisa: {
    displayName: "Alisa",
    whiffPunish: "b+4,4 / uf+4,4",
    ladder: [
      { frames: "i10", move: "1,2", note: "Two highs that jail, +8 on hit. Take 1,1 instead to shift into DES with 1+2." },
      { frames: "i12", move: "2,2", note: "High pair. Knocks down at +15a and splats at the wall. Use df+4 if they recover crouching." },
      { frames: "i13", move: "3,2", note: "Mid into high Heat Engager. Hold the Heat Dash only when you want to spend it. Only the first hit reaches a crouching recovery." },
      { frames: "i14", move: "f+1+2", note: "Mid, +14g and they recover crouching. Add 3 or 4 for SBT, or f+3 / f+4 for DBT." },
      { frames: "i15", move: "uf+4,4", launch: true, note: "Inbound Kick. Mid launch that also catches a crouching recovery. Input the second 4 promptly." },
      { frames: "i18", move: "b+3+4", launch: true, note: "Tornado launch for −18 and worse. Keep uf+4,4 for −15 to −17 windows." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4", note: "Key Smash. Fast rising mid at +6. The safest reply to small lows." },
      { frames: "i13", move: "ws1,2", note: "Rising mid into high, +6. The high can miss an opponent still crouching. Take ws4 then." },
      { frames: "i15", move: "uf+4,4", launch: true, note: "Rise straight into Inbound Kick. Digital Lift needs two more frames." },
      { frames: "i17", move: "ws2", launch: true, note: "Digital Lift. Tornado launch from crouch. Hold 3 or 4 for SBT on a whiff check." },
    ],
  },
  // Standing and crouching windows from Wavu punishers and the move lists.
  law: {
    displayName: "Marshall Law",
    whiffPunish: "3+4,4 / df+2",
    ladder: [
      { frames: "i10", move: "1,1,2", note: "Three highs. Hold forward for DSS at +6. Take 2,b+2 for +7 without a stance." },
      { frames: "i12", move: "3,4", note: "High pair for the knockdown or wall splat. Both kicks must reach." },
      { frames: "i13", move: "df+1,2", note: "Mid into weapon. Input both promptly for +9. Choose 3,4 if you want the knockdown against a standing target." },
      { frames: "i14", move: "3+4,4", note: "Long mid kicks into a high. Confirm the spacing first. The first kick can take an extra frame at range." },
      { frames: "i15", move: "uf+4", launch: true, note: "Tap and release for the i15 hopkick. Holding the diagonal gives the i18 flip. Against standing recovery df+2 is safer if late." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4", note: "Hold forward for +12 into DSS on a normal punish. The second kick requires a counter hit." },
      { frames: "i13", move: "ws1,2", note: "Rising mid-high. Check the reach of the second hit. If the target stays very low take ws4 into stance." },
      { frames: "i15", move: "ws2", launch: true, note: "Rise with 2 on a grounded punish. A sliding target needs the faster rising kick float." },
    ],
  },
  shaheen: {
    displayName: "Shaheen",
    whiffPunish: "df+2 / db+2,1",
    ladder: [
      { frames: "i10", move: "2,3", note: "Hold df on the high kick for +10 in Stealth Step. Release for +3 outside stance." },
      { frames: "i12", move: "f+2,3", note: "Fast high pair with real reach. Use it at the wall. Finish promptly." },
      { frames: "i13", move: "f:b+2", note: "Fast version only. Buffer forward during blockstun and hit back with 2 as you recover. Erases recoverable health. Take f+2,3 if uncertain." },
      { frames: "i14", move: "db+2,1", note: "Mid into high for Heat. Use df+4,3 when a direct wall splat is worth more." },
      { frames: "i15", move: "uf+4", launch: true, note: "Hopkick scoops a crouching recovery. If they recover standing and your timing is uncertain, df+2 is safer." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4", note: "Quick rising kick for +5. Reset your feet before threatening another slide." },
      { frames: "i13", move: "ws3,3", note: "Both mids knock down. Do not stop the first kick in Stealth Step when taking the damage." },
      { frames: "i15", move: "uf+4", launch: true, note: "Hopkick directly out of crouch. Hawk Edge is one frame too slow." },
      { frames: "i16", move: "ws2", launch: true, note: "Use the rising launcher on a grounded recovery. For a blocked slide float with ws1." },
    ],
  },
  lars: {
    displayName: "Lars",
    whiffPunish: "f+1+2 / b+3,4",
    ladder: [
      { frames: "i10", move: "2,1", note: "Automatic Limited Entry at +8 on hit. Decide on the low or mid before the second hit lands." },
      { frames: "i12", move: "f+2,4", note: "Death Mask knocks down and splats. Both hits are high. Use f+2,1 for Silent Entry instead." },
      { frames: "i13", move: "f+1+4", note: "Power Slug is a mid shoulder. Take the knockdown or wall splat. A late attempt is −18." },
      { frames: "i14", move: "f,n,b+2,1", launch: true, note: "Blue Bolt. Buffer forward, pass through neutral, then hit back and 2 together on recovery. Finish with 1. If late, settle for the shoulder." },
      { frames: "i15", move: "f+1+2", launch: true, note: "Ark Blast is the simpler launch. Buffer it on the last blocked hit, then hold down after df+3." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4", note: "Shell Smash gives +5 on hit. Stay close for a mid check." },
      { frames: "i13", move: "ws2,1", note: "Two mids, +2 and forces crouch on hit. A single ws2 held forward gives Silent Entry at +6 instead." },
      { frames: "i15", move: "ws1", launch: true, note: "Streamer. Release forward for the normal route. Holding forward goes into Silent Entry and can swap sides." },
    ],
  },
  bryan: {
    displayName: "Bryan",
    whiffPunish: "f,n,b+2 / f+4,1",
    ladder: [
      { frames: "i10", move: "1,4", note: "Fast high pair. Use 2,3 up close for more damage if both hits reach." },
      { frames: "i12", move: "4,1", note: "High pair into +7 on hit. Hold back on the second hit to enter Sway." },
      { frames: "i13", move: "df+2,1", note: "Mid into high. The first hit guarantees the second. For more damage at close range, practise uf+2,2,2,3." },
      { frames: "i14", move: "f,n,b+2", launch: true, note: "Jet Upper. Buffer forward and neutral in block stun. High, so check reach and their recovery stance. At −15, f+2,1,4 is a mid alternative." },
      { frames: "i18", move: "f+4,1", launch: true, note: "Longer mid launch against a big recovery. Check the second hit reaches after pushback." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4", note: "Fast while-standing kick after a small low." },
      { frames: "i12", move: "ws3", note: "Knee. Expect +4 on a normal punish. It only launches on counter hit." },
      { frames: "i13", move: "FC.df+2,1", note: "Stay crouched for this mid-high punish. Especially valuable with the wall behind them." },
      { frames: "i15", move: "ws1", launch: true, note: "Release down into 1 for a full launch. Keep using it for larger windows unless you have drilled a specific alternative." },
    ],
  },
  // wavu.wiki/t/Nina_punishers, okizeme.gg/api/nina and TekkenDocs v3.01, checked 2026-12-21.
  nina: {
    displayName: "Nina",
    whiffPunish: "df+2 / b+1+4",
    ladder: [
      { frames: "i10", move: "1,4", note: "Highest damage jab punish. Only +1 on hit. 1,2 is +8 and cancels into sidestep." },
      { frames: "i11", move: "db+1+2", note: "Heat Engager that wall splats. Her go-to punish for Heat." },
      { frames: "i12", move: "b+1,4", note: "Long reach, +7 on hit. TekkenDocs' pick when you do not want Heat." },
      { frames: "i14", move: "f+3+4,1", note: "Two mids, Heat Engager and wall splat. b+3+4,1+2 does more but starts high." },
      { frames: "i15", move: "df+2", launch: true, note: "Safe normal hit launcher. It does not launch crouching. b+1+4 reaches farther but is −15." },
      { frames: "i18", move: "db+3+4", launch: true, note: "Geyser Cannon. Long mid for slow or far launchers." },
    ],
    crouchLadder: [
      { frames: "i11", move: "ws4", note: "+7 on hit. ws4,3,1+2 is guaranteed on counter hit." },
      { frames: "i13", move: "ws1,1+2", note: "Mid then high that wall splats. Amplified in Heat." },
      { frames: "i14", move: "FC.df+2", note: "Season 3 addition. Deletes grey health and gives some oki." },
      { frames: "i15", move: "ws2", launch: true, note: "Classic launcher. −13 if blocked." },
      { frames: "i18", move: "ws3+4", note: "Most damaging and longest range. Launch punishable on block." },
    ],
  },
};

const tierStartup = (frames: string) => parseInt(frames.replace(/\D/g, ""), 10);

/**
 * The best-reward guaranteed punish for a given minus: the slowest (highest-damage)
 * ladder tier whose startup still fits inside the opponent's minus frames. Blocked lows
 * come off the crouch ladder, because you cannot use a standing launcher from crouch.
 */
function tierFor(
  profile: CharacterPunishProfile,
  minus: number,
  crouching: boolean,
): PunishTier {
  const ladder = crouching ? profile.crouchLadder : profile.ladder;
  const usable = ladder
    .filter((tier) => tierStartup(tier.frames) <= minus)
    .sort((a, b) => tierStartup(b.frames) - tierStartup(a.frames))[0];
  return usable ?? ladder[0];
}

/**
 * Signature minus-on-block moves per opponent — shared across all guide characters.
 * Frames are taken from wavu.wiki's Tekken 8 move tables; `crouching` mirrors Wavu's
 * low / "-Nc" markers.
 */
const OPPONENT_MOVES: Record<string, OpponentPunishableMove[]> = {
  Alisa: [
    { move: "uf+3", minus: 52, note: "Spinning flip. She lands helpless — take the biggest thing you own." },
    { move: "f,F+2", minus: 18, note: "Her running mid. Block it and she owes you a launch." },
    { move: "db+2", minus: 18, note: "Committed mid poke; punish it every time she reaches with it." },
    { move: "db+4 (Deep Web)", minus: 14, crouching: true, note: "Chip low she uses to reset pressure." },
  ],
  Anna: [
    { move: "db+3 (Mudslide)", minus: 26, crouching: true, note: "Her long-range low. Blocking it is a free combo." },
    { move: "f,f,F+3", minus: 20, crouching: true, note: "Running low. Duck-block and punish from crouch." },
    { move: "uf+4 (Quick Somersault Kick)", minus: 18, note: "Panic launcher; heavily minus if you just block it." },
    { move: "3+4 (Aphrodite's Scorn)", minus: 16, note: "i14 mid she throws out to steal turns." },
  ],
  "Armor King": [
    { move: "db+3 (Foot Sweep)", minus: 26, crouching: true, note: "Slow sweep. Block low and launch." },
    { move: "wr4 (Dashing Low Drop Kick)", minus: 21, crouching: true, note: "Running low into oki — hugely minus on block." },
    { move: "f+1+4 (Shoulder Impact)", minus: 19, note: "i13 mid, but the recovery is awful on block." },
    { move: "d+3+4", minus: 16, crouching: true, note: "Low he uses to open you up after grab pressure." },
  ],
  Asuka: [
    { move: "df+3+4 (Sacred Blade)", minus: 26, crouching: true, note: "Her big low. Blocking it ends the round in your favour." },
    { move: "b+3 (Dragon Wheel Kick)", minus: 19, note: "Long mid she uses to keep out. Punish, do not trade." },
    { move: "f+2 (Demon Slayer)", minus: 18, note: "Committed mid poke; free launch on block." },
    { move: "d+1+2 (Sashiro)", minus: 18, crouching: true, note: "Low chop into pressure — punish from crouch." },
  ],
  Azucena: [
    { move: "LIB.d+4", minus: 31, crouching: true, note: "Libertador low. Block it and she loses the round." },
    { move: "db+1+2 (Kilimanjaro Uppercut)", minus: 21, note: "Her launcher. Blocking it is your turn to launch." },
    { move: "db+3+4 (El Cóndor Pasa)", minus: 16, note: "Committed mid she uses to close distance." },
    { move: "db+4 (Bitter Low Kick)", minus: 14, crouching: true, note: "Poking low; punish from crouch, do not stand up." },
  ],
  Bryan: [
    { move: "df+3 (Snake Edge)", minus: 26, crouching: true, note: "Slow homing sweep. Crouch on reaction and launch from crouch." },
    { move: "b,B+4", minus: 19, note: "Flying Knee Kick ranges from −19 to −7. Only launch an early contact at the listed disadvantage. A late hit can be safe." },
    { move: "DF+1,2 (Double Body Blow)", minus: 15, note: "Wait for the final 2. The first elbow alone is safe." },
    { move: "ws1 (Left Upper)", minus: 14, note: "Standing punish after blocking the rising uppercut." },
    { move: "df+2,3", minus: 13, note: "Mid kick extension. The initial elbow alone is safe." },
    { move: "3+4", minus: 13, note: "Check pushback and watch for the Snake Eyes extension before committing." },
    { move: "qcb+3 (Hatchet Kick)", minus: 13, crouching: true, note: "Block low and take a fast crouching punish." },
    { move: "db+3", minus: 12, crouching: true, note: "High-crushing low. Punish the block from crouch." },
    { move: "d+4", minus: 11, crouching: true, note: "Quick low poke. Take the small while-standing punish." },
    { move: "b+4 (Knee Break)", minus: 10, note: "Punish a raw blocked knee with a jab string if it reaches." },
  ],
  Claudio: [
    { move: "f+2,2 (Deadly Sin)", minus: 26, note: "The second hit is a free launch if you block it." },
    { move: "d+1+2 (Superbia)", minus: 18, note: "i13 mid with terrible recovery on block." },
    { move: "f,F+2", minus: 18, note: "Approach mid. Block and punish instead of backing off." },
    { move: "db+3 (Acedia)", minus: 15, crouching: true, note: "Starburst-setup low; punish from crouch." },
  ],
  Clive: [
    { move: "df+3", minus: 26, crouching: true, note: "Long sweep. Block low and take the full combo." },
    { move: "uf+2", minus: 17, note: "Multi-hit jumping mid; block all of it, then punish." },
    { move: "df+1,2", minus: 16, note: "High ender — duck it for even more, or just block and punish." },
    { move: "GAR.2", minus: 15, note: "Garuda-stance mid. Block the stance move, then hit back." },
  ],
  "Devil Jin": [
    { move: "u+4 (Samsara)", minus: 25, note: "Big committed mid. Free launch on block." },
    { move: "f,n,d,DF+4 (Spinning Demon)", minus: 23, crouching: true, note: "Hellsweep. Block low, punish from crouch." },
    { move: "b+3 (Wicked Jambu Spear)", minus: 18, note: "Range mid he uses to poke; heavily minus." },
    {
      move: "f,n,d,df+2 (Wind God Fist)",
      minus: 10,
      note: "Only the non-electric version. A real EWGF is +5 — do not press after it.",
    },
  ],
  Dragunov: [
    { move: "db+3+4 (Deadly Scorpion)", minus: 31, crouching: true, note: "His committed low. Block it and it is your round." },
    { move: "ub+3", minus: 17, note: "Hop mid he uses to escape pressure. Punish the landing." },
    { move: "qcb+2 (Mass Elbow)", minus: 15, note: "Slow mid he throws out at range." },
    { move: "SNK.2 (Stinger Elbow)", minus: 14, note: "Sneak-stance launcher — blocking it hands you the turn." },
  ],
  Eddy: [
    { move: "RLX.3", minus: 26, crouching: true, note: "Relax-stance low. Block low, punish from crouch." },
    { move: "FC.df+4 (Tornada)", minus: 21, crouching: true, note: "Spinning low out of crouch." },
    { move: "df+3 (Mirage)", minus: 18, note: "i15 mid with heavy recovery on block." },
    { move: "ws2 (Machado)", minus: 18, note: "His while-standing mid. Punish it after you block low." },
  ],
  Fahkumram: [
    { move: "f,F+4~3", minus: 23, crouching: true, note: "Running low mixup. Block low and take everything." },
    { move: "uf+4 (Tyrant Teep)", minus: 16, note: "His biggest launcher — and his biggest liability on block." },
    { move: "d+4 (Rumbling Thunder)", minus: 15, crouching: true, note: "Fast low he leans on. Punish from crouch." },
    { move: "b+2 (Backhand Blow)", minus: 15, note: "i14 high. Duck it for a whiff punish, or block and punish." },
  ],
  Feng: [
    { move: "KNP.4", minus: 31, crouching: true, note: "Kenpo-stance low. Block low and punish from crouch." },
    { move: "db+4 (Mighty Sweep Kick)", minus: 26, crouching: true, note: "Slow sweep — a free combo if you block it." },
    { move: "b+1+2 (Iron Fortress)", minus: 19, note: "His i13 launcher. Blocking it flips the turn completely." },
    { move: "f+2,1,2 (Boar's Tusk)", minus: 19, note: "String ender. Block all three hits, then launch." },
  ],
  Heihachi: [
    { move: "f,n,d,DF+4 (Spinning Demon)", minus: 23, crouching: true, note: "Hellsweep. Block low, punish from crouch." },
    { move: "qcf+2 (Iron Hand)", minus: 17, note: "i14 mid. Very unsafe if you do not respect the follow-ups." },
    { move: "f,F+2 (Demon God Fist)", minus: 16, note: "Approach mid; blocking it is a launch." },
    {
      move: "f,n,d,df+2 (Wind God Fist)",
      minus: 10,
      note: "Non-electric only. The electric is +5 — do not contest it.",
    },
  ],
  Hwoarang: [
    { move: "RFS.d+4", minus: 23, crouching: true, note: "Right Flamingo low. Block low, punish from crouch." },
    { move: "b+3 (Left Plasma Blade)", minus: 19, note: "Long mid he uses to poke out of flamingo." },
    { move: "CD.4 (Sky Rocket)", minus: 18, note: "Crouch-dash mid. Punish rather than trying to sidestep." },
    { move: "d+4", minus: 17, crouching: true, note: "Low he uses to end flamingo pressure." },
  ],
  "Jack-8": [
    { move: "db+1+2 (Megaton Earthquake)", minus: 70, crouching: true, note: "Blocking it gives you the whole life bar back." },
    { move: "df+2,1 (Cosmic Sweeper)", minus: 32, note: "Charged high ender. Duck or block and take the biggest punish you own." },
    { move: "df+3+4 (Dump Truck)", minus: 23, note: "i13 mid that he throws at range. Free launch on block." },
    { move: "b+1+2 (Tyulpan Blast)", minus: 19, note: "Power-crush mid; punish it instead of trading." },
  ],
  Jin: [
    { move: "CD.DF+4", minus: 31, crouching: true, note: "Hellsweep. Block low and punish from crouch." },
    { move: "d+3+4 (Double Lift Kick)", minus: 19, note: "Two-hit mid. Block both hits, then launch." },
    { move: "f+3 (Left Sidekick)", minus: 16, note: "Range mid he pokes with; punish rather than backdash." },
    {
      move: "CD.df+2 (Wind Hook Fist)",
      minus: 10,
      note: "Non-electric only. His EWGF is +5 on block.",
    },
  ],
  Jun: [
    { move: "IZU.4", minus: 37, crouching: true, note: "Izumo-stance low. Block it and the round is yours." },
    { move: "d+3+4 (Double Lift Kicks)", minus: 25, crouching: true, note: "Low into high — block low and punish from crouch." },
    { move: "ws3+4 (Flowing Moon Scent)", minus: 21, note: "Her while-standing commitment; free launch on block." },
    { move: "b+3 (Dragon Wheel Kick)", minus: 19, note: "Range mid. Punish it every time." },
  ],
  Kazuya: [
    { move: "f,n,d,DF+4 (Spinning Demon)", minus: 23, crouching: true, note: "Hellsweep. Block low, punish from crouch — the matchup tax." },
    { move: "db+1,2 (Goutsuiken)", minus: 19, note: "String ender. Block both hits, then launch." },
    { move: "ws2 (Demon God Fist)", minus: 18, note: "His while-standing launcher. Block it and it is your turn." },
    {
      move: "f,n,d,df+2 (Wind God Fist)",
      minus: 10,
      note: "Non-electric only. Electric is +5 — press nothing after it.",
    },
  ],
  King: [
    { move: "d+3+4", minus: 25, crouching: true, note: "Stagger-kick low starter. Block low and punish from crouch." },
    { move: "d+1+2 (Atlas Hammer)", minus: 24, note: "Slow mid he uses for wall pressure. Free launch." },
    { move: "JGR.4 (Jaguar Sprint low)", minus: 21, crouching: true, note: "Sprint low — block it instead of guessing the grab." },
    { move: "f,F+4 (Konvict Kick)", minus: 15, note: "Approach mid into grab pressure. Punish it." },
  ],
  "Kuma / Panda": [
    { move: "b+3+4 (High Jinks)", minus: 28, note: "Hopping mid. Blocking it is free damage." },
    { move: "db+4 (Spinning Kuma)", minus: 23, crouching: true, note: "Bear sweep. Block low and punish from crouch." },
    { move: "f,F+2 (Demon Uppercut)", minus: 19, note: "Their approach launcher — very unsafe on block." },
    { move: "db+2 (Bear Lariat)", minus: 15, crouching: true, note: "Low they use to reset pressure." },
  ],
  Kunimitsu: [
    { move: "SS.4 (Will-O-the-Wisp)", minus: 37, crouching: true, note: "Sidestep low. Block it and take everything." },
    { move: "b+3,4 (Kodama Flip)", minus: 20, note: "Flip ender. Block both hits, then punish the landing." },
    { move: "f,F+4", minus: 17, note: "i9 running mid. Fast, but hugely minus if blocked." },
    { move: "db+3", minus: 15, crouching: true, note: "Poking low; punish from crouch." },
  ],
  Lars: [
    { move: "f,F+4", minus: 31, crouching: true, note: "Running low. Block low and take the full combo." },
    { move: "uf+3 (Lightning Screw)", minus: 26, note: "Two-hit jumping mid. Block it and launch." },
    { move: "d+1+2 (Earth Battery)", minus: 20, crouching: true, note: "Charging low; punish from crouch." },
    { move: "f+1+4 (Power Slug)", minus: 18, note: "i13 mid with awful recovery on block." },
  ],
  Law: [
    { move: "db+4 (Dragon's Tail)", minus: 37, crouching: true, note: "His big low. Blocking it is a whole combo." },
    { move: "FC.df,d,df+3 (Slide Kick)", minus: 23, crouching: true, note: "The slide. Block low and punish from crouch." },
    { move: "ws3+4 (Catapult Kick)", minus: 21, note: "While-standing commitment; free launch on block." },
    { move: "ws2 (Dragon Uppercut)", minus: 18, note: "His while-standing launcher — punish it, do not respect it." },
  ],
  Lee: [
    { move: "ws3", minus: 21, note: "i10 while-standing mid. Fast, but a free launch when blocked." },
    { move: "f+3", minus: 18, note: "The start of his mid strings; punish before he can continue." },
    { move: "1,3:3:3 (Acid Rain)", minus: 17, note: "High ender. Duck it for a whiff punish, or block and launch." },
    { move: "db+4", minus: 15, crouching: true, note: "Fast low he leans on; punish from crouch." },
  ],
  Leo: [
    { move: "db+4", minus: 31, crouching: true, note: "Slow low. Block it and take the full combo." },
    { move: "b+1+2", minus: 24, note: "Committed mid. Free launch on block." },
    { move: "db+4,1", minus: 16, note: "Mid ender off the low; block both hits, then punish." },
    { move: "f+1+2 (Bei Zhe Kao)", minus: 14, note: "Shoulder mid used in stance pressure." },
  ],
  Leroy: [
    { move: "HRM.b+3", minus: 26, crouching: true, note: "Hermit-stance low. Block low and punish from crouch." },
    { move: "df+2,1+2 (Rising Dragons)", minus: 18, note: "String ender; block all of it, then launch." },
    { move: "f+3,1+2,4", minus: 16, note: "Mid string ender. Punish rather than pressing after block." },
    { move: "db+4 (Fan Sweep)", minus: 15, crouching: true, note: "His poking low; punish from crouch." },
  ],
  Lidia: [
    { move: "f,F+4,3 (Hazy Moon Double Kick)", minus: 27, note: "String ender. Block both hits, then launch." },
    { move: "FC.df+3 (Odd-tooth Snake)", minus: 26, crouching: true, note: "Crouching low. Block it and take everything." },
    { move: "HRS.1+2 (Low Chop)", minus: 18, crouching: true, note: "Stance low; punish from crouch." },
    { move: "qcf+2,2,1+2 (Blossom Fury)", minus: 17, note: "Mid string ender — block all of it, then punish." },
  ],
  Lili: [
    { move: "db+4 (Edelweiss)", minus: 24, crouching: true, note: "Her slow low. Block low and take the combo." },
    { move: "d+3+4 (Matterhorn Ascension)", minus: 21, note: "Committed mid; free launch on block." },
    { move: "ws3", minus: 21, note: "While-standing mid she uses after lows — punish it." },
    { move: "FC.df+3 (Horizon Slide)", minus: 18, crouching: true, note: "The slide; punish from crouch." },
  ],
  "Miary Zo": [
    { move: "FC.df+4 (Mpiady Mierona)", minus: 26, crouching: true, note: "Crouching low. Block low and punish from crouch." },
    { move: "db+3 (Daka Zavona)", minus: 26, crouching: true, note: "Long sweep — blocking it is a full combo." },
    { move: "f+1+2,1+2,3+4 (Oram-Baratra)", minus: 22, note: "String ender. Block all of it, then launch." },
    { move: "d+1+2 (Dandrok'ady)", minus: 17, note: "Committed mid she uses to close space." },
  ],
  Nina: [
    { move: "d,DF+4 (Wipe the Floor)", minus: 37, crouching: true, note: "Her big low. Block it and take everything." },
    { move: "d,df,f+3 (Sideslip)", minus: 20, crouching: true, note: "Her long low; punish from crouch." },
    { move: "db+3+4 (Geyser Cannon)", minus: 17, note: "Committed mid. Free launch on block." },
    { move: "3", minus: 16, note: "i14 high she pokes with. Duck it, or block and punish." },
  ],
  Paul: [
    { move: "d+4", minus: 31, crouching: true, note: "His fast low. Block low and punish from crouch." },
    { move: "qcf+2 (Phoenix Smasher)", minus: 17, note: "Deathfist. Every blocked one is a launch — this is the matchup." },
    { move: "f,F+3", minus: 17, note: "Running mid; punish it rather than backing off." },
    { move: "qcf+3 (Gengetsu)", minus: 14, crouching: true, note: "Demoman low. Punish from crouch, not standing." },
  ],
  Raven: [
    { move: "b+2,2,1+2 (Deadly Talon)", minus: 30, crouching: true, note: "Low ender. Block low and take the full combo." },
    { move: "BT.d+3 (Shinobi Cyclone)", minus: 26, crouching: true, note: "Back-turned low; punish from crouch." },
    { move: "FC.df+3+4 (Tornado Destruction)", minus: 23, crouching: true, note: "Crouching low commitment — free combo on block." },
    { move: "b+2,2,3 (Unicorn's Tail)", minus: 19, note: "Mid ender. Block all of it, then launch." },
  ],
  Reina: [
    { move: "SEN.3+4 (Yaksha Sweep)", minus: 29, crouching: true, note: "Sentai low. Block low and punish from crouch." },
    { move: "WGS.DF+4", minus: 23, crouching: true, note: "Her hellsweep. Same rule: block low, punish from crouch." },
    { move: "WGS.1 (Thunder God Fist)", minus: 22, note: "Wind God Step mid. Free launch when blocked." },
    {
      move: "WGS.2 (Wind God Fist)",
      minus: 10,
      note: "Non-electric only. Her EWGF is +5 — do not press after it.",
    },
  ],
  Shaheen: [
    { move: "FC.df,d,DF+3 (Sand Storm)", minus: 23, crouching: true, note: "The slide. Block low, punish from crouch." },
    { move: "db+3 (Snake's Bite)", minus: 17, crouching: true, note: "His main low; punish from crouch." },
    { move: "ws2 (Hawk Edge)", minus: 17, note: "While-standing mid he uses after lows. Punish it." },
    { move: "b+4 (Broken Mirage)", minus: 15, note: "Range mid; free punish on block." },
  ],
  Steve: [
    { move: "PAB.b+1", minus: 19, note: "Peekaboo mid. Blocking it hands you a launch." },
    { move: "qcf+2 (Low Cross Blaster)", minus: 18, crouching: true, note: "His low. Block low and punish from crouch." },
    { move: "d+2", minus: 18, crouching: true, note: "Poking low into pressure; punish from crouch." },
    { move: "u+2 (Dreadnought Uppercut)", minus: 15, note: "His launcher — blocking it flips the turn." },
  ],
  Victor: [
    { move: "IAI.d+1+2 (Espee Aventureuse)", minus: 29, crouching: true, note: "Stance low. Block low and take everything." },
    { move: "db+4 (Welcome Sweep)", minus: 26, crouching: true, note: "Slow sweep; punish from crouch." },
    { move: "b+1+4 (Dun Stallion)", minus: 21, note: "Committed mid. Free launch on block." },
    { move: "uf+4 (Chatoyant Courage)", minus: 19, note: "Jumping mid into special mid — punish the landing." },
  ],
  Xiaoyu: [
    { move: "AOP.3+4 (Sliding Firecracker)", minus: 33, crouching: true, note: "AOP slide. Block low and take the full combo." },
    { move: "df+3 (Phoenix Tail)", minus: 23, crouching: true, note: "Her long low; punish from crouch." },
    { move: "f+3,1,4 (Talons of Fury)", minus: 22, note: "Mid string ender. Block all of it, then launch." },
    { move: "f+1+2 (Clouded Peak)", minus: 16, note: "i12 mid she uses to steal turns — punish it." },
  ],
  Yoshimitsu: [
    { move: "db+3", minus: 25, crouching: true, note: "His sweep. Block low and punish from crouch." },
    { move: "1+4 (Soul Stealer)", minus: 20, note: "i6 mid, but the recovery is enormous on block." },
    { move: "f,F+3+4 (Reverse Cartwheel)", minus: 20, note: "Cartwheel approach; punish the landing." },
    { move: "d+3 (Low Sweep)", minus: 18, crouching: true, note: "Poking low; punish from crouch." },
  ],
  Zafina: [
    { move: "WR.f+4 (Tarantula Dive)", minus: 36, crouching: true, note: "Running low dive, -36 at its safest. Blocking it is a free round." },
    { move: "MNT.4,3 (Neti)", minus: 30, note: "Mantis mid ender. Block both hits, then launch." },
    { move: "d+3+4", minus: 37, crouching: true, note: "Harpoon Sweep. Block low and launch from crouch." },
    { move: "b+4,4", minus: 37, note: "Long-range kick pair. Wait for the second kick, then dash in and launch." },
    { move: "f+2,3,4", minus: 18, note: "Mid-high-mid string. Duck the second hit on recognition, or block the last mid and launch at −18." },
  ],
};

/** Guides label the player's own character "X (mirror)" in their matchup list. */
const MIRROR_ALIASES: Record<string, string> = {
  "Alisa (mirror)": "Alisa",
  "Dragunov (mirror)": "Dragunov",
  "Fahkumram (mirror)": "Fahkumram",
  "Feng (mirror)": "Feng",
  "Kazuya (mirror)": "Kazuya",
  "Lars (mirror)": "Lars",
  "Law (mirror)": "Law",
  "Nina (mirror)": "Nina",
  "Steve (mirror)": "Steve",
  "Victor (mirror)": "Victor",
  "Xiaoyu (mirror)": "Xiaoyu",
};

export const OPPONENT_PUNISHABLE_MOVES: Record<string, OpponentPunishableMove[]> = {
  ...OPPONENT_MOVES,
  // okizeme.gg/api/bob and /roger-jr, checked 2026-11-24.
  Bob: [
    { move: "f,n,d,DF+4", minus: 28, crouching: true, note: "Stagger low. Block low, then punish from crouch; check range." },
    { move: "db+3", minus: 12, crouching: true, note: "Liaison Spike low. Use a fitting while-standing punish." },
    { move: "db+4", minus: 12, crouching: true, note: "High-crushing low. Punish from crouch." },
    { move: "df+1,2", minus: 10, note: "Mid-mid elbow string. Block both hits before your i10 punish." },
  ],
  "Roger Jr.": [
    { move: "db+3", minus: 27, crouching: true, note: "Blocked low. Use a crouching launch punish in range." },
    { move: "db+4", minus: 19, note: "High-crushing mid, not a low. Punish standing after blocking it." },
    { move: "uf+4", minus: 13, note: "Rising Roo Kick. Take your i13 standing punish." },
    { move: "3,4", minus: 13, note: "Animal Sobat Combo. Block the second mid before punishing." },
    { move: "df+1,2", minus: 10, note: "Lovely Slap Combo. Completed mid-mid string is i10 punishable." },
  ],
  ...Object.fromEntries(
    Object.entries(MIRROR_ALIASES).map(([alias, base]) => [alias, OPPONENT_MOVES[base]]),
  ),
};

const GENERIC_FALLBACK: OpponentPunishableMove[] = [
  { move: "Blocked sweep", minus: 23, crouching: true, note: "Most sweeps sit around -23. Block low, then punish from crouch." },
  { move: "Blocked launcher", minus: 15, note: "Hopkicks and uppercuts land around -15 on block." },
  { move: "String ender", minus: 13, note: "Block the whole string before pressing — most enders finish around -13." },
];

export type ResolvedOpponentPunish = OpponentPunishableMove & {
  punish: string;
  /** True when the recommended punish launches for a full combo. */
  punishLaunches: boolean;
};

export type MatchupPunishmentData = {
  characterName: string;
  ladder: PunishTier[];
  crouchLadder: PunishTier[];
  whiffPunish: string;
  opponentName: string;
  opponentPunishes: ResolvedOpponentPunish[];
};

function mergeOpponentPunishes(opponentName: string): OpponentPunishableMove[] {
  const baseName = getMatchupDataName(opponentName);
  const base = OPPONENT_PUNISHABLE_MOVES[opponentName] ?? OPPONENT_PUNISHABLE_MOVES[baseName] ?? GENERIC_FALLBACK;
  const extra = EXTRA_OPPONENT_PUNISHES[baseName] ?? [];
  const seen = new Set<string>();
  const merged: OpponentPunishableMove[] = [];

  for (const entry of [...base, ...extra]) {
    const key = entry.move.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(entry);
  }

  return merged.sort((a, b) => b.minus - a.minus);
}

export function getMatchupPunishment(
  characterId: GuideCharacterId,
  opponentName: string,
): MatchupPunishmentData {
  const profile = CHARACTER_PROFILES[characterId];
  const moves = mergeOpponentPunishes(opponentName);

  return {
    characterName: profile.displayName,
    ladder: profile.ladder,
    crouchLadder: profile.crouchLadder,
    whiffPunish: profile.whiffPunish,
    opponentName,
    opponentPunishes: moves.map((entry) => {
      const tier = tierFor(profile, entry.minus, entry.crouching ?? false);
      return {
        ...entry,
        punish: tier.move,
        punishLaunches: tier.launch ?? false,
      };
    }),
  };
}
