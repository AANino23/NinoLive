"use client";

import { useMemo, useState } from "react";
import { GuideClipSection } from "../tekken/guide-clip-layout";
import { MatchupPunishmentSection } from "../tekken/matchup-punishment";
import {
  MatchupBeatAdviceSection,
  MatchupOpponentProfileSection,
} from "../tekken/matchup-opponent-sections";
import { getOkizemeDatabaseUrl as getOpponentOkizemeUrl } from "../tekken/opponent-clips";
import {
  ClipButtonLabel,
  GuideTabGlyph,
  MoveNotation,
  NotationLegend,
  SectionHeading,
  StepBadge,
} from "../tekken/guide-ui";

const OKIZEME_CHARACTER = "nina";

type Clip = {
  label: string;
  search: string;
};

type Drill = {
  title: string;
  summary: string;
  why: string;
  drill: string;
  cues: string[];
  clips: Clip[];
};

type ToolCard = {
  move: string;
  role: string;
  when: string;
  risk: string;
  clip: Clip;
};

type ClipPack = {
  title: string;
  notes: string;
  clips: Clip[];
};

type Secret = {
  title: string;
  tag: string;
  copy: string;
  route: string;
  counter: string;
  clips: Clip[];
};

type Matchup = {
  name: string;
  briefing: string;
  doThis: string[];
  dodge: string[];
  utilise: string[];
  avoid: string[];
};

