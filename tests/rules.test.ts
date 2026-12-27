import test from "node:test";
import assert from "node:assert/strict";
import {
  checkOpen,
  evaluateUniverse,
  filterUniverse,
  positionSizeUsd,
} from "../src/rules.ts";
import { baseCandidate, openTrade, testRules } from "./helpers.ts";

const rules = testRules();
const now = Date.parse("2026-12-27T12:00:00.000Z");

test("acepta memecoin con edad > 24h, liquidez >= 100k y vol24h >= 250k", () => {
  assert.equal(evaluateUniverse(baseCandidate(), rules, now).ok, true);
});

test("rechaza pool con edad <= 24h", () => {
  const c = baseCandidate({ pairCreatedAt: now - 24 * 3_600_000 });
  const r = evaluateUniverse(c, rules, now);
  assert.equal(r.ok, false);
  if (!r.ok) assert.match(r.reasons.join("|"), /edad/);
});

test("rechaza liquidez < 100000", () => {
  const r = evaluateUniverse(baseCandidate({ liquidityUsd: 99_999 }), rules, now);
  assert.equal(r.ok, false);
});

test("rechaza volumen 24h < 250000", () => {
  const r = evaluateUniverse(baseCandidate({ volumeH24: 249_999 }), rules, now);
  assert.equal(r.ok, false);
});

test("excluye stablecoins y majors aunque pasen filtros", () => {
  for (const symbol of ["USDC", "USDT", "SOL", "WSOL", "WBTC", "WETH", "JITOSOL", "MSOL"]) {
    const r = evaluateUniverse(baseCandidate({ baseSymbol: symbol }), rules, now);
    assert.equal(r.ok, false, symbol);
  }
  const mint = evaluateUniverse(
    baseCandidate({ baseMint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", baseSymbol: "FAKE" }),
    rules,
    now,
  );
  assert.equal(mint.ok, false);
});

test("rechaza si faltan datos canónicos", () => {
  assert.equal(evaluateUniverse(baseCandidate({ pairCreatedAt: null }), rules, now).ok, false);
  assert.equal(evaluateUniverse(baseCandidate({ liquidityUsd: null }), rules, now).ok, false);
  assert.equal(evaluateUniverse(baseCandidate({ volumeH24: null }), rules, now).ok, false);
  assert.equal(evaluateUniverse(baseCandidate({ priceUsd: null }), rules, now).ok, false);
});

test("máximo 5% por posición", () => {
  const size = positionSizeUsd(1000, rules);
  assert.equal(size, 50);
  const reasons = checkOpen(
    {
      wallet: "momentum",
      equityUsd: 1000,
      cashUsd: 1000,
      dayStartEquityUsd: 1000,
      openTrades: [],
      candidate: baseCandidate(),
      sizeUsd: 50.01,
      estimatedCostsUsd: 0.2,
    },
    rules,
    now,
  );
  assert.match(reasons.join("|"), /5%/);
});

test("máximo 5 posiciones abiertas", () => {
  const open = Array.from({ length: 5 }, (_, i) =>
    openTrade({ id: `t${i}`, pairAddress: `P${i}`, baseMint: `M${i}` }),
  );
  const reasons = checkOpen(
    {
      wallet: "momentum",
      equityUsd: 1000,
      cashUsd: 700,
      dayStartEquityUsd: 1000,
      openTrades: open,
      candidate: baseCandidate(),
      sizeUsd: 50,
      estimatedCostsUsd: 0.2,
    },
    rules,
    now,
  );
  assert.match(reasons.join("|"), /máximo/);
});

test("freno diario -10% bloquea compras nuevas", () => {
  const reasons = checkOpen(
    {
      wallet: "momentum",
      equityUsd: 900,
      cashUsd: 900,
      dayStartEquityUsd: 1000,
      openTrades: [],
      candidate: baseCandidate(),
      sizeUsd: 45,
      estimatedCostsUsd: 0.2,
    },
    rules,
    now,
  );
  assert.match(reasons.join("|"), /corte diario/);
});

test("filterUniverse deja solo memecoins válidas y una pool por mint", () => {
  const list = filterUniverse(
    [
      baseCandidate(),
      baseCandidate({ pairAddress: "other", liquidityUsd: 300_000 }),
      baseCandidate({ baseSymbol: "USDC", baseMint: "usdc" }),
      baseCandidate({ liquidityUsd: 10 }),
    ],
    rules,
    now,
  );
  assert.equal(list.length, 1);
  assert.equal(list[0].liquidityUsd, 300_000);
});
