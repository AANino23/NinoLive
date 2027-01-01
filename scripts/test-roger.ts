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
const {
  ROGER_MOVES,
  ROGER_CLIP_COMMANDS,
  ROGER_THROWS,
  ROGER_TOOLS,
  ROGER_COMBOS,
  ROGER_DRILLS,
  rogerMove,
} = await import("../app/roger/roger-data.ts");
const { getMatchupPunishment } = await import(
  "../app/tekken/punishment-data.ts"
);
assert.equal(ROGER_MOVES.length, 132);
assert.equal(
  new Set(ROGER_MOVES.map((m) => m.command)).size,
  ROGER_MOVES.length,
);
for (const command of ROGER_CLIP_COMMANDS)
  assert.ok(
    rogerMove(command),
    `Teaching command missing from source snapshot: ${command}`,
  );
for (const entry of ROGER_THROWS) {
  const row = rogerMove(entry.move);
  assert.ok(
    row.notes?.includes(
      entry.break === "Unbreakable"
        ? "Unbreakable"
        : "Throw break " + entry.break,
    ),
    `Throw break differs from snapshot: ${entry.move}`,
  );
}
const mirror = getMatchupPunishment("roger", "Roger Jr. (mirror)");
for (const tier of [...mirror.ladder, ...mirror.crouchLadder])
  assert.ok(
    Number(rogerMove(tier.move).startup?.match(/i(\d+)/u)?.[1]) <=
      Number(tier.frames.slice(1)),
    `${tier.move} cannot fit ${tier.frames}`,
  );
assert.ok(
  !mirror.ladder.some((t) => t.move === "df+2"),
  "CH-only launch must not replace the normal-hit hopkick punish",
);
assert.equal(mirror.crouchLadder.find((t) => t.frames === "i15")?.move, "ws1");
assert.ok(
  ROGER_TOOLS.find((t) => t.move === "df+2")?.use.includes("COUNTER HIT"),
);
for (const [command, punish] of [
  ["uf+4", "2,1"],
  ["db+4", "uf+4"],
  ["db+3", "ws1"],
  ["df+1,2", "2,1"],
])
  assert.equal(
    mirror.opponentPunishes.find((x) => x.move === command)?.punish,
    punish,
    `Wrong stance/timing after ${command}`,
  );
assert.ok(
  ROGER_COMBOS.every(
    (c) => c.source === "https://wavu.wiki/t/Roger_Jr._combos",
  ),
);
assert.ok(
  ROGER_COMBOS.filter((c) => c.kind === "Wall").every(
    (c) =>
      c.starter.includes("regular-carry") ||
      c.starter.includes("Same regular-carry"),
  ),
);
assert.equal(ROGER_DRILLS.length, 10);
console.log(
  `Roger source checks passed: ${ROGER_MOVES.length} records, ${ROGER_CLIP_COMMANDS.length} teaching moves, ${ROGER_COMBOS.length} source-listed routes, throw breaks and punishment timing.`,
);

const { starters, walls, carry, related } = await import(
  "../app/roger/routes.ts"
);
const { positions, wake } = await import("../app/roger/pressure.ts");
const { rogerKit, rogerPunish } = await import("../app/roger/defence.ts");
const { parseMoves, findMoves } = await import("../app/bryan/defence.ts");
const { TEKKEN_ROSTER } = await import("../app/tekken/matchup-roster.ts");
const routeIds = new Set(starters.map((x) => x.id));
const known = (command: string) => {
  if (["B", "db", "df", "guard", "parry", "whiff"].includes(command)) return;
  assert.ok(
    ROGER_MOVES.some((m) => m.command === command.replace(/~F$/, "")),
    command,
  );
};
assert.equal(routeIds.size, starters.length);
for (const s of starters) {
  known(s.opener.input);
  assert.ok(s.routes.length > 0);
  assert.equal(new Set(s.routes.map((r) => r.label)).size, s.routes.length);
  for (const route of s.routes) {
    const steps = [s.opener, ...route.steps];
    assert.ok(steps.filter((x) => x.event === "T!").length <= 1, s.name);
    assert.ok(
      steps.filter((x) => x.event === "Heat Burst").length <= 1,
      s.name,
    );
    assert.ok(route.wall === undefined || walls[route.wall], s.name);
    for (const step of steps) known(step.input);
    for (const { other, index } of related(s, route)) {
      assert.deepEqual(
        other.routes[index].steps.map((x) => x.input),
        route.steps.map((x) => x.input),
      );
    }
  }
}
for (const r of [...walls, ...carry])
  for (const step of r.steps) known(step.input);
