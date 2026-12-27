import test from "node:test";
import assert from "node:assert/strict";
import {
  applySlippage,
  buildCosts,
  dexFeeUsd,
  liquiditySlippageBps,
  netPnlAfterCosts,
  networkCostUsd,
  normalizePriceImpactPct,
} from "../src/costs.ts";
import { testRules } from "./helpers.ts";

const rules = testRules();

test("comisión DEX por lado", () => {
  assert.equal(dexFeeUsd(50, rules), 50 * rules.costs.dexFeeBps / 10_000);
});

test("slippage por liquidez crece si el tamaño es grande respecto del pool", () => {
  const tight = liquiditySlippageBps(50, 1_000_000, rules);
  const thin = liquiditySlippageBps(50, 100_000, rules);
  assert.ok(thin > tight);
  assert.equal(liquiditySlippageBps(50, null, rules), rules.costs.maxSlippageBps);
});

test("normalización segura de priceImpactPct", () => {
  assert.equal(normalizePriceImpactPct("0.0001"), 0.01);
  assert.equal(normalizePriceImpactPct("0"), 0);
  assert.equal(normalizePriceImpactPct("1"), 100);
  assert.equal(normalizePriceImpactPct("1.5"), 1.5);
  assert.equal(normalizePriceImpactPct("150"), null);
  assert.equal(normalizePriceImpactPct("nope"), null);
  assert.equal(normalizePriceImpactPct(-0.1), null);
});

test("costo de red Solana base + priority", () => {
  assert.equal(networkCostUsd(rules), rules.costs.networkBaseFeeUsd + rules.costs.networkPriorityFeeUsd);
});

test("P&L neto después de costos", () => {
  const entry = buildCosts({
    notionalUsd: 50,
    sizeUsd: 50,
    liquidityUsd: 250_000,
    rules,
    jupiterImpactPct: null,
    historical: false,
  });
  const exit = buildCosts({
    notionalUsd: 70,
    sizeUsd: 50,
    liquidityUsd: 250_000,
    rules,
    jupiterImpactPct: null,
    historical: true,
  });
  const gross = 20;
  const net = netPnlAfterCosts(gross, entry, exit);
  assert.ok(net < gross);
  assert.equal(net, gross - entry.totalUsd - exit.totalUsd);
  assert.ok(applySlippage(1, "buy", 30) > 1);
  assert.ok(applySlippage(1, "sell", 30) < 1);
});
