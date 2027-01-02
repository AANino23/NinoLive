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
for (const id of [
  "feng",
  "lars",
  "fahkumram",
  "kazuya",
  "steve",
  "dragunov",
  "law",
  "shaheen",
  "alisa",
  "bob",
  "ling",
  "victor",
  "nina",
] as const) {
  const feng = id === "feng";
  const kit = defence(id);
  const profile = CHARACTER_PROFILES[id];
  const {
    starters,
    carry,
    walls,
    sources,
  }: Pick<Guide, "starters" | "carry" | "walls" | "sources"> = await import(
    `../app/${id}/routes.ts`
  );
  const {
    focus,
    positions,
    wake,
    throws,
    drills,
  }: Pick<Guide, "focus" | "positions" | "wake" | "throws" | "drills"> =
    await import(`../app/${id}/pressure.ts`);
  const moves: Guide["moves"] = (
    await import(`../app/${id}/moves.json`, { with: { type: "json" } })
  ).default;
  const index = new Map(moves.map((m) => [m.command, m]));
  const ids = new Set(starters.map((s) => s.id));
  function check(command: string) {
    if (
      ["u,n", "db,n"].includes(command) ||
      (id === "dragunov" && command === "db+1")
    )
      return;
    if (
      ["guard", "whiff", "parry", "df", "b", "d+1", "FC.d+1"].includes(command)
    )
      return;
    if (id === "bob" && ["2+3","b,n"].includes(command)) return; // Universal Burst and stance cancel have no Bob clip.
    if (id === "fahkumram" && ["2+3", "ws2,4~3,2"].includes(command)) return; // Universal Burst and rising slide extension have no individual clips.
    assert(
      index.has(clipCommand(command)),
      id + " has no record for " + command,
    );
  }
  if (id === "kazuya" || id === "fahkumram") {
    assert.equal(drills.length, 8);
    const starter = starters[0];
    const timed = starter.routes.find(
      (r) => r.label === (id === "kazuya" ? "Burst to wall" : "Burst → Dash"),
    )!;
    const sequence = [starter.opener, ...timed.steps];
    const at = sequence.findIndex((s) => s.event === "Heat Burst");
    assert(at > 0);
    assert.equal(
      sequence
        .slice(0, at)
        .reduce(
          (n, x) =>
            n +
            (x.count ??
              x.input.split(",").filter((h) => /[1-4]/.test(h)).length),
          0,
        ),
      id === "kazuya" ? 8 : 9,
    );
    assert.equal(
      kit.punish({ ...examples[6], crouches: true })?.input,
      id === "kazuya" ? "db+1,2" : "df+2,3",
    );
    assert.equal(
      kit.plans.Dragunov.find((r) => r.move === "f,f,F+2")?.alternative,
      "ws1,2",
    );
    assert.equal(
      kit.plans.Jin.find((r) => r.move === "d+2")?.reply,
      id === "kazuya" ? "ws1,2" : "ws2,4",
    );
  }
  if (id === "steve" || id === "dragunov") {
    const { recall } = await import(`../app/${id}/pressure.ts`);
    assert.equal(recall.length, 12);
    if (id === "steve") {
      for (const [character, move] of [
        ["Nina", "d+4,1"],
        ["Feng", "1,3"],
      ] as const) {
        assert.equal(
          kit.plans[character].find((p) => p.move === move)?.alternative,
          "1+2",
        );
      }
      assert.equal(
        kit.plans.Hwoarang.find((p) => p.move === "d+3,4")?.alternative,
        "u+2",
      );
    } else {
      const frost = starters.find((s) => s.id === "frost")!;
      assert(!frost.routes.some((r) => r.steps.some((s) => s.event === "T!")));
      assert(index.get("ws1+2")?.notes?.includes("+43d (+35)"));
    }
    assert.equal(drills.length, 8);
    assert(starters[0].routes.some((r) => r.label === "Burst → Dash"));
    assert.equal(
      kit.punish({ ...examples[5], block: "-16" })?.input,
      id === "steve" ? "f+1+2,2" : "df+2",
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
        assert(
          s.group === "Heat" ||
            events.includes("Heat Burst") ||
            r.label === "Already in Heat",
        );
      assert(typeof r.ref === "number" || Object.hasOwn(sources, r.ref), s.id);
      if (r.wall !== undefined) assert(walls[r.wall]);
      if (r.finish !== undefined) assert(walls[r.finish]);
      if (r.reset) assert(wake[r.reset]);
      const contacts = (step: Step) =>
        step.count ??
        step.input.split(",").filter((x) => /[1-4]/.test(x)).length;
      for (const step of steps)
        if (step.event === "Cancel" || step.event === "Stance")
          assert.equal(contacts(step), 0);
      if (
        s === starters[0] &&
        r.label === "Burst → Dash" &&
        (id === "steve" || id === "dragunov")
      ) {
        assert.equal(
          steps
            .slice(0, events.indexOf("Heat Burst"))
            .reduce((n, x) => n + contacts(x), 0),
          id === "steve" ? 9 : 10,
        );
      }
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
  const first =
    id === "steve" ? starters.find((s) => s.id === "upper")! : starters[0];
  assert(
    sameRoutes(starters, first, first.routes[0]).some(
      (x) =>
        x.other.id ===
        {
          feng: "rising",
          lars: "blue",
          kazuya: "wind",
          fahkumram: "lash",
          steve: "fc",
          dragunov: "ballistic",
          law: "hop",
          shaheen: "hop",
          alisa: "pickup",
          bob: "rising",
          ling: "rise",
          victor: "oval",
          nina: "binding",
        }[id],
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
    if (id === "bob" && tier.move === "f,n,d,df+1") {
      assert.equal(tier.frames, "i16");
      assert.match(index.get(tier.move)?.startup ?? "", /i13.*i16/);
    } else if (id === "kazuya" && tier.move === "f,n,d,df:2") {
      assert.equal(tier.frames, "i14");
      assert.match(index.get(tier.move)?.notes ?? "", /Actual startup i14/);
    } else
      assert(index.get(tier.move)?.startup?.startsWith(tier.frames), tier.move);
    if (tier.launch) assert(kit.launch[tier.move]);
  }
  for (const [input, target] of Object.entries(kit.launch)) {
    check(input);
    assert(ids.has(target), target);
    const starter = starters.find((s) => s.id === target)!;
    assert.equal(starter.opener.input, input === "parry" ? "df" : input);
  }
  for (const [input, [target]] of Object.entries(kit.followUp ?? {})) {
    check(input);
    assert.equal(
      clipCommand(starters.find((s) => s.id === target)!.opener.input),
      input,
    );
  }
  if (id === "fahkumram") {
    assert.equal(
      kit.punish({ ...examples[8], crouches: true })?.input,
      "ws1,2",
    );
    assert(
      !starters
        .find((s) => s.id === "highHeat")!
        .routes.some((r) => r.steps.some((x) => x.event === "T!")),
    );
  }
  kit.whiff.forEach(check);
  kit.extra.forEach(([input]) => check(input));
  for (const name of TEKKEN_ROSTER) {
    assert(focus[getMatchupDataName(name)], name);
    assert(kit.plans[name].length >= 3, name);
    for (const read of kit.plans[name]) {
      if (read.action === "Break") {
        for (const input of [read.reply, read.alternative])
          if (input) assert(["1", "2", "1+2"].includes(input));
      } else {
        check(read.reply);
        if (read.alternative) check(read.alternative);
      }
      assert(
        !/Jet Upper|\bJet\b|Bryan’s|Rocket entry|rising knee/.test(
          read.change + read.timing,
        ),
        name + " " + read.move,
      );
    }
  }
  if (id === "bob") {
    const { recall } = await import("../app/bob/pressure.ts");
    assert.equal(recall.length, 12);
    assert.equal(drills.length, 8);
    assert.equal(kit.punish({ ...examples[5], crouches: true })?.input, "b+2,1");
    assert.equal(kit.punish({ ...examples[5], block: "-16" })?.input, "f,n,d,df+1");
    assert.equal(
      kit.punish({ ...examples[8], block: "-23a", command: "FC.df,d,DF+3" })?.input,
      "ws4",
    );
    assert.equal(kit.punish({ ...examples[8], block: "-14" })?.input, "ws2,1");
    assert.equal(kit.plans.Lee.find((x) => x.move === "1,3:3:3")?.reply, "db+1+2");
    assert.equal(kit.plans.Lili.find((x) => x.move === "d+3+4")?.reply, "db+1+2");
    assert.equal(kit.punish({ ...examples[8], crouches: true })?.input, "ws1,3");
    assert.equal(kit.plans.Bob.find((x) => x.move === "b+4,3")?.action, "SSR");
    assert.equal(kit.plans.Paul.find((x) => x.move === "qcf+2")?.reply, "db+1+2");
    for (const [name, label, hits] of [
      ["rising", "Burst → Parade", 8],
      ["washer", "Burst → Dash", 5],
      ["snipe", "Burst → Dash", 8],
      ["rising", "Burst → Dash", 9],
    ] as const) {
      const s = starters.find((x) => x.id === name)!;
      const seq = [s.opener, ...s.routes.find((r) => r.label === label)!.steps];
      const burst = seq.findIndex((x) => x.event === "Heat Burst");
      assert(burst > 0);
      assert.equal(
        seq
          .slice(0, burst)
          .reduce(
            (n, x) =>
              n + (x.count ?? x.input.split(",").filter((i) => /[1-4]/.test(i)).length),
            0,
          ),
        hits,
      );
    }
    for (const id of ["washer", "shrimp", "parry", "heatLow"]) {
      const starter = starters.find((s) => s.id === id)!;
      assert.equal(starter.opener.event, "T!");
      assert(starter.routes.every((r) => !r.steps.some((s) => s.event === "T!")));
    }
  }
  if (id === "alisa") {
    const { recall } = await import(`../app/${id}/pressure.ts`);
    assert.equal(recall.length, 12);
    assert.equal(drills.length, 8);
    // Her standard ender spends Tornado on Brute Force Attack and shifts into Dual Boot.
    const [first] = starters[0].routes;
    assert.deepEqual(
      first.steps.slice(-2).map((x) => [x.input, x.event]),
      [
        ["uf+1", "T!"],
        ["DBT.f+1", undefined],
      ],
    );
    // A Tornado starter must not spend a second Tornado on the ender.
    for (const id of ["tornado", "parry", "harpoon", "brute", "kicks"]) {
      const s = starters.find((x) => x.id === id)!;
      assert.equal(s.opener.event, "T!", id);
      for (const route of s.routes)
        assert(!route.steps.some((x) => x.event === "T!"), id);
    }
    // No verified Burst juggle: Heat routes use Heat Dash from the engager only.
    for (const s of starters) {
      for (const route of s.routes)
        assert(!route.steps.some((x) => x.event === "Heat Burst"), s.id);
      if (s.group === "Heat") assert.equal(s.opener.event, "Heat Dash", s.id);
    }
    for (const engager of ["f+2,1", "uf+2", "1+2", "DES.f+2,1,2"])
      assert.match(index.get(engager)?.notes ?? "", /Heat Engager/, engager);
    assert.match(index.get("df+2")?.notes ?? "", /Does not launch crouching/);
    // Mids replace her high punishes when the opponent recovers crouching.
    assert.equal(kit.punish({ ...examples[2], crouches: true })?.input, "df+4");
    assert.equal(kit.punish({ ...examples[3], crouches: true })?.input, "df+1");
    assert.equal(kit.punish({ ...examples[8], crouches: true })?.input, "ws4");
    assert.equal(kit.punish({ ...examples[5], crouches: true })?.input, "uf+4,4");
    for (const move of ["df+4", "df+1", "f+1+2", "uf+4,4"])
      assert.equal(index.get(move)?.hitLevel?.[0], "m", move);
    assert.equal(kit.plans.Alisa.find((p) => p.move === "b+3+4")?.reply, "uf+4,4");
    assert.equal(kit.plans.Bryan.find((p) => p.move === "qcb+3")?.reply, "ws1,2");
    for (const name of TEKKEN_ROSTER)
      for (const read of kit.plans[name])
        assert(!/Blue Bolt|Ark Blast|Rapid Bash/.test(read.timing + read.change), name);
  }
  if (id === "ling") {
    const { recall } = await import("../app/ling/pressure.ts");
    assert.equal(recall.length, 12);
    assert.equal(drills.length, 8);
    // Okizeme files Ling under xiaoyu, and left Hypnotist uses the db+1+2 record.
    assert.equal(kit.slug, "xiaoyu");
    assert.equal(clipCommand("ub+1+2"), "db+1+2");
    // Standard ender: Tornado on the back-turned pair, then left Hypnotist.
    const [first] = starters[0].routes;
    assert.deepEqual(
      first.steps.slice(-6).map((x) => [x.input, x.event]),
      [
        ["f+3,1", undefined],
        ["BT.1,2", "T!"],
        ["ub+1+2", "Stance"],
        ["HYP.3+4", undefined],
        ["f,F+4", undefined],
        ["HYP.2", undefined],
      ],
    );
    assert.equal(first.damage, 73);
    // Burst comes after one f+2 that follows the Tornado: eight hits from b+1+2.
    const carry = starters[0].routes.find((r) => r.label === "Burst carry")!;
    const seq = [starters[0].opener, ...carry.steps];
    const at = seq.findIndex((x) => x.event === "Heat Burst");
    assert.equal(seq[at - 1].input, "f+2");
    assert(seq.slice(0, at).some((x) => x.event === "T!"));
    assert.equal(
      seq
        .slice(0, at)
        .reduce(
          (n, x) =>
            n + (x.count ?? x.input.split(",").filter((i) => /[1-4]/.test(i)).length),
          0,
        ),
      8,
    );
    // Openers that already spend Tornado must not spend it again.
    for (const name of ["parry", "tail", "hyp3"]) {
      const s = starters.find((x) => x.id === name)!;
      assert.equal(s.opener.event, "T!", name);
      for (const route of s.routes)
        assert(!route.steps.some((x) => x.event === "T!"), name);
    }
    for (const engager of ["b+4,1", "AOP.2,1", "db+1", "HYP.2", "BT.1+2,4"])
      assert.match(index.get(engager)?.notes ?? "", /Heat Engager/, engager);
    // 1,d+2 and Cloud Kick start high, so crouching recoveries get her mids.
    for (const move of ["1,d+2", "3"])
      assert.equal(index.get(move)?.hitLevel?.[0], "h", move);
    for (const move of ["b+1", "b+4,1", "f+1+2", "b+1+2"])
      assert.equal(index.get(move)?.hitLevel?.[0].toLowerCase(), "m", move);
    assert.equal(kit.punish({ ...examples[1], crouches: true })?.input, "b+1");
    assert.equal(kit.punish({ ...examples[4], crouches: true })?.input, "b+4,1");
    assert.equal(kit.punish({ ...examples[7], block: "-10" })?.input, "FC.1");
    assert.equal(kit.punish({ ...examples[5], block: "-20" })?.input, "ub+3");
    assert.equal(kit.punish({ ...examples[11], block: "-23" })?.input, "ub+3");
    // Her d+1 is Sunset Fan, so interrupts under highs use d+2.
    assert.equal(kit.plans.Reina.find((p) => p.move === "1,2,3,4")?.reply, "d+2");
    assert.equal(kit.plans.Bryan.find((p) => p.move === "qcb+3")?.reply, "ws1,4");
    assert.equal(kit.plans.Bryan.find((p) => p.move === "qcb+3")?.alternative, undefined);
    assert.equal(kit.plans.Xiaoyu[0].move, "HYP.3");
    assert.equal(kit.plans.Xiaoyu[0].action, "SSL");
    for (const name of TEKKEN_ROSTER)
      for (const read of kit.plans[name]) {
        assert.notEqual(read.reply, "d+1", name);
        assert(
          !/Blue Bolt|Ark Blast|Rapid Bash|Key Smash|Inbound/.test(read.timing + read.change),
          name,
        );
      }
  }
  if (id === "nina") {
    const { recall } = await import("../app/nina/pressure.ts");
    assert.equal(recall.length, 12);
    assert.equal(drills.length, 8);
    // Wavu staples: two qcf+1 pickups, Sway 4 spends the Tornado, four ws1s.
    const [first] = starters[0].routes;
    assert.deepEqual(
      first.steps.map((x) => [x.input, x.event]),
      [
        ["d,df,f+1", undefined],
        ["d,df,f+1", undefined],
        ["d,db,b+4", "T!"],
        ["uf+4", undefined],
        ["ws1", undefined],
        ["ws1", undefined],
        ["ws1", undefined],
        ["ws1", undefined],
        ["f+1+2", undefined],
      ],
    );
    assert.equal(first.damage, 77);
    // Openers that already spin them must not spend another Tornado.
    for (const name of ["ice", "parry"]) {
      const s = starters.find((x) => x.id === name)!;
      assert.equal(s.opener.event, "T!", name);
      for (const route of s.routes)
        assert(!route.steps.some((x) => x.event === "T!"), name);
    }
    // No verified Burst juggle: Heat routes use Heat Dash from the engager only.
    for (const s of starters) {
      for (const route of s.routes)
        assert(!route.steps.some((x) => x.event === "Heat Burst"), s.id);
      if (s.group === "Heat") assert.equal(s.opener.event, "Heat Dash", s.id);
    }
    for (const engager of ["d,df,f+2", "db+1+2", "f+3+4,1", "f,f,F+1+2", "f+4,2"])
      assert.match(index.get(engager)?.notes ?? "", /Heat Engager/, engager);
    assert.match(index.get("df+2")?.notes ?? "", /Does not launch crouching/);
    // Her fast strings start high, so crouching recoveries get mids.
    for (const move of ["1,4", "b+1,4", "db+1+2"])
      assert.equal(index.get(move)?.hitLevel?.[0], "h", move);
    for (const move of ["df+4", "df+1", "f+3+4,1"])
      assert.equal(index.get(move)?.hitLevel?.[0], "m", move);
    assert.equal(kit.punish({ ...examples[1], crouches: true })?.input, "d+1");
    assert.equal(kit.punish({ ...examples[2], crouches: true })?.input, "df+4");
    assert.equal(kit.punish({ ...examples[3], crouches: true })?.input, "df+1");
    assert.equal(kit.punish({ ...examples[4], crouches: true })?.input, "f+3+4,1");
    assert.equal(kit.punish({ ...examples[5], crouches: true })?.input, "df+2");
    // Okizeme frame data behind the ladder.
    for (const [move, block] of [
      ["1,4", "-4"],
      ["db+1+2", "-14"],
      ["b+1,4", "-12"],
      ["f+3+4,1", "-14"],
      ["df+2", "-7"],
      ["b+1+4", "-15"],
      ["db+3+4", "-17"],
      ["SS.1", "-10"],
    ])
      assert.equal(index.get(move)?.block, block, move);
    assert.equal(kit.plans.Nina[0].move, "SS.1");
    assert(kit.extra.some(([input]) => input === "b+1+4"));
    for (const name of TEKKEN_ROSTER)
      for (const read of kit.plans[name])
        assert(
          !/Blue Bolt|Ark Blast|Rapid Bash|Key Smash|Inbound|Jet Upper/.test(read.timing + read.change),
          name,
        );
  }
  if (id === "victor") {
    const { recall } = await import("../app/victor/pressure.ts");
    assert.equal(recall.length, 12);
    assert.equal(drills.length, 8);
    // Wavu staple: the IAI.2 after PRF.2,2 spends the Tornado, then Caval.
    const [first] = starters[0].routes;
    assert.deepEqual(
      first.steps.map((x) => [x.input, x.event]),
      [
        ["df+4,2", undefined],
        ["IAI.4,2", undefined],
        ["df+3", undefined],
        ["db+1,1~F", undefined],
        ["PRF.2,2", undefined],
        ["IAI.2", "T!"],
        ["b+3,1", undefined],
      ],
    );
    // Wavu lists df+2 at 14 and the knee route at +59.
    assert.equal(first.damage, 73);
    assert.equal(starters.find((s) => s.id === "oval")!.routes[0].damage, 79);
    // Burst → Dash: Burst straight after the IAI.2 Tornado, ten hits in.
    const dash = starters[0].routes.find((r) => r.label === "Burst → Dash")!;
    const seq = [starters[0].opener, ...dash.steps];
    const at = seq.findIndex((x) => x.event === "Heat Burst");
    assert.equal(seq[at - 1].input, "IAI.2");
    assert.equal(seq[at - 1].event, "T!");
    assert.equal(
      seq
        .slice(0, at)
        .reduce(
          (n, x) =>
            n + (x.count ?? x.input.split(",").filter((i) => /[1-4]/.test(i)).length),
          0,
        ),
      10,
    );
    // Openers that already spin them must not spend another Tornado.
    for (const name of ["parry", "polite", "running", "hop"]) {
      const s = starters.find((x) => x.id === name)!;
      assert.equal(s.opener.event, "T!", name);
      for (const route of s.routes)
        assert(!route.steps.some((x) => x.event === "T!"), name);
    }
    // The three Heat Dash launchers share Wavu's ws2 pickup.
    const dashed = starters.find((s) => s.id === "durandal")!;
    for (const name of ["llawfrodedd", "gentleman"])
      assert(
        sameRoutes(starters, dashed, dashed.routes[0]).some((x) => x.other.id === name),
        name,
      );
    for (const engager of ["f+4,1", "f+1+2", "d+2", "PRF.3", "IAI.d+1"])
      assert.match(index.get(engager)?.notes ?? "", /Heat Engager/, engager);
    // Okizeme frame data behind the ladder and stance reads.
    for (const [move, block] of [
      ["df+2", "-14"],
      ["ws1", "-16"],
      ["uf+1,1", "-14"],
      ["d,df,f+2", "-3"],
      ["IAI.d+1+2", "-29"],
      ["PRF.1+2", "+6"],
    ])
      assert.equal(index.get(move)?.block, block, move);
    for (const move of ["1,1,2", "2,2,2"])
      assert.equal(index.get(move)?.hitLevel?.[0], "h", move);
    assert.equal(index.get("f+4,1")?.hitLevel, "m, h");
    assert.equal(index.get("uf+1,1")?.hitLevel, "m, m");
    // His punish strings start high, so crouching recoveries get mids.
    assert.equal(kit.punish({ ...examples[1], crouches: true }), null);
    assert.equal(kit.punish({ ...examples[2], crouches: true })?.input, "db+2");
    assert.equal(kit.punish({ ...examples[4], crouches: true })?.input, "uf+1,1");
    assert.equal(kit.punish({ ...examples[5], block: "-17" })?.input, "df+2");
    assert.equal(kit.punish({ ...examples[10], block: "-14" })?.input, "ws3,2");
    // His d+1 is a slow weapon low. Ducking a high uses db+2.
    assert.equal(kit.plans.Reina.find((p) => p.move === "1,2,3,4")?.reply, "db+2");
    assert.equal(kit.plans.Bryan.find((p) => p.move === "qcb+3")?.reply, "uf+1,1");
    assert.equal(kit.plans.Bryan.find((p) => p.move === "qcb+3")?.alternative, undefined);
    assert.equal(kit.plans.Victor[0].move, "d,df,f+2");
    assert.equal(kit.plans.Victor[0].reply, "1+3");
    assert.equal(kit.plans.Victor[1].reply, "df+1");
    assert(kit.extra.some(([input]) => input === "b+3,1"));
    for (const name of TEKKEN_ROSTER)
      for (const read of kit.plans[name]) {
        assert.notEqual(read.reply, "d+1", name);
        assert(
          !/Blue Bolt|Ark Blast|Rapid Bash|Key Smash|Inbound|uf\+3|b\+1\+2 launches/.test(read.timing + read.change),
          name,
        );
      }
  }
  if (id === "law" || id === "shaheen") {
    const law = id === "law";
    const { recall } = await import(`../app/${id}/pressure.ts`);
    assert.equal(recall.length, 12);
    assert.equal(drills.length, 8);
    const burst = starters[0].routes.find((r) => r.label === "Burst → Dash")!;
    const sequence = [starters[0].opener, ...burst.steps];
    const at = sequence.findIndex((s) => s.event === "Heat Burst");
    assert.equal(sequence[at - 1].input, law ? "df+1,2" : "SNK.df+2");
    assert.equal(
      sequence
        .slice(0, at)
        .reduce(
          (sum, s) =>
            sum +
            (s.count ??
              s.input.split(",").filter((p) => /[1-4]/.test(p)).length),
          0,
        ),
      law ? 9 : 10,
    );
    for (const [target, command, block] of [
      ["Law", "FC.df,d,df+3", "-23"],
      ["Shaheen", "FC.df,d,DF+3", "-23a"],
    ] as const) {
      const float = law ? "ws4" : "ws1";
      assert.equal(
        kit.plans[target].find((r) => r.move === command)?.reply,
        float,
      );
      assert.equal(
        kit.punish({ ...examples[7], command, block })?.input,
        float,
      );
      assert.equal(kit.followUp?.[float][0], "float");
    }
    assert.equal(
      kit.punish({ ...examples[4], crouches: true })?.input,
      law ? "b+4" : "df+4,1",
    );
    assert.equal(kit.punish({ ...examples[5], crouches: true })?.input, "uf+4");
    assert.equal(kit.punish({ ...examples[10], block: "-16" })?.input, "ws2");
    for (const s of starters) {
      for (const route of s.routes)
        if (route.reset)
          assert((await import(`../app/${id}/pressure.ts`)).wake[route.reset]);
    }
  }
  assert.deepEqual(
    examples.map((m) => kit.punish(m)?.input),
    id === "law"
      ? [
          undefined,
          "1,1,2",
          "3,4",
          "df+1,2",
          "3+4,4",
          "uf+4",
          "uf+4",
          "ws4",
          "ws1,2",
          "ws1,2",
          "ws2",
          "ws2",
          "df+1,2",
        ]
      : id === "bob"
        ? [undefined, "1,1,2", "f+2,3", "df+4,4", "d+1+2,2,1", "d+1+2,2,1",
            "db+1+2", "ws4", "ws1,2", "ws2,1", "ws2,1", "ws2,1", "df+4,4"]
      : id === "ling"
        ? [undefined, "1,d+2", "f+1+2", "b+4,1", "3", "b+1+2", "b+1+2",
            "ws1,4", "ws1,4", "ws1+2,1+2", "ws1+2,1+2", "uf+3", "b+4,1"]
      : id === "nina"
        ? [undefined, "1,4", "b+1,4", "b+1,4", "f+3+4,1", "df+2", "db+3+4",
            "ws4", "ws1,1+2", "FC.df+2", "ws2", "ws3+4", "b+1,4"]
      : id === "victor"
        ? [undefined, "1,1,2", "2,2,2", "uf+1,1", "f+4,1", "df+2", "df+2",
            "ws4", "uf+1,1", "ws3,2", "ws1", "ws1", "uf+1,1"]
      : id === "alisa"
        ? [
            undefined,
            "1,2",
            "2,2",
            "3,2",
            "f+1+2",
            "uf+4,4",
            "b+3+4",
            "ws4",
            "ws1,2",
            "ws1,2",
            "uf+4,4",
            "ws2",
            "3,2",
          ]
      : id === "shaheen"
        ? [
            undefined,
            "2,3",
            "f+2,3",
            "f:b+2",
            "db+2,1",
            "uf+4",
            "uf+4",
            "ws4",
            "ws3,3",
            "ws3,3",
            "uf+4",
            "ws2",
            "f:b+2",
          ]
        : id === "steve"
          ? [
              undefined,
              "1,1,2",
              "2,2",
              "b+1,2",
              "1+2",
              "f+1+2,2",
              "u+2",
              "WS.1,2",
              "WS.2,2",
              "1+2",
              "1+2",
              "FC.df+2",
              "b+1,2",
            ]
          : id === "dragunov"
            ? [
                undefined,
                "2,1",
                "4,1",
                "4,1",
                "b+4,3",
                "df+2",
                "df+2",
                "ws1+2",
                "ws1+2",
                "ws1+2",
                "ws2",
                "ws2",
                "4,1",
              ]
            : id === "fahkumram"
              ? [
                  undefined,
                  "1,4",
                  "2,1",
                  "3,1",
                  "b+1",
                  "df+2,3",
                  "b,f+4",
                  "ws4",
                  "ws1,2",
                  "ws2,4",
                  "ws3",
                  "ws3",
                  "3,1",
                ]
              : id === "kazuya"
                ? [
                    undefined,
                    "1,1,2",
                    "1+2",
                    "db+1,2",
                    "f,n,d,df:2",
                    "f,n,d,df:2",
                    "f,n,d,df:2",
                    "ws4,4",
                    "ws1,2",
                    "ws1,2",
                    "ws1,2",
                    "ws2",
                    "db+1,2",
                  ]
                : feng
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
  assert.equal(
    launch.includes(examples[4]),
    id === "lars" || id === "kazuya" || id === "ling",
  );
  assert.equal(launch.includes(examples[9]), id === "kazuya" || id === "bob");
  assert.equal(
    kit.plans.Dragunov.find((p) => p.move === "b+4,2,1")?.reply,
    id === "law"
      ? "ws2"
      : id === "shaheen"
        ? "uf+4"
        : id === "bob"
          ? "ws2,1"
        : id === "alisa"
          ? "uf+4,4"
          : id === "ling"
          ? "uf+3"
          : id === "victor"
          ? "ws1"
          : id === "nina"
          ? "ws2"
          : id === "steve"
          ? "FC.df+2"
          : id === "dragunov"
            ? "ws2"
            : id === "kazuya"
              ? "ws1,2"
              : id === "lars"
                ? "ws1"
                : "ws3",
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

assert.deepEqual(clipStorageKeys("dragunov", "PGR.2"), ["PGR.2", "3+4,2"]);

// Claudio's launch families, Starburst state and opponent decisions are not
// interchangeable with the older generic guide data.
{
  const id = "claudio" as const;
  const { starters, walls, carry, sources } = await import("../app/claudio/routes.ts");
  const { positions, wake, throws, drills, focus } = await import("../app/claudio/pressure.ts");
  const moves: Guide["moves"] = (await import("../app/claudio/moves.json", { with: { type: "json" } })).default;
  const commands = new Set(moves.map((m) => m.command));
  const kit = defence(id);
  const byId = new Map(starters.map((s) => [s.id, s]));
  assert.equal(byId.size, starters.length);
  assert(starters.length >= 10 && walls.length >= 5 && carry.length >= 4);
  for (const group of groups) assert(starters.some((s) => s.group === group));
  for (const starter of starters) {
    if (starter.opener.input !== "df") assert(commands.has(clipCommand(starter.opener.input)), starter.id + " opener missing from Claudio feed");
    for (const route of starter.routes) {
      assert(route.steps.length && (typeof route.ref === "number" || route.ref in sources), starter.id + "/" + route.label + " lacks route evidence");
      for (const step of route.steps) assert(commands.has(clipCommand(step.input)), starter.id + ": " + step.input + " missing from move feed");
    }
  }
  for (const route of walls) for (const step of route.steps)
    assert(commands.has(clipCommand(step.input)), "Claudio wall: " + step.input);
  const burstRoute = byId.get("double")!.routes.find((r) => r.label === "Burst → Dash")!;
  const burstAt = burstRoute.steps.findIndex((s) => s.event === "Heat Burst");
  assert.equal(burstRoute.steps[burstAt - 1].input, "1", "Burst after the contacting dash jab");
  assert.equal(burstRoute.steps[burstAt + 1].input, "b+4,2~F", "hold forward on the engager's second mid");
  assert.equal(burstRoute.steps[burstAt + 1].event, "Heat Dash");
  assert.equal(burstRoute.ref, 2157);
  assert(!byId.get("hop")!.routes.some((r) => r.label === "Burst → Dash"), "only the sourced df+1,2 starter claims the extended route");
  assert.deepEqual(byId.get("rising")!.routes[0].steps.map((s) => s.input), ["b+3", "b+3", "b+3", "uf+3+4", "db+1+2", "f,f,F+2"], "current ws2 route keeps its dash-knee pickup");
  assert.equal(byId.get("rising")!.routes[0].ref, "current");
  assert.deepEqual(byId.get("hop")!.routes.map((r) => r.steps.map((s) => s.input)), byId.get("counter")!.routes.map((r) => r.steps.map((s) => s.input)), "equal launch routes group with CH df+2");
  assert(byId.get("star")!.opener.input.startsWith("STB."));
  assert(byId.get("heatDash")!.opener.event === "Heat Dash");
  assert(byId.get("heatLow")!.opener.input === "H.2+3");
  assert(byId.get("starCrush")!.opener.event === "T!", "CH Starburst crush has spent Tornado");
  assert.equal(kit.punish(examples[3])?.input, "d+1+2");
  assert.equal(kit.punish(examples[4])?.input, "3,2");
  assert.equal(kit.punish(examples[5])?.input, "uf+4");
  assert.equal(kit.punish(examples[10])?.input, "ws2");
  assert.equal(kit.punish({ ...examples[4], crouches: true })?.input, "d+1+2", "i14 high ender misses crouching recovery");
  assert.equal(kit.punish({ ...examples[8], crouches: true })?.input, "ws4", "rising high ender misses crouching recovery");
  assert.equal(kit.punish({ ...examples[11], command: "FC.df,d,DF+3", block: "-23a" })?.input, "ws4", "slide needs a float");
  assert.equal(kit.plans.Claudio.find((p) => p.move === "3,2")?.action, "Duck");
  assert.equal(kit.plans.Claudio.find((p) => p.move === "STB.d+1,2")?.action, "SSL");
  for (const opponent of TEKKEN_ROSTER) {
    assert(kit.plans[opponent].length >= 2, "Claudio missing " + opponent);
    assert(focus[getMatchupDataName(opponent)], "Claudio focus missing " + opponent);
    for (const plan of kit.plans[opponent])
      for (const reply of [plan.reply, plan.alternative])
        if (reply && !["whiff", "guard", "parry"].includes(reply))
          assert(commands.has(clipCommand(reply)), `Claudio vs ${opponent}: ${reply} is not in his move feed`);
  }
  assert.equal(kit.plans.Law[0].reply, "ws4");
  assert.equal(kit.plans.Xiaoyu[0].reply, "ws4");
  assert.equal(throws.find((t) => t.move === "uf+1+2")?.break, "1+2");
  assert(positions.some((p) => p.name === "Starburst decision"));
  assert(wake.Wall.length >= 3 && drills.length >= 8);
  for (const distance of carry) assert(walls[distance.wall]);
  console.log(id, starters.length, "starts", starters.flatMap((s) => s.routes).length, "routes", walls.length, "walls", moves.length, "moves", Object.values(kit.plans).flat().length, "defence situations");
}

// Clive's Phoenix Shift paths, pre-Tornado Burst and standing/crouching
// punishment must stay distinct from the Claudio guide and generic plans.
{
  const id = "clive" as const;
  const { starters, walls, carry, sources } = await import("../app/clive/routes.ts");
  const { positions, wake, throws, drills, focus } = await import("../app/clive/pressure.ts");
  const moves: Guide["moves"] = (await import("../app/clive/moves.json", { with: { type: "json" } })).default;
  const commands = new Set(moves.map((m) => m.command));
  const kit = defence(id);
  const byId = new Map(starters.map((s) => [s.id, s]));
  assert.equal(byId.size, starters.length);
  assert(starters.length >= 9 && walls.length >= 5 && carry.length === 4);
  for (const group of groups) assert(starters.some((s) => s.group === group));
  for (const start of starters) {
    assert(commands.has(clipCommand(start.opener.input)), start.id + " opener missing from Clive feed");
    for (const route of start.routes) {
      assert(route.steps.length && route.ref in sources, start.id + "/" + route.label + " lacks a source");
      for (const step of route.steps) assert(commands.has(clipCommand(step.input)), start.id + ": " + step.input + " missing from feed");
    }
  }
  for (const route of walls) for (const step of route.steps)
    assert(commands.has(clipCommand(step.input)), "Clive wall: " + step.input);
  assert.deepEqual(byId.get("upper")!.routes[0].steps.map((s) => s.input), ["db+1+2,1", "GAR.2,2", "b+2", "PHX.2,2"]);
  assert.deepEqual(byId.get("upper")!.routes.map((r) => r.steps.map((s) => s.input)), byId.get("step")!.routes.map((r) => r.steps.map((s) => s.input)), "regular and sidestep launches share routes");
  const burst = byId.get("burst")!.routes[0].steps;
  const burstAt = burst.findIndex((s) => s.event === "Heat Burst");
  assert.equal(burst[burstAt - 1].input, "GAR.3", "Burst only after the Updraft strike connects");
  assert.equal(burst[burstAt + 1].input, "b+2", "pick up the Burst float before Heat rekka");
  assert(burst.findIndex((s) => s.event === "T!") > burstAt, "the Burst must precede Tornado");
  assert(burst.some((s) => s.event === "Heat only" && s.input === "H.u+1+2,2"));
  assert.equal(byId.get("heatDash")!.opener.event, "Heat Dash");
  assert.equal(byId.get("counterLow")!.routes[0].reset, "Wall");
  assert.equal(kit.punish(examples[3])?.input, "1+2");
  assert.equal(kit.punish(examples[4])?.input, "df+1,2,1");
  assert.equal(kit.punish(examples[5])?.input, "df+2");
  assert.equal(kit.punish(examples[8])?.input, "ws1,2");
  assert.equal(kit.punish(examples[10])?.input, "ws2");
  assert.equal(kit.punish({ ...examples[4], crouches: true })?.input, "1+2", "high middle hit misses crouching recovery");
  assert.equal(kit.punish({ ...examples[11], command: "FC.df,d,DF+3", block: "-23a" })?.input, "ws4", "slide needs an airborne float");
  assert.equal(kit.plans.Clive.find((p) => p.move === "b+2")?.action, "Duck");
  assert.equal(kit.plans.Clive.find((p) => p.move === "H.f+2,2,1*")?.action, "Interrupt");
  for (const opponent of TEKKEN_ROSTER) {
    assert(kit.plans[opponent].length >= 2, "Clive missing " + opponent);
    assert(focus[getMatchupDataName(opponent)], "Clive focus missing " + opponent);
    for (const plan of kit.plans[opponent])
      for (const reply of [plan.reply, plan.alternative])
        if (reply && !["whiff", "guard", "parry"].includes(reply))
          assert(commands.has(clipCommand(reply)), `Clive vs ${opponent}: ${reply} is not in his move feed`);
  }
  assert.equal(kit.plans.Law[0].reply, "ws4");
  assert.equal(throws.find((t) => t.move === "uf+1+2")?.break, "1+2");
  assert(positions.some((p) => p.name === "Phoenix Shift fork"));
  assert(wake.Wall.length >= 3 && drills.length >= 8);
  for (const distance of carry) assert(walls[distance.wall]);
  console.log(id, starters.length, "starts", starters.flatMap((s) => s.routes).length, "routes", walls.length, "walls", moves.length, "moves", Object.values(kit.plans).flat().length, "defence situations");
}

for (const [id, standing, rising, burst] of [
  ["anna", "df+2", "ws2", "HAM.3~B"],
  ["armor-king", "uf+4", "ws1", "f+1+2~F"],
  ["asuka", "df+2", "ws3", "uf+3"],
  ["azucena", "df+2", "ws2", "d+4,1~2"],
] as const) {
  const {
    starters,
    walls,
    carry,
    sources,
  }: Pick<Guide, "starters" | "walls" | "carry" | "sources"> = await import(
    "../app/" + id + "/routes.ts"
  );
  const {
    positions,
    wake,
    recall,
  }: Pick<Guide, "positions" | "wake" | "recall"> = await import(
    "../app/" + id + "/pressure.ts"
  );
  const kit = defence(id);
  const keys = new Set(starters.map((x) => x.id));
  assert.equal(keys.size, starters.length);
  for (const g of groups) assert(starters.some((x) => x.group === g));
  for (const command of [standing, rising, "parry"])
    assert(keys.has(kit.launch[command]));
  for (const ref of Object.values(kit.followUp ?? {})) assert(keys.has(ref[0]));
  for (const p of [...positions.map((p) => p.choices), ...Object.values(wake)])
    for (const c of p) if (c[3]) assert(keys.has(c[3]));
  assert((recall?.length ?? 0) >= 10);
  for (const c of carry) assert(walls[c.wall]);
  for (const opponent of TEKKEN_ROSTER) assert(kit.plans[opponent].length >= 2);
  const routes = starters.flatMap((x) => x.routes);
  for (const r of [...routes, ...walls])
    assert(r.steps.length && sources[r.ref]);
  assert(
    routes.some((r) =>
      r.steps.some(
        (s, i) => s.event === "Heat Burst" && r.steps[i - 1]?.input === burst,
      ),
    ),
  );
  assert.equal(kit.punish(examples[5])?.input, standing);
  console.log(
    id,
    starters.length,
    "starters",
    routes.length,
    "routes",
    walls.length,
    "walls",
  );
}

// Devil Jin's high electric, instant-Tornado rising launcher and Heat Crow
// decisions must not collapse into a generic Mishima punish plan.
{
  const id = "devil-jin" as const;
  const { starters, walls, carry, sources } = await import("../app/devil-jin/routes.ts");
  const { positions, wake, throws, drills, focus } = await import("../app/devil-jin/pressure.ts");
  const moves: Guide["moves"] = (await import("../app/devil-jin/moves.json", { with: { type: "json" } })).default;
  const commands = new Set(moves.map((m) => m.command));
  const kit = defence(id);
  const byId = new Map(starters.map((s) => [s.id, s]));
  assert.equal(byId.size, starters.length);
  assert(starters.length >= 10 && walls.length >= 5 && carry.length === 4);
  for (const group of groups) assert(starters.some((s) => s.group === group));
  for (const start of starters) {
    if (start.id !== "parry") assert(commands.has(clipCommand(start.opener.input)), start.id + " opener missing from Devil Jin feed");
    for (const route of start.routes) {
      assert(route.steps.length && route.ref in sources, start.id + "/" + route.label + " has no route source");
      for (const step of route.steps) assert(commands.has(clipCommand(step.input)), start.id + ": " + step.input + " missing from Devil Jin feed");
    }
  }
  for (const route of walls) for (const step of route.steps)
    assert(commands.has(clipCommand(step.input)), "Devil Jin wall: " + step.input);
  assert.equal(byId.get("electric")!.opener.input, "f,n,d,df:2");
  assert.equal(byId.get("rising")!.opener.event, "T!");
  assert.equal(byId.get("sweep")!.opener.event, "T!");
  assert.equal(byId.get("heatSweep")!.opener.input, "H.f,n,d,DF+4,3");
  assert.deepEqual(byId.get("heatDash")!.routes[0].steps.map((s) => s.input), ["3,1,2", "ws1,1", "MCR.4,2,1+2"]);
  assert(sameRoutes(starters, byId.get("canCan")!, byId.get("canCan")!.routes[0]).some((x) => x.other.id === "counterPedal"));
  const burst = byId.get("counterPedal")!.routes.find((r) => r.label === "Heat Burst → Dash")!.steps;
  const burstAt = burst.findIndex((s) => s.event === "Heat Burst");
  assert.equal(burst[burstAt - 1].input, "df+3,2,4", "Burst follows the complete Tornado");
  assert.equal(burst[burstAt + 2].input, "MCR.2,2");
  assert.equal(burst[burstAt + 2].event, "Heat Dash");
  assert.equal(kit.punish(examples[1])?.input, "1,1,2");
  assert.equal(kit.punish(examples[4])?.input, "b+2,3");
  assert.equal(kit.punish(examples[5])?.input, "d+3+4");
  assert.equal(kit.punish(examples[8])?.input, "ws1,2");
  assert.equal(kit.punish(examples[9])?.input, "ws2");
  assert.equal(kit.punish({ ...examples[4], crouches: true })?.input, "df+4,4");
  assert.equal(kit.punish({ ...examples[11], command: "FC.df,d,DF+3", block: "-23a" })?.input, "ws3");
  assert.equal(kit.plans["Devil Jin"][0].action, "SSR");
  assert.match(kit.plans["Devil Jin"][0].timing, /crouch/);
  assert.equal(kit.plans["Devil Jin"][1].move, "H.MCR.1+2");
  assert.equal(kit.plans.Bryan.find((p) => p.move === "qcb+3")?.reply, "ws1,2");
  for (const opponent of TEKKEN_ROSTER) {
    assert(kit.plans[opponent].length >= 2, "Devil Jin missing " + opponent);
    assert(focus[getMatchupDataName(opponent)], "Devil Jin focus missing " + opponent);
    for (const plan of kit.plans[opponent])
      for (const reply of [plan.reply, plan.alternative])
        if (reply && !["whiff", "guard", "parry"].includes(reply))
          assert(commands.has(clipCommand(reply)), `Devil Jin vs ${opponent}: ${reply} missing from move feed`);
  }
  assert(positions.some((p) => p.name === "Crow entry test"));
  assert(wake.Wall.length >= 3 && throws.some((t) => t.break === "1+2") && drills.length >= 8);
  for (const distance of carry) assert(walls[distance.wall]);
  console.log(id, starters.length, "starts", walls.length, "walls", moves.length, "moves", Object.values(kit.plans).flat().length, "defence situations");
}
