import assert from "node:assert/strict";
import {
  countHits,
  gatling,
  groups,
  move,
  siblings,
  starters,
  wallOptions,
} from "../app/bryan/routes.ts";

assert.equal(new Set(starters.map((s) => s.id)).size, starters.length);
for (const group of groups) assert.ok(starters.some((s) => s.group === group));
for (const starter of starters) {
  assert.ok(starter.routes.length);
  assert.equal(
    new Set(starter.routes.map((r) => r.label)).size,
    starter.routes.length,
  );
  for (const route of starter.routes) {
    const name = starter.id + " " + route.label;
    const steps = [starter.first ?? move(starter.input), ...route.steps];
    assert.ok(route.source || route.video, name);
    assert.ok(steps.filter((s) => s.event === "T!").length <= 1, name);
    let stock = route.label === "Stock ready";
    let heat =
      steps.some((s) => s.event === "Heat Dash") &&
      !steps.some((s) => s.event === "Heat Burst");
    for (const step of steps) {
      if (step.event === "Heat Burst") {
        assert.ok(!heat && step.input === "2+3", name);
        heat = true;
      }
      if (step.event === "Heat Dash") {
        assert.ok(heat && step.input.endsWith("~F"), name);
        heat = false;
        stock = false;
      }
      if (step.eyes) stock = true;
      if (step.input === gatling.input) assert.ok(stock || heat, name);
    }
    if (route.wall === "stock") assert.ok(stock, name);
    if (route.wall === "heat") assert.ok(heat, name);
    if (route.wall === "empty") assert.ok(!stock && !heat, name);
    if (route.wall)
      assert.ok(
        steps.some((s) => s.event === "T!"),
        name,
      );
  }
}
const byId = (id: string) => starters.find((s) => s.id === id)!;
for (const [a, b] of [
  ["jet", "ws1"],
  ["keep", "long"],
  ["sweep", "jab"],
  ["hd", "mach"],
  ["hatchet", "spin"],
]) {
  const starter = byId(a);
  assert.ok(
    siblings(starter, starter.routes[0]).some((x) => x.other.id === b),
    a,
  );
}
for (const [id, expected] of Object.entries({
  jet: 7,
  ws1: 7,
  b24: 6,
  ws34: 5,
  keep: 8,
})) {
  const starter = byId(id);
  const steps = [move(starter.input), ...starter.routes[0].steps];
  const flip = steps.findIndex((s) => s.event === "T!");
  assert.equal(
    steps.slice(0, flip + 1).reduce((n, s) => n + countHits(s), 0),
    expected,
    id,
  );
}
for (const [id, previous] of Object.entries({
  wall: "f,F+2",
  orbital: "b+2,4",
  b1: "b+3~F,3",
  ws1: "b+2~F,4",
})) {
  const route = byId(id).routes.find((r) =>
    r.steps.some((s) => s.event === "Heat Burst"),
  )!;
  assert.equal(
    route.steps[route.steps.findIndex((s) => s.event === "Heat Burst") - 1]
      .input,
    previous,
    id,
  );
}
assert.equal(countHits(gatling), 6);
assert.ok(
  wallOptions.some((r) => r.label === "Oki" && r.steps.at(-1)?.cue === "Delay"),
);
console.log(
  `Bryan checks passed for ${starters.length} starters, ${starters.flatMap((s) => s.routes).length} routes and ${wallOptions.length} wall finishes.`,
);