for (const p of positions) for (const entry of p.entries) known(entry);
for (const [, input, , id] of [
  ...positions.flatMap((x) => x.choices),
  ...Object.values(wake).flat(),
]) {
  known(input);
  if (id) assert.ok(routeIds.has(id), id);
}
for (const id of Object.values(rogerKit.launch)) assert.ok(routeIds.has(id));
assert.equal(
  starters.find((x) => x.id === "ws1")?.routes[0].steps[0].input,
  "AST.4",
);
assert.equal(
  starters.find((x) => x.id === "chdf")?.routes[0].steps[0].input,
  "ROC.1+2,1+2",
);
assert.ok(
  related(starters[0], starters[0].routes[0]).some(
    (x) => x.other.id === "tail",
  ),
);
for (const name of TEKKEN_ROSTER) {
  const reads = rogerKit.plans[name];
  assert.ok(reads.length >= 3, name);
  for (const r of reads) {
    known(r.reply);
    if (r.alternative) known(r.alternative);
    assert.doesNotMatch(
      r.timing + " " + r.change,
      /\b(?:Bryan|Jet|Snake Eyes|rising knee|i12 pair|i13 pair)\b/i,
      name + " " + r.move,
    );
  }
}
const list = parseMoves(
  [
    ["h", "-10"],
    ["m", "-13"],
    ["m", "-14"],
    ["m", "-15"],
    ["m", "-18"],
    ["l", "-13"],
    ["m", "-14c"],
    ["l", "-15"],
    ["m", "-15~-13"],
    ["t", "-14"],
  ].map(([hitLevel, block], i) => ({ command: String(i), hitLevel, block })),
);
assert.deepEqual(
  list.map((m) => rogerPunish(m)?.input),
  [
    "2,1",
    "2,1",
    "b+2,4",
    "uf+4",
    "3+4",
    "ws4",
    "ws2,1",
    "ws1",
    "2,1",
    undefined,
  ],
);
assert.deepEqual(
  findMoves(
    list,
    "",
    "Launch window",
    "",
    rogerPunish,
    Object.keys(rogerKit.launch),
  ),
  [list[3], list[4], list[7]],
);
console.log(
  "Roger guide verified",
  starters.length,
  "starters,",
  starters.flatMap((s) => s.routes).length,
  "routes,",
  walls.length,
  "wall choices,",
  Object.values(rogerKit.plans).flat().length,
  "matchup situations.",
);

const { techniques } = await import("../app/roger/pro-tech.ts");
const { clipCommand } = await import("../app/tekken/advanced-data.ts");
// Wavu lists the Rocket shortcuts on the corresponding standing move.
const rocketShortcuts: Record<string, string> = {
  "ROC.1+3": "f+1+4",
  "H.ROC.2,1,2": "H.f+2,1,2",
};
assert.equal(new Set(techniques.map((t) => t.id)).size, techniques.length);
for (const tech of techniques) {
  assert.match(tech.id, /^[a-z0-9-]+$/);
  assert.ok(tech.drill && tech.sources.length);
  assert.ok(tech.options.length >= 2);
  assert.equal(new Set(tech.options.map((o) => o.when)).size, tech.options.length);
  for (const option of tech.options) {
    assert.ok(option.steps.length && option.play && option.risk);
    if (option.route) assert.ok(routeIds.has(option.route), option.route);
    for (const { input, cue } of option.steps) {
      assert.ok(cue);
      const row = rogerMove(rocketShortcuts[input] ?? clipCommand(input));
      if (input.endsWith("~B")) assert.match(row.notes ?? "", /with B/);
    }
  }
}
assert.equal(rogerMove("b+1+2").counter, "+14c");
assert.equal(rogerMove("uf+2").block, "+5");
assert.equal(rogerMove("ROC.3").hit, "+6");
assert.equal(rogerMove("ws3,3*").block, "+7c");
assert.equal(rogerMove("f+2+3").block, "-3");
console.log("Roger pro tech verified", techniques.length, "topics,", techniques.flatMap(t => t.options).length, "situations.");
