import assert from "node:assert/strict";
import { plans } from "../app/bryan/defence-plans.ts";
import {
  parseMoves,
  branches,
  findMoves,
  findCommand,
  videoInput,
  outcome,
  blockLabel,
  punish,
  hits,
} from "../app/bryan/defence.ts";
import { TEKKEN_ROSTER } from "../app/tekken/matchup-roster.ts";
import { getOpponentSlug } from "../app/tekken/opponent-clips.ts";

assert.deepEqual(Object.keys(plans).sort(), [...TEKKEN_ROSTER].sort());
for (const name of TEKKEN_ROSTER) {
  const reads = plans[name];
  assert.ok(getOpponentSlug(name));
  assert.ok(reads.length >= 3, name);
  assert.equal(new Set(reads.map((r) => r.move)).size, reads.length, name);
  for (const r of reads) {
    assert.notEqual(r.move, r.other, name);
    assert.ok(r.timing && r.change && r.cue, name);
    if (r.action === "Break") assert.ok(["1", "2", "1+2"].includes(r.reply));
    if (/^S[SW][LR]$/.test(r.action)) assert.equal(r.reply, "whiff");
  }
}
const list = parseMoves([
  {
    command: "d+2",
    name: "Razer",
    hitLevel: "L",
    block: "-13",
    recovery: "r31 FC",
  },
  { command: "b+4,2,1", hitLevel: "m, m, h", block: "+1" },
  { command: "b+4,2,1+2", hitLevel: "m, m, t", block: "-15" },
  { command: "b+4", hitLevel: "m", block: "-7" },
  { command: "f,hcf+1", hitLevel: "t", notes: "* 1 throw break", block: "-13" },
  { command: "d,df,f+2", hitLevel: "M", block: "-17" },
  { command: "df+2", hitLevel: "m", block: "-14" },
  { command: "df+2,4", hitLevel: "m, m", block: "-14c" },
  { command: "f,f,F+2", hitLevel: "m", block: "+4" },
]);
assert.deepEqual(hits("m, L, h"), ["m", "l", "h"]);
assert.equal(punish(list[0])?.input, "FC.df+2,1");
assert.equal(blockLabel(list[4]), "Break 1");
assert.equal(punish(list[2]), null);
assert.equal(punish(list[6])?.input, "f,n,b+2");
assert.equal(punish(list[7])?.input, "FC.df+2,1");
assert.equal(punish({ ...list[6], block: "-19~-7" }), null);
assert.equal(punish({ ...list[6], block: "-15~-12" })?.input, "4,1");
assert.equal(
  punish({ ...list[6], block: "-15", crouches: true })?.input,
  "f+2,1,4",
);
assert.equal(punish({ ...list[6], block: "-12 / -10 ROL" }), null);
assert.equal(punish({ ...list[6], block: "-15c" })?.input, "ws1");
assert.equal(findMoves(list, "", "Ends high", "mmh")[0], list[1]);
assert.equal(findMoves(list, "", "Launch window", "").length, 2);
assert.equal(findMoves(list, "razer", "All", "l")[0], list[0]);
assert.equal(findMoves(list, "qcf2", "All", "")[0], list[5]);
assert.equal(findMoves(list, "wr2", "All", "")[0], list[8]);
assert.deepEqual(branches(list[1], list), [list[2], list[3]]);
assert.deepEqual(branches(list[5], list), []);

const scenarios = parseMoves([
  {
    command: "f+3,1+2",
    hitLevel: "m,m",
    notes: "* Interruptable by i10 from 1st block",
  },
  {
    command: "1,2,3",
    hitLevel: "h,h,m",
    notes: "* Interrupt from 2nd block with i13",
  },
  {
    command: "2,2",
    hitLevel: "h,h",
    notes: "* Interrupt with i9 from 1st block",
  },
  {
    command: "3,1",
    hitLevel: "m,h",
    notes: "* Interrupt with i12 from 1st hit",
  },
  { command: "2,3", hitLevel: "h,h", notes: "* Does not jail" },
  { command: "3,2", hitLevel: "m,h", notes: "* Jails from 1st block" },
  { command: "4,2", hitLevel: "m,h", notes: "* Jails from 1st hit" },
  { command: "uf+1+2", hitLevel: "th(h)", notes: "* Throw break: 1+2" },
  { command: "uf+1+2", hitLevel: "th(h)", notes: "* Throw break: 1+2" },
  { command: "2+4", hitLevel: "t", notes: "* Throw break 1 or 2" },
  { command: "Back throw", hitLevel: "t", notes: "* Cannot throw break." },
  {
    command: "1,2",
    hitLevel: "h,h",
    notes: "* Interrupt with i14? from 1st block",
  },
  {
    command: "3,4",
    hitLevel: "m,m",
    notes: "* Interrupt with i14 from 3rd block",
  },
]);
assert.deepEqual(
  findMoves(scenarios, "", "Interrupts", "").map((m) => m.interrupt),
  [
    { after: 1, startup: 10 },
    { after: 2, startup: 13 },
  ],
);
assert.deepEqual(
  findMoves(scenarios, "", "Jails", "").map((m) => m.jailAfter),
  [1],
);
assert.deepEqual(findMoves(scenarios, "", "Throws", "").map(blockLabel), [
  "Break 1+2",
  "Break 1 or 2",
  "Unbreakable throw",
]);
assert.equal(findCommand(list, "qcf+2"), list[5]);
assert.equal(findCommand(list, "b+4,2,1,2"), undefined);
assert.deepEqual(hits("SM, s.l, mid"), ["sm", "sl", "m"]);
assert.equal(punish({ ...list[6], hitLevel: "sm" }), null);
const swing = { ...list[4], command: "f,b,db,d,df,f+1" };
assert.equal(outcome(swing), "Break 1");
assert.equal(findCommand([swing], "f,hcf+1"), swing);
assert.equal(findMoves([swing], "f,hcf+1", "Throws", "")[0], swing);
assert.equal(videoInput("king", swing.command), "f,hcf+1");
assert.equal(videoInput("king", "f,b,db,d,df,f+2"), "f,hcf+2");
assert.equal(videoInput("armor-king", "AIR.f,b,db,d,df,f+1"), "AIR.f,hcf+1");
assert.equal(videoInput("king", "f,f,F+2+4"), "f,f,F+2+4");
console.log(
  "Bryan defence verified across",
  TEKKEN_ROSTER.length,
  "opponents and",
  Object.values(plans).flat().length,
  "situations.",
);
