import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";
registerHooks({
  resolve(specifier, context, next) {
    if (
      context.parentURL &&
      specifier.startsWith(".") &&
      !/\.[jt]s$/u.test(specifier) &&
      existsSync(fileURLToPath(new URL(`${specifier}.ts`, context.parentURL)))
    )
      return next(`${specifier}.ts`, context);
    return next(specifier, context);
  },
});
import type { Step, Guide } from "../app/tekken/advanced-data.ts";
const { TEKKEN_ROSTER, getMatchupDataName } = await import(
  "../app/tekken/matchup-roster.ts"
);
const { CHARACTER_PROFILES } = await import("../app/tekken/punishment-data.ts");
const { defence } = await import("../app/tekken/advanced-defence.ts");
const { groups, clipCommand, sameRoutes } = await import(
  "../app/tekken/advanced-data.ts"
);
const { parseMoves, findMoves } = await import("../app/bryan/defence.ts");

const examples = parseMoves(
  [
    ["m", "-9"],
    ["m", "-10"],
    ["m", "-12"],
    ["m", "-13"],
    ["m", "-14"],
    ["m", "-15"],
    ["m", "-18"],
    ["l", "-12"],
    ["l", "-13"],
    ["m", "-14c"],
    ["l", "-15"],
    ["l", "-18"],
    ["m", "-15~-13"],
  ].map(([hitLevel, block], i) => ({ command: String(i), hitLevel, block })),
);
for (const id of ["feng", "lars"] as const) {
  const feng = id === "feng";
  const kit = defence(id);
  const profile = CHARACTER_PROFILES[id];
  const { starters, carry, walls, sources } = feng
    ? await import("../app/feng/routes.ts")
    : await import("../app/lars/routes.ts");
  const { focus, positions, wake, throws, drills } = feng
    ? await import("../app/feng/pressure.ts")
    : await import("../app/lars/pressure.ts");
  const moves: Guide["moves"] = feng
    ? (await import("../app/feng/moves.json", { with: { type: "json" } }))
        .default
    : (await import("../app/lars/moves.json", { with: { type: "json" } }))
        .default;
  const index = new Map(moves.map((m) => [m.command, m]));
  const ids = new Set(starters.map((s) => s.id));
  function check(command: string) {
    if (
      ["guard", "whiff", "parry", "df", "b", "d+1", "FC.d+1"].includes(command)
    )
      return;
    assert(
      index.has(clipCommand(command)),
      id + " has no record for " + command,
    );
  }
  assert.equal(moves.length, index.size);
  assert.equal(starters.length, ids.size);
  for (const group of groups) assert(starters.some((s) => s.group === group));
  for (const s of starters) {
    assert(s.routes.length);
    assert.equal(
      s.routes.length,
      new Set(s.routes.map((r) => r.label)).size,
      s.id,
    );
    for (const r of s.routes) {
      const steps = [r.opener ?? s.opener, ...r.steps];
      steps.forEach((x) => check(x.input));
      const events = steps.map((x) => x.event);
      for (const event of ["T!", "Heat Burst", "Heat Dash"])
        assert(events.filter((e) => e === event).length <= 1, s.id);
      if (events.includes("Heat Burst")) {
        assert.notEqual(s.group, "Heat");
        assert(
          !events.includes("Heat Dash") ||
            events.indexOf("Heat Dash") > events.indexOf("Heat Burst"),
        );
      }
      if (events.includes("Heat Dash"))
        assert(s.group === "Heat" || events.includes("Heat Burst"));
      assert(typeof r.ref === "number" || Object.hasOwn(sources, r.ref), s.id);
      if (r.wall !== undefined) assert(walls[r.wall]);
      if (r.finish !== undefined) assert(walls[r.finish]);
      if (r.reset) assert(wake[r.reset]);
      const contacts = (step: Step) =>
        step.count ??
        step.input.split(",").filter((x) => /[1-4]/.test(x)).length;
      if (r.ref === 2566)
        assert.equal(
          steps.reduce((n, x) => n + contacts(x), 0),
          16,
        );
      if (r.ref === 2643)
        assert.equal(
          steps
            .slice(0, events.indexOf("Heat Burst"))
            .reduce((n, x) => n + contacts(x), 0),
          8,
        );
    }
  }
  const first = starters[0];
  assert(
    sameRoutes(starters, first, first.routes[0]).some(
      (x) => x.other.id === (feng ? "rising" : "blue"),
    ),
  );
  assert.equal(walls.length, 8);
  assert.equal(carry.length, 5);
  for (const branch of [...carry, ...walls])
    branch.steps.forEach((x) => check(x.input));
  for (const x of carry) assert(walls[x.wall]);
  for (const p of positions) p.entries.forEach(check);
  for (const [, move, , to] of [
    ...positions.flatMap((p) => p.choices),
    ...Object.values(wake).flat(),
  ]) {
    check(move);
    if (to) assert(ids.has(to), to);
  }
  for (const d of drills) d.moves.forEach(check);
  for (const t of throws)
    assert(index.get(t.move)?.notes?.includes(t.break), t.move);
  for (const tier of [...profile.ladder, ...profile.crouchLadder]) {
    check(tier.move);
    assert(index.get(tier.move)?.startup?.startsWith(tier.frames), tier.move);
    if (tier.launch) assert(kit.launch[tier.move]);
  }
  for (const [input, target] of Object.entries(kit.launch)) {
    check(input);
    assert(ids.has(target), target);
    const starter = starters.find((s) => s.id === target)!;
    assert.equal(starter.opener.input, input === "parry" ? "df" : input);
  }
  kit.whiff.forEach(check);
  kit.extra.forEach(([input]) => check(input));
  for (const name of TEKKEN_ROSTER) {
    assert(focus[getMatchupDataName(name)], name);
    assert(kit.plans[name].length >= 3, name);
    for (const read of kit.plans[name]) {
      check(read.reply);
      if (read.alternative) check(read.alternative);
      assert(
        !/Jet Upper|\bJet\b|Bryan’s|Rocket entry|rising knee/.test(
          read.change + read.timing,
        ),
        name + " " + read.move,
      );
    }
  }
  assert.deepEqual(
    examples.map((m) => kit.punish(m)?.input),
    feng
      ? [
          undefined,
          "1,3",
          "b+4,2",
          "b+1+2",
          "b+1+2",
          "uf+4",
          "df+3",
          "ws4",
          "ws1,3",
          "ws1,3",
          "ws3",
          "FC.df+2",
          "b+1+2",
        ]
      : [
          undefined,
          "2,1",
          "f+2,4",
          "f+1+4",
          "f,n,b+2,1",
          "f+1+2",
          "f+1+2",
          "ws4",
          "ws2,1",
          "ws2,1",
          "ws1",
          "ws1",
          "f+1+4",
        ],
  );
  const launch = findMoves(
    examples,
    "",
    "Launch window",
    "",
    kit.punish,
    Object.keys(kit.launch),
  );
  assert.equal(launch.includes(examples[4]), !feng);
  assert(!launch.includes(examples[9]));
  assert.equal(
    kit.plans.Dragunov.find((p) => p.move === "b+4,2,1")?.reply,
    feng ? "ws3" : "ws1",
  );
  console.log(
    id,
    starters.length,
    "starts",
    starters.flatMap((s) => s.routes).length,
    "routes",
    walls.length,
    "walls",
    index.size,
    "moves",
    Object.values(kit.plans).flat().length,
    "defence situations",
    drills.length,
    "drills",
  );
}

const { clipStorageKeys } = await import("../lib/okizeme-clips.ts");
for (const suffix of ["1", "2", "1+2"]) {
  const command = "CD." + suffix;
  assert.deepEqual(clipStorageKeys("feng", command), [
    command,
    "qcf+" + suffix,
  ]);
  assert.deepEqual(clipStorageKeys("kazuya", command), [command]);
}
assert.deepEqual(clipStorageKeys("bryan", "d,db,b+3"), ["d,db,b+3", "qcb+3"]);