const tabs = [
  { id: "dojo", label: "Dojo", icon: "12" },
  { id: "gameplan", label: "Gameplan", icon: "GP" },
  { id: "toolkit", label: "Toolkit", icon: "12" },
  { id: "clips", label: "Clips", icon: "REC" },
  { id: "secrets", label: "Secrets", icon: "EX" },
  { id: "matchups", label: "Matchups", icon: "VS" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const dojoDrills: Drill[] = [
  {
    title: "df+1 uppercut as the safe starter",
    summary:
      "df+1 is Nina's honest mid. It is only -1 on block, so she can poke, stay safe, and keep the turn without needing a read.",
    why: "If df+1 is not automatic you end up pressing riskier buttons just to start offence. Every round Nina wins starts with a safe mid that makes them block first.",
    drill:
      "For five minutes play only df+1, a backdash, and one follow-up. After each blocked df+1 choose f+3, b+1, or a throw — never the same option twice in a row.",
    cues: [
      "df+1 is -1 on block: you are safe, not plus.",
      "Hit confirm into your launcher — do not keep poking after a clean hit.",
      "Stop repeating df+1 once they start ducking or stepping it.",
    ],
    clips: [
      { label: "Watch df+1", search: "df+1" },
      { label: "Watch f+3", search: "f+3" },
      { label: "Watch b+1", search: "b+1" },
    ],
  },
  {
    title: "f+3 Siren's Kiss on block",
    summary:
      "f+3 is plus on block and launches on hit. It is the move that turns a safe poke into real pressure and a combo.",
    why: "A plus-on-block launcher forces them to respect it. If you only ever throw it raw it loses to a duck or sidestep; condition it behind df+1 and it becomes the engine of your offence.",
    drill:
      "From mid-range rotate df+1 into f+3, then one tempo-disrupting option such as b+1 or a throw. Track how often the second hit of f+3 gets ducked.",
    cues: [
      "f+3 is plus on block, so keep your turn and mix the next button.",
      "Confirm launches fully — do not drop damage on hit.",
      "If they duck it, switch to mids and throws instead of repeating.",
    ],
    clips: [
      { label: "Watch f+3", search: "f+3" },
      { label: "Watch df+1", search: "df+1" },
      { label: "Watch b+1", search: "b+1" },
    ],
  },
  {
    title: "b+1 and 1,2 to win the close fight",
    summary:
      "b+1 is an i12 high with a plus-on-hit result, and 1,2 is the i10 string that wins the fastest exchanges.",
    why: "Nina lives at close range where frames decide who plays. Knowing when b+1 or 1,2 is the correct interrupt stops you pressing losing buttons on their plus frames.",
    drill:
      "Set the dummy to -5, -8, and -12 strings. Take 1,2 for -10 and below i10 gaps, and b+1 for the i12 gap, and note which minus numbers each one covers.",
    cues: [
      "1,2 is your fastest interrupt at i10.",
      "b+1 is high — it whiffs on crouching opponents.",
      "Do not mash after a launched hit; confirm first.",
    ],
    clips: [
      { label: "Watch 1,2", search: "1,2" },
      { label: "Watch b+1", search: "b+1" },
      { label: "Watch 4,3", search: "4,3" },
    ],
  },
  {
    title: "d,df,f+1 Hellbringer counter-hit tool",
    summary:
      "Hellbringer is a plus-on-block high that counter-hits for huge damage. It is Nina's punish-the-habit move.",
    why: "It is high, so it loses to ducking and to opponents already crouching. Use it to punish people who press buttons after your safe pokes, not as a neutral opener.",
    drill:
      "After a blocked df+1 or f+3, wait for the dummy to press, then throw d,df,f+1. Confirm the counter-hit launch route until it is automatic.",
    cues: [
      "d,df,f+1 beats a button press, not a block.",
      "Do not throw it if they have been ducking.",
      "Practise the CH confirm so you never waste the hit.",
    ],
    clips: [
      { label: "Watch d,df,f+1", search: "d,df,f+1" },
      { label: "Watch df+1", search: "df+1" },
      { label: "Watch f+3", search: "f+3" },
    ],
  },
  {
    title: "Lows: df+3 mid, d,df,f+3 and Wipe the Floor",
    summary:
      "df+3 is the quick mid, d,df,f+3 is the long low, and d,DF+4 is the huge delayed low. Each one has a very different cost on block.",
    why: "Wipe the Floor is -37 on block, so a single blocked use is a full-punish. Nina players who spam the big low lose rounds; the good ones use it as a read after conditioning.",
    drill:
      "In training mode block each low and punish it for real. Learn that d,DF+4 costs a full launch, d,df,f+3 is still heavily minus, and df+3 only -11.",
    cues: [
      "df+3 is the cheap mid — safe enough to use often.",
      "d,df,f+3 is a read, not a string ender.",
      "d,DF+4 only against a clearly guessing opponent.",
    ],
    clips: [
      { label: "Watch df+3", search: "df+3" },
      { label: "Watch d,df,f+3", search: "d,df,f+3" },
      { label: "Watch d,DF+4", search: "d,DF+4" },
    ],
  },
  {
    title: "ws2 and uf+3 launch punishes",
    summary:
      "ws2 is the palm uppercut that launches from crouch, and uf+3 is the i14 launching kick from standing block.",
    why: "Every i14 launch you drop is a round you gave back. Nina's fast launchers are the reason she is feared at close range — know the frame each one covers.",
    drill:
      "Set the dummy to -10, -13, and -15 strings. Practise 1,2 at i10, uf+3 at i14, and ws2 from crouch after a low until each one comes out with no thought.",
    cues: [
      "uf+3 launches at i14 from standing block.",
      "ws2 is the crouch-launch answer to blocked lows.",
      "Do not take db+3+4 unless it is a guaranteed -18 gap.",
    ],
    clips: [
      { label: "Watch uf+3", search: "uf+3" },
      { label: "Watch ws2", search: "ws2" },
      { label: "Watch db+3+4", search: "db+3+4" },
    ],
  },
  {
    title: "Heat Kiss Shot pressure",
    summary:
      "Heat turns Nina's string endings into Kiss Shot combos, and H.2+3 is the Heat smash that opens up a wall-side round.",
    why: "Heat is only worth its timer when you already have momentum. Spending it to escape a bad spot wastes the strongest resource Nina has.",
    drill:
      "Activate Heat only after a confirmed launch, wall-splat, or clear read. Loop one Heat string into H.2+3 and one into a Kiss Shot ender per opening.",
    cues: [
      "Heat belongs on momentum, not recovery.",
      "H.2+3 is the smash — save it for a clear opening.",
      "Do not burn Heat trying to fix bad spacing.",
    ],
    clips: [
      { label: "Watch H.2+3", search: "H.2+3" },
      { label: "Watch H.f+3+4,2", search: "H.f+3+4,2" },
      { label: "Watch df+1", search: "df+1" },
    ],
  },
];

const gameplan = [
  {
    title: "Close range is home",
    copy:
      "Nina wants range 0 and the wall. Use df+1 and f+3 to make them respect you, step in with b+1 and 1,2, and keep them guessing at the distance where her frames beat theirs.",
  },
  {
    title: "df+1 starts, f+3 keeps the turn",
    copy:
      "df+1 is safe and f+3 is plus on block. Chain the honest pokes first, then mix throws, mids, and the occasional low. Do not skip the pokes and throw out raw launchers.",
  },
  {
    title: "Lows are reads, not strings",
    copy:
      "d,DF+4 is -37 on block and d,df,f+3 is still heavily minus. Condition mids and throws first, then show a low only when they are clearly standing.",
  },
  {
    title: "Punish everything you can",
    copy:
      "Nina's i10, i14, and crouch launchers make her one of the best punishers in the game. Take the right tier every time — a dropped punish gives them a free turn.",
  },
  {
    title: "Spend Heat on momentum",
    copy:
      "Heat Kiss Shot combos and H.2+3 are strongest after a confirmed launch or wall-splat. Do not use Heat to recover from losing neutral.",
  },
];

const toolkit: ToolCard[] = [
  {
    move: "df+1",
    role: "Safe mid poke and main starter",
    when: "Use it to check approaches and start every round of offence. It is only -1 on block.",
    risk: "It is not a launcher. If they duck or step it, stop repeating and change layers.",
    clip: { label: "Play df+1", search: "df+1" },
  },
  {
    move: "f+3",
    role: "Plus-on-block launcher",
    when: "Use it after df+1 when they hesitate. Launches on hit and keeps your turn on block.",
    risk: "It is a high-hitting string and loses to ducking. Do not throw it on cooldown.",
    clip: { label: "Play f+3", search: "f+3" },
  },
  {
    move: "d,df,f+1",
    role: "Hellbringer counter-hit punish",
    when: "Use it when they press after your safe pokes. Plus on block and huge on counter hit.",
    risk: "High-hitting. A crouching opponent whiffs it and punishes you.",
    clip: { label: "Play d,df,f+1", search: "d,df,f+1" },
  },
  {
    move: "b+1 / 1,2",
    role: "Fast interrupts",
    when: "Use 1,2 at i10 and b+1 at i12 to win the close-range exchange.",
    risk: "Both are high. Do not throw them against a known ducker.",
    clip: { label: "Play b+1", search: "b+1" },
  },
  {
    move: "df+3 / d,df,f+3",
    role: "Mid and long-low mix",
    when: "Use df+3 as a cheap mid and d,df,f+3 as a read after conditioning.",
    risk: "d,df,f+3 is heavily minus on block. Know the punish before you throw it.",
    clip: { label: "Play d,df,f+3", search: "d,df,f+3" },
  },
  {
    move: "d,DF+4",
    role: "Wipe the Floor big low",
    when: "Use it only after a clear read. It hits very hard on hit.",
    risk: "-37 on block is a full-combo punish. One block ends your turn.",
    clip: { label: "Play d,DF+4", search: "d,DF+4" },
  },
  {
    move: "uf+3 / ws2",
    role: "Launch punishes",
    when: "Use uf+3 at i14 from standing block and ws2 from crouch after a blocked low.",
    risk: "Over-punishing with db+3+4 on a smaller gap gets you launched.",
    clip: { label: "Play ws2", search: "ws2" },
  },
  {
    move: "f,F+2 / f,F+1+2",
    role: "Sunset Strike and Bombshell Blast",
    when: "Use them as whiff punishes and wall-carry launchers once you have a read.",
    risk: "Both whiff badly if thrown raw. Save them for confirmed approaches.",
    clip: { label: "Play f,F+2", search: "f,F+2" },
  },
];

const clipPacks: ClipPack[] = [
  {
    title: "Pressure pack",
    notes: "The df+1 and f+3 tools that make Nina feel suffocating at close range.",
    clips: [
      { label: "df+1", search: "df+1" },
      { label: "f+3", search: "f+3" },
      { label: "b+1", search: "b+1" },
      { label: "d,df,f+1", search: "d,df,f+1" },
    ],
  },
  {
    title: "Mix pack",
    notes: "Review these when mids and throws are not landing.",
    clips: [
      { label: "df+3", search: "df+3" },
      { label: "d,df,f+3", search: "d,df,f+3" },
      { label: "d,DF+4", search: "d,DF+4" },
      { label: "1+2", search: "1+2" },
    ],
  },
  {
    title: "Punish pack",
    notes: "The launchers worth drilling until they are automatic.",
    clips: [
      { label: "1,2", search: "1,2" },
      { label: "uf+3", search: "uf+3" },
      { label: "ws2", search: "ws2" },
      { label: "db+3+4", search: "db+3+4" },
      { label: "f,F+2", search: "f,F+2" },
    ],
  },
  {
    title: "Heat pack",
    notes: "The Kiss Shot and smash routes that steal rounds once you already have momentum.",
    clips: [
      { label: "H.2+3", search: "H.2+3" },
      { label: "H.f+3+4,2", search: "H.f+3+4,2" },
      { label: "H.ws1,1+2", search: "H.ws1,1+2" },
      { label: "df+1", search: "df+1" },
    ],
  },
];

const secrets: Secret[] = [
  {
    title: "df+1 is the real character",
    tag: "Core identity",
    copy:
      "Kiss Shot combos are the flashy part. df+1 is the move that actually makes opponents block and sets up everything else. If the poke is sloppy, Nina feels fair.",
    route:
      "Practise df+1 from close range. On block, f+3 or b+1. On a whiff, punish with uf+3 or f,F+2. Never open with a low before they have blocked something.",
    counter:
      "If they start ducking, switch to mids and throws. Do not keep poking into a crouch.",
    clips: [
      { label: "df+1", search: "df+1" },
      { label: "f+3", search: "f+3" },
      { label: "uf+3", search: "uf+3" },
    ],
  },
  {
    title: "f+3 is plus, not a free launcher",
    tag: "Range rule",
    copy:
      "f+3 keeps your turn on block, but it is high and loses to a duck. Strong Ninas condition it behind df+1; weak ones throw it on cooldown.",
    route:
      "df+1, then f+3 when they hesitate. On block, you keep the turn — mix a throw or b+1. On hit, confirm the full launch.",
    counter:
      "If they duck it every time, stop throwing it and use df+3 and throws instead.",
    clips: [
      { label: "f+3", search: "f+3" },
      { label: "df+3", search: "df+3" },
      { label: "1+2", search: "1+2" },
    ],
  },
  {
    title: "Wipe the Floor is a read, never a habit",
    tag: "Low rule",
    copy:
      "d,DF+4 is -37 on block and is the single most punishable thing she has. A good opponent only needs to see it once.",
    route:
      "Show it after a long stretch of mids and throws, when they are clearly standing. If they block, stop for the rest of the round.",
    counter:
      "If they start crouching on the tell, go back to mids and throws.",
    clips: [
      { label: "d,DF+4", search: "d,DF+4" },
      { label: "d,df,f+3", search: "d,df,f+3" },
      { label: "df+3", search: "df+3" },
    ],
  },
  {
    title: "Take the right punish tier",
    tag: "Punish secret",
    copy:
      "Everyone knows Nina hits hard. Fewer remember uf+3 starts at i14 and ws2 is the crouch answer. Taking the wrong tier drops the combo.",
    route:
      "Label the minus first, then pick 1,2 at i10, uf+3 at i14, or ws2 from crouch. Save db+3+4 for clear -18 gaps.",
    counter:
      "If they stop giving you big gaps, go back to df+1 and f+3 instead of fishing for launches.",
    clips: [
      { label: "1,2", search: "1,2" },
      { label: "uf+3", search: "uf+3" },
      { label: "ws2", search: "ws2" },
    ],
  },
  {
    title: "Hellbringer punishes impatience",
    tag: "Mindgame",
    copy:
      "d,df,f+1 is plus on block and counter-hits for half a life bar. Use it to punish people who press after your safe pokes, not to open turtles.",
    route:
      "df+1 block, pause, then d,df,f+1 when you read a button. If they backdash, walk them down with b+1.",
    counter:
      "If they start ducking, drop the high and take df+3 and throws.",
    clips: [
      { label: "d,df,f+1", search: "d,df,f+1" },
      { label: "df+1", search: "df+1" },
      { label: "b+1", search: "b+1" },
    ],
  },
  {
    title: "Heat makes pressure expensive to block",
    tag: "Heat rule",
    copy:
      "Heat Kiss Shot enders make every string more dangerous. Use it after a confirmed launch or wall-splat, not as a reset after you lost spacing.",
    route:
      "Activate Heat after a launch. Show one df+1, then a Kiss Shot ender or H.2+3. Keep chip damage running between attempts.",
    counter:
      "If they start ducking Heat routes, interrupt with df+1 and throws. Heat is a layer, not a win button.",
    clips: [
      { label: "H.2+3", search: "H.2+3" },
      { label: "H.f+3+4,2", search: "H.f+3+4,2" },
      { label: "df+1", search: "df+1" },
    ],
  },
];

const matchupNames = [
  "Alisa",
  "Anna",
  "Armor King",
  "Asuka",
  "Azucena",
  "Bryan",
  "Claudio",
  "Clive",
  "Devil Jin",
  "Dragunov",
  "Eddy",
  "Fahkumram",
  "Feng",
  "Heihachi",
  "Hwoarang",
  "Jack-8",
  "Jin",
  "Jun",
  "Kazuya",
  "King",
  "Kuma / Panda",
  "Kunimitsu",
  "Lars",
  "Law",
  "Lee",
  "Leo",
  "Leroy",
  "Lidia",
  "Lili",
  "Miary Zo",
  "Nina (mirror)",
  "Paul",
  "Raven",
  "Reina",
  "Shaheen",
  "Steve",
  "Victor",
  "Xiaoyu",
  "Yoshimitsu",
  "Zafina",
] as const;

const matchupOverrides: Partial<
  Record<(typeof matchupNames)[number], Partial<Matchup>>
> = {
  Alisa: {
    briefing:
      "She wants to leave and return with chainsaws. Nina wins by checking her approach with df+1, blocking the chainsaw first, and launching the identified ender.",
    doThis: [
      "Use df+1 and movement to punish her linear approach tools.",
      "Block chainsaws first, then punish the identified ender with uf+3 or ws2.",
    ],
    dodge: [
      "Sidestep her rocket approaches and launch the landing.",
      "Backdash after blocked DESTINY sequences instead of mashing.",
    ],
    utilise: [
      "f,F+2 when she hesitates after a whiffed high.",
      "Throws once she starts waiting for chainsaw timing.",
    ],
    avoid: [
      "Do not throw d,DF+4 into DES without knowing the gap.",
      "Do not chase her backdash with committed strings.",
    ],
  },
  Asuka: {
    briefing:
      "Parries eat greedy strings. Nina wins with single-hit df+1 pokes, mids that are hard to parry, and throws once Asuka starts holding for reversal.",
    doThis: [
      "Stagger df+1 and f+3 instead of finishing strings.",
      "Throw when she starts waiting for your kick timing.",
    ],
    dodge: [
      "Duck her obvious high panic buttons, then launch.",
      "Step her linear hopkicks and punish recovery.",
    ],
    utilise: [
      "uf+3 against predictable whiffs after your poke.",
      "Throws and low mixes once she is parry-hunting.",
    ],
    avoid: [
      "Do not autopilot f+3 into reversal.",
      "Do not repeat the same string timing every time.",
    ],
  },
  Bryan: {
    briefing:
      "Bryan wants kick range and counter-hit fishing. Nina wins by closing the gap safely, punishing his minus kicks, and staying inside where he is weakest.",
    doThis: [
      "Block his keepout kicks, then punish with uf+3 or ws2.",
      "Walk in behind df+1 and sit at range 0.",
    ],
    dodge: [
      "Sidestep the linear kicks and launch the whiff.",
      "Duck his highs and punish from crouch.",
    ],
    utilise: [
      "b+1 and 1,2 inside kick range.",
      "Throws once he starts hesitating at close range.",
    ],
    avoid: [
      "Do not run straight at him at mid-range.",
      "Do not throw d,DF+4 into his CH-fishing habits.",
    ],
  },
  Dragunov: {
    briefing:
      "Dragunov wins with high-damage pressure and big counter hits. Nina wins by staying safe on block, punishing his minus strings, and refusing to trade.",
    doThis: [
      "Block first, then punish the identified minus move with uf+3 or ws2.",
      "Use df+1 to check approaches without trading.",
    ],
    dodge: [
      "Sidestep his linear strings and launch the whiff.",
      "Backdash his big moves rather than blocking everything.",
    ],
    utilise: [
      "d,df,f+1 when he presses after your safe poke.",
      "Throws against his turtling.",
    ],
    avoid: [
      "Do not press buttons on his plus frames.",
      "Do not trade with heavy counter-hit moves.",
    ],
  },
  Fahkumram: {
    briefing:
      "His pressure is slow and punishable but hits hard. Nina wins by blocking, taking the right punish tier, and not getting greedy.",
    doThis: [
      "Punish every blocked slow string with uf+3 or ws2.",
      "Use df+1 and f+3 to keep him from building rhythm.",
    ],
    dodge: [
      "Sidestep his linear moves and punish the whiff.",
      "Duck highs and punish from crouch.",
    ],
    utilise: [
      "Throws when he starts waiting.",
      "f,F+2 on whiffed attacks.",
    ],
    avoid: [
      "Do not press into his strings.",
      "Do not use d,DF+4 into his turtle.",
    ],
  },
  Hwoarang: {
    briefing:
      "His stance movement is hard to read but unsafe if you block. Nina wins by blocking the first kick and punishing stance exits.",
    doThis: [
      "Block first, then punish the identified minus move.",
      "Use df+1 to check his stance entries.",
    ],
    dodge: [
      "Duck his highs and launch from crouch with ws2.",
      "Backdash his stance approach and punish the whiff.",
    ],
    utilise: [
      "uf+3 against his slower stance moves.",
      "Throws once he stops respecting your pokes.",
    ],
    avoid: [
      "Do not press during his plus stance transitions.",
      "Do not throw highs into low-profile stances.",
    ],
  },
  Kazuya: {
    briefing:
      "Kazuya wins with electrics and hellsweep. Nina wins by blocking, punishing his minus moves, and never trading into his launchers.",
    doThis: [
      "Block his mids and punish the minus ones with uf+3.",
      "Use df+1 and f+3 to control the range.",
    ],
    dodge: [
      "Duck his highs and launch from crouch.",
      "Sidestep his linear moves.",
    ],
    utilise: [
      "Throws against his turtling.",
      "d,df,f+1 when he presses after your safe pokes.",
    ],
    avoid: [
      "Do not press on his plus frames.",
      "Do not throw d,DF+4 into his hellsweep punish habits.",
    ],
  },
  King: {
    briefing:
      "King wants to grab you and win with damage. Nina wins by breaking throws, punishing his minus strings, and not standing still.",
    doThis: [
      "Learn his throw breaks and use them consistently.",
      "Punish his minus strings with uf+3 or ws2.",
    ],
    dodge: [
      "Sidestep his linear grabs.",
      "Backdash his big swings and launch the whiff.",
    ],
    utilise: [
      "df+1 and f+3 to keep him honest at range.",
      "Throws of your own once he stops respecting them.",
    ],
    avoid: [
      "Do not stand still at range 0.",
      "Do not trade with his grab mixups.",
    ],
  },
  Leroy: {
    briefing:
      "Leroy's stance mixes punish greedy play. Nina wins by blocking, labelling the stance, and punishing the minus exits.",
    doThis: [
      "Block first, then punish the identified minus move.",
      "Use df+1 to check stance entries.",
    ],
    dodge: [
      "Duck his highs and launch from crouch.",
      "Sidestep his linear moves.",
    ],
    utilise: [
      "uf+3 against his slower exits.",
      "Throws once he stops respecting your pokes.",
    ],
    avoid: [
      "Do not press on his stance plus frames.",
      "Do not use d,DF+4 into his turtle.",
    ],
  },
  Lili: {
    briefing:
      "Lili's evasive stance movement dodges naive highs. Nina wins with mids, throws, and punishing her stance exits.",
    doThis: [
      "Use df+1 and mids instead of highs.",
      "Punish her stance exits on block.",
    ],
    dodge: [
      "Do not chase her backdash with committed strings.",
      "Step her linear approach.",
    ],
    utilise: [
      "Throws when she starts waiting.",
      "uf+3 against whiffed moves.",
    ],
    avoid: [
      "Do not throw highs into her low-profile moves.",
      "Do not use d,DF+4 into her block.",
    ],
  },
  "Nina (mirror)": {
    briefing:
      "Mirror Ninas fight for the first safe poke and the first wall. Win by keeping df+1 honest, blocking the first low, and taking the full punish.",
    doThis: [
      "Use df+1 and b+1 to win close-range exchanges.",
      "Block d,DF+4 and d,df,f+3 and take the full punish.",
    ],
    dodge: [
      "Duck her highs and launch from crouch.",
      "Backdash her big lows and punish the whiff.",
    ],
    utilise: [
      "Throws when she starts waiting for your pokes.",
      "Wall carry once you have the lead.",
    ],
    avoid: [
      "Do not throw d,DF+4 before she blocks one.",
      "Do not press on her plus frames.",
    ],
  },
  Paul: {
    briefing:
      "Paul's damage rides on committal moves. Nina wins by blocking Deathfist, punishing it with a full launch, and refusing to trade.",
    doThis: [
      "Block his Phoenix Smasher and punish with a full launch.",
      "Use df+1 and f+3 to stop his approach.",
    ],
    dodge: [
      "Sidestep his linear moves.",
      "Backdash his big swings.",
    ],
    utilise: [
      "ws2 from crouch after his lows.",
      "Throws once he starts hesitating.",
    ],
    avoid: [
      "Do not press into his plus frames.",
      "Do not throw highs into his crouching mix.",
    ],
  },
  Steve: {
    briefing:
      "Steve weaves and counter-hits. Nina wins by mixing mids and throws, punishing his minus strings, and not whiffing highs.",
    doThis: [
      "Use mids and throws instead of highs.",
      "Punish his minus strings with uf+3 or ws2.",
    ],
    dodge: [
      "Duck his highs and punish from crouch.",
      "Step his linear moves.",
    ],
    utilise: [
      "d,df,f+1 when he presses after your safe pokes.",
      "df+3 to catch his weaves.",
    ],
    avoid: [
      "Do not throw highs while he is weaving.",
      "Do not repeat the same string.",
    ],
  },
  Xiaoyu: {
    briefing:
      "Xiaoyu's stance mixups are hard to read but weak to a good block. Nina wins by blocking first and punishing the exits.",
    doThis: [
      "Block first, then label the move.",
      "Punish stance exits on block.",
    ],
    dodge: [
      "Do not chase her stance retreats with committed strings.",
      "Step her linear approach.",
    ],
    utilise: [
      "Throws when she starts waiting.",
      "uf+3 against whiffed moves.",
    ],
    avoid: [
      "Do not throw highs into low-profile stances.",
      "Do not press on her plus frames.",
    ],
  },
  Zafina: {
    briefing:
      "Inconsistent hitboxes and low-profile stances eat lazy highs. Nina wins with mids, df+1 on reads, and throws once she is pinned.",
    doThis: [
      "Use df+1, movement, and mids that actually touch mantis/tarantula.",
      "Punish stance lows on block every time.",
    ],
    dodge: [
      "Do not chase her stance retreats with committed strings.",
      "Block first when the stance is unfamiliar, then label the low.",
    ],
    utilise: [
      "Throws and f,F+2 when she starts waiting.",
      "df+3 mix at the wall where her movement dies.",
    ],
    avoid: [
      "Do not throw highs into low-profile stances.",
      "Do not insist on f+3 if it is already whiffing the stance.",
    ],
  },
};

const defaultMatchups: Record<(typeof matchupNames)[number], Matchup> =
  Object.fromEntries(
    matchupNames.map((name) => [
      name,
      {
        name,
        briefing: `${name} is a loading-screen fundamentals check for Nina: safe df+1 poke, plus-on-block f+3, fast launch punishes, and lows only after they block.`,
        doThis: [
          "Start with single-hit df+1 pokes before committing to strings.",
          "Punish blocked minus moves with uf+3 or ws2 every time.",
        ],
        dodge: [
          "Sidestep committed strings instead of trading at their range.",
          "Backdash after blocked pressure instead of mashing.",
        ],
        utilise: [
          "d,df,f+1 and f,F+2 once they start pressing buttons.",
          "Throws and mids after plus frames.",
        ],
        avoid: [
          "Do not throw d,DF+4 as a raw neutral opener.",
          "Do not autopilot f+3 where their duck-launch lives.",
        ],
      },
    ]),
  ) as Record<(typeof matchupNames)[number], Matchup>;

const matchups: Matchup[] = matchupNames.map((name) => ({
  ...defaultMatchups[name],
  ...(matchupOverrides[name] ?? {}),
  name,
}));

function getOkizemeUrl(search: string) {
  return `https://okizeme.gg/database/nina?search=${encodeURIComponent(search)}`;
}

function getClipDatabaseUrl(search: string, characterSlug = OKIZEME_CHARACTER) {
  if (characterSlug === OKIZEME_CHARACTER) {
    return getOkizemeUrl(search);
  }

  return getOpponentOkizemeUrl(characterSlug, search);
}

function ClipButton({
  clip,
  clipKey,
  activeClipKey,
  onPlay,
}: {
  clip: Clip;
  clipKey: string;
  activeClipKey: string | null;
  onPlay: (clipKey: string, clip: Clip) => void;
}) {
  const isActive = activeClipKey === clipKey;

  return (
    <button
      type="button"
      onClick={() => onPlay(clipKey, clip)}
      className={`rounded-2xl border px-3 py-2 text-sm transition ${
        isActive
          ? "border-rose-300 bg-rose-300 text-slate-950 shadow-lg shadow-rose-950/20"
          : "border-rose-400/35 bg-rose-400/5 text-rose-700 hover:border-rose-300 hover:bg-rose-400/10 hover:text-slate-950"
      }`}
    >
      <ClipButtonLabel label={clip.label} accent="rose" active={isActive} />
    </button>
  );
}

export function NinaGuide() {
  const [activeTab, setActiveTab] = useState<TabId>("dojo");
  const [activeClip, setActiveClip] = useState<{
    clipKey: string;
    clip: Clip;
    characterSlug?: string;
  } | null>(null);
  const [activeMatchupName, setActiveMatchupName] = useState<string | null>(
    null,
  );

  const activeClipKey = activeClip?.clipKey ?? null;
  const activeMatchup = useMemo(
    () => matchups.find((matchup) => matchup.name === activeMatchupName) ?? null,
    [activeMatchupName],
  );

  function playClip(
    clipKey: string,
    clip: Clip,
    characterSlug = OKIZEME_CHARACTER,
  ) {
    setActiveClip((currentClip) =>
      currentClip?.clipKey === clipKey ? null : { clipKey, clip, characterSlug },
    );
  }

  const activeCopy = useMemo(() => {
    switch (activeTab) {
      case "dojo":
        return "Daily reps for df+1 poke, plus-on-block f+3, fast launch punishes, and lows only after they block.";
      case "gameplan":
        return "A short round map: safe poke, plus frames, punish, then lows once they respect you.";
      case "toolkit":
        return "The moves worth recognising fast, with a clean reminder of value and risk.";
      case "clips":
        return "Visual packs for pressure tools, mix threats, punishes, and Heat routes.";
      case "secrets":
        return "The habits that make Nina unfair, presented as short study cards.";
      case "matchups":
        return "Pick a character for a quick loading-screen plan and fast action cards.";
      default:
        return "";
    }
  }, [activeTab]);

  return (
    <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-8">
      <section className="rounded-3xl border border-slate-200 bg-white/85 p-4 shadow-xl shadow-slate-300/40 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-600">
          Tekken 8
        </p>
        <div className="mt-3 flex flex-col gap-4 sm:mt-4 sm:gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Nina Assassin Lab
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Nina wins when safe pokes and plus-on-block pressure make
              opponents guess at close range. This guide leans on visual move chips, shorter drill
              cards, and live clips instead of long notes.
            </p>
          </div>
          <div className="rounded-2xl border border-rose-400/25 bg-rose-400/10 px-4 py-3 text-sm text-rose-700">
            Focus: df+1 poke, f+3 plus frames, uf+3 / ws2 punishes, conditioned lows
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2 rounded-3xl border border-slate-200 bg-white/90 p-2 shadow-inner shadow-slate-200/70 sm:mt-8 sm:gap-3 lg:grid-cols-3">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setActiveClip(null);
                }}
                className={`group rounded-2xl border p-3 text-left transition ${
                  isActive
                    ? "border-rose-300/70 bg-rose-300 text-slate-950"
                    : "border-slate-200 bg-white/70 text-slate-600 hover:border-rose-300/40 hover:bg-white hover:text-slate-950"
                }`}
              >
                <span className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:items-center sm:gap-3 sm:text-left">
                  <GuideTabGlyph tabId={tab.id} accent="rose" active={isActive} />
                  <span>
                    <span className="block text-[0.8rem] font-semibold sm:text-sm">
                      {tab.label}
                    </span>
                    <span
                      className={`mt-1 hidden text-[0.65rem] font-semibold uppercase tracking-[0.28em] sm:block ${
                        isActive ? "text-slate-800" : "text-slate-500"
                      }`}
                    >
                      {isActive ? "Selected" : "Open tab"}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-500">
          {activeCopy}
        </p>

        <NotationLegend className="mt-6" />
      </section>

      {activeTab === "dojo" ? (
        <section className="space-y-6">
          <SectionHeading
            eyebrow="Dojo"
            title="Daily Nina drills"
            copy="Run these as isolated reps. Each card focuses on one poke, kick, or punish idea so the clips can do the teaching."
            accent="rose"
          />
          <GuideClipSection
            accent="rose"
            characterSlug={OKIZEME_CHARACTER}
            activeClip={activeClip}
            onDismiss={() => setActiveClip(null)}
            getHref={getClipDatabaseUrl}
          >
              {dojoDrills.map((drill) => (
                <article
                  key={drill.title}
                  className="rounded-3xl border border-slate-200 bg-white/80 p-4 sm:p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-600">
                    Drill board
                  </p>
                  <h3 className="text-xl font-semibold text-slate-950">
                    {drill.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    {drill.summary}
                  </p>
                  <div className="mt-5 grid gap-4 lg:grid-cols-2">
                    <div className="rounded-2xl border border-rose-300/15 bg-rose-300/5 p-3 sm:p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-600">
                        Why it matters
                      </p>
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {drill.why}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white/85 p-3 sm:p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-700">
                        Run this
                      </p>
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {drill.drill}
                      </p>
                    </div>
                  </div>
                  <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-600">
                    {drill.cues.map((cue) => (
                      <li
                        key={cue}
                        className="rounded-2xl border border-slate-200 bg-slate-100/80 px-3 py-3"
                      >
                        {cue}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {drill.clips.map((clip) => (
                      <ClipButton
                        key={`${drill.title}-${clip.search}`}
                        clip={clip}
                        clipKey={`dojo-${drill.title}-${clip.search}`}
                        activeClipKey={activeClipKey}
                        onPlay={playClip}
                      />
                    ))}
                  </div>
                </article>
              ))}
          </GuideClipSection>
        </section>
      ) : null}

      {activeTab === "gameplan" ? (
        <section className="space-y-6">
          <SectionHeading
            eyebrow="Gameplan"
            title="How Nina should feel"
            copy="The opponent should block first. Once they finally respect df+1, f+3 and df+2 finish the round."
            accent="rose"
          />
          <div className="grid gap-4 lg:grid-cols-2">
            {gameplan.map((step, index) => (
              <article
                key={step.title}
                className="rounded-3xl border border-slate-200 bg-white/80 p-4 sm:p-6"
              >
                <StepBadge step={index + 1} accent="rose" />
                <h3 className="mt-4 text-xl font-semibold text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {step.copy}
                </p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {activeTab === "toolkit" ? (
        <section className="space-y-6">
          <SectionHeading
            eyebrow="Toolkit"
            title="The tools doing the real damage"
            copy="These are the moves to recognise on sight. Learn the shape, then use the clip to refresh the timing."
            accent="rose"
          />
          <GuideClipSection
            accent="rose"
            characterSlug={OKIZEME_CHARACTER}
            activeClip={activeClip}
            onDismiss={() => setActiveClip(null)}
            getHref={getClipDatabaseUrl}
            contentClassName="md:grid-cols-2"
          >
              {toolkit.map((tool) => (
                <article
                  key={tool.move}
                  className="rounded-3xl border border-slate-200 bg-white/80 p-4 sm:p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-600">
                    {tool.role}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <MoveNotation notation={tool.move} accent="rose" size="lg" />
                    <ClipButton
                      clip={tool.clip}
                      clipKey={`toolkit-${tool.move}-${tool.clip.search}`}
                      activeClipKey={activeClipKey}
                      onPlay={playClip}
                    />
                  </div>
                  <div className="mt-5 grid gap-3">
                    <div className="rounded-2xl border border-rose-300/15 bg-rose-300/5 p-3 sm:p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-600">
                        When to use it
                      </p>
                      <p className="mt-3 text-sm leading-6 text-slate-700">
                        {tool.when}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-rose-300/15 bg-rose-300/5 p-3 sm:p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-600">
                        What loses
                      </p>
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {tool.risk}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
          </GuideClipSection>
        </section>
      ) : null}

      {activeTab === "clips" ? (
        <section className="space-y-6">
          <SectionHeading
            eyebrow="Clips"
            title="Embedded Nina clip packs"
            copy="Use these as quick visual presets for the moves you should actually be drilling."
            accent="rose"
          />
          <GuideClipSection
            accent="rose"
            characterSlug={OKIZEME_CHARACTER}
            activeClip={activeClip}
            onDismiss={() => setActiveClip(null)}
            getHref={getClipDatabaseUrl}
            contentClassName="lg:grid-cols-2"
          >
              {clipPacks.map((pack) => (
                <article
                  key={pack.title}
                  className="rounded-3xl border border-slate-200 bg-white/80 p-4 sm:p-6"
                >
                  <h3 className="text-xl font-semibold text-slate-950">
                    {pack.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {pack.notes}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {pack.clips.map((clip) => (
                      <ClipButton
                        key={`${pack.title}-${clip.search}`}
                        clip={clip}
                        clipKey={`clips-${pack.title}-${clip.search}`}
                        activeClipKey={activeClipKey}
                        onPlay={playClip}
                      />
                    ))}
                  </div>
                </article>
              ))}
          </GuideClipSection>
        </section>
      ) : null}

      {activeTab === "secrets" ? (
        <section className="space-y-6">
          <SectionHeading
            eyebrow="Secrets"
            title="The things that make Nina unfair"
            copy="The character becomes much scarier when you can see the keepout routes, df+3 mix, and punish windows at a glance."
            accent="rose"
          />
          <GuideClipSection
            accent="rose"
            characterSlug={OKIZEME_CHARACTER}
            activeClip={activeClip}
            onDismiss={() => setActiveClip(null)}
            getHref={getClipDatabaseUrl}
            contentClassName="lg:grid-cols-2"
          >
              {secrets.map((secret) => (
                <article
                  key={secret.title}
                  className="rounded-3xl border border-rose-400/15 bg-white/80 p-4 sm:p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-600">
                    {secret.tag}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-slate-950">
                    {secret.title}
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-slate-600">
                    {secret.copy}
                  </p>
                  <div className="mt-4 grid gap-3">
                    <div className="rounded-2xl border border-rose-300/15 bg-rose-300/5 p-3 sm:p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-600">
                        Route
                      </p>
                      <p className="mt-3 text-sm leading-6 text-slate-700">
                        {secret.route}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-slate-100/80 p-3 sm:p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-700">
                        If they adapt
                      </p>
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {secret.counter}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {secret.clips.map((clip) => (
                      <ClipButton
                        key={`${secret.title}-${clip.search}`}
                        clip={clip}
                        clipKey={`secrets-${secret.title}-${clip.search}`}
                        activeClipKey={activeClipKey}
                        onPlay={playClip}
                      />
                    ))}
                  </div>
                </article>
              ))}
          </GuideClipSection>
        </section>
      ) : null}

      {activeTab === "matchups" ? (
        <section className="space-y-6">
          <SectionHeading
            eyebrow="Matchups"
            title="Loading-screen briefings"
            copy="Tap a character for a fast Nina-specific plan with action cards you can scan between rounds."
            accent="rose"
          />
          <div className="flex flex-wrap gap-2">
            {matchups.map((matchup) => {
              const isSelected = activeMatchupName === matchup.name;

              return (
                <button
                  key={matchup.name}
                  type="button"
                  onClick={() => {
                    setActiveMatchupName(isSelected ? null : matchup.name);
                    setActiveClip(null);
                  }}
                  className={`rounded-full border px-3 py-1.5 text-[0.8rem] font-medium transition sm:px-4 sm:py-2 sm:text-sm ${
                    isSelected
                      ? "border-rose-300 bg-rose-300 text-slate-950"
                      : "border-slate-200 bg-white/80 text-slate-600 hover:border-rose-300/60 hover:text-slate-950"
                  }`}
                >
                  {matchup.name}
                </button>
              );
            })}
          </div>

          {activeMatchup ? (
            <GuideClipSection
              accent="rose"
              characterSlug={OKIZEME_CHARACTER}
              activeClip={activeClip}
              onDismiss={() => setActiveClip(null)}
              getHref={getClipDatabaseUrl}
              contentClassName="grid-cols-1"
            >
              <article className="rounded-3xl border border-rose-300/20 bg-white/85 p-4 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-600">
                  Nina vs {activeMatchup.name}
                </p>
                <div className="mt-4 rounded-2xl border border-slate-200 bg-white/80 p-4 sm:p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-600">
                    Quick read
                  </p>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
                    {activeMatchup.briefing}
                  </p>
                </div>

                <MatchupOpponentProfileSection
                  opponentName={activeMatchup.name}
                  onPlayClip={playClip}
                  activeClipKey={activeClipKey}
                />

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {[
                    ["Do this", activeMatchup.doThis, "text-rose-600"],
                    ["How to dodge", activeMatchup.dodge, "text-sky-600"],
                    ["Utilise", activeMatchup.utilise, "text-rose-600"],
                    ["Do not", activeMatchup.avoid, "text-rose-600"],
                  ].map(([title, items, colour]) => (
                    <div
                      key={title as string}
                      className="rounded-2xl border border-slate-200 bg-white/80 p-4 sm:p-5"
                    >
                      <h3
                        className={`text-xs font-semibold uppercase tracking-[0.3em] ${colour}`}
                      >
                        {title as string}
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {(items as string[]).map((item) => (
                          <li
                            key={item}
                            className="rounded-xl bg-slate-100/80 px-3 py-2 text-sm leading-6 text-slate-700"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <MatchupPunishmentSection
                  characterId="nina"
                  opponentName={activeMatchup.name}
                  accent="rose"
                  onPlayClip={playClip}
                  activeClipKey={activeClipKey}
                />

                <MatchupBeatAdviceSection
                  characterId="nina"
                  opponentName={activeMatchup.name}
                  accent="rose"
                  bullets={activeMatchup}
                />
              </article>
            </GuideClipSection>
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white/85 p-4 text-sm leading-7 text-slate-500 sm:p-6">
              Pick a character and the briefing appears here.
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
}
