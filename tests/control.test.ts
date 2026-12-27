import test from "node:test";
import assert from "node:assert/strict";
import { pickControlCandidates } from "../src/control.ts";
import { applySlippage, buildCosts } from "../src/costs.ts";
import { evaluateCandleExit } from "../src/exits.ts";
import { positionSizeUsd } from "../src/rules.ts";
import { baseCandidate, openTrade, testRules } from "./helpers.ts";

const rules = testRules();

test("reproducibilidad con semilla guardada", () => {
  const candidates = [
    baseCandidate({ pairAddress: "A", baseMint: "MA" }),
    baseCandidate({ pairAddress: "B", baseMint: "MB" }),
    baseCandidate({ pairAddress: "C", baseMint: "MC" }),
    baseCandidate({ pairAddress: "D", baseMint: "MD" }),
  ];
  const a = pickControlCandidates(candidates, 2, 20261227);
  const b = pickControlCandidates(candidates, 2, 20261227);
  assert.deepEqual(a.picks.map((p) => p.pairAddress), b.picks.map((p) => p.pairAddress));
  assert.equal(a.nextState, b.nextState);
  const c = pickControlCandidates(candidates, 2, a.nextState);
  assert.notEqual(c.picks.map((p) => p.pairAddress).join(), a.picks.map((p) => p.pairAddress).join());
});

test("elige sobre la misma lista filtrada de candidatos", () => {
  const filtered = [
    baseCandidate({ pairAddress: "Z", baseMint: "MZ" }),
    baseCandidate({ pairAddress: "Y", baseMint: "MY" }),
  ];
  const { picks } = pickControlCandidates(filtered, 5, 1);
  assert.equal(picks.length, 2);
  for (const p of picks) assert.ok(filtered.some((c) => c.pairAddress === p.pairAddress));
});

test("mismo sizing, salidas y costos que las otras carteras", () => {
  assert.equal(positionSizeUsd(1000, rules), 50);
  const costs = buildCosts({
    notionalUsd: 50,
    sizeUsd: 50,
    liquidityUsd: 250_000,
    rules,
    jupiterImpactPct: null,
    historical: true,
  });
  assert.ok(costs.totalUsd > 0);
  const trade = openTrade({ wallet: "control", entryMid: 1 });
  const stop = evaluateCandleExit(trade, { ts: 1, open: 1, high: 1, low: 0.82, close: 0.82, volume: 1 }, rules);
  const target = evaluateCandleExit(trade, { ts: 1, open: 1, high: 1.4, low: 1, close: 1.4, volume: 1 }, rules);
  assert.equal(stop?.reason, "stop_loss");
  assert.equal(target?.reason, "take_profit");
  assert.ok(applySlippage(1, "sell", costs.slippageBps) < 1);
});
