import test from "node:test";
import assert from "node:assert/strict";
import { buyPressureSignal, momentumSignal, pullbackSignal } from "../src/strategies.ts";
import { baseCandidate, testRules } from "./helpers.ts";

const rules = testRules();

test("momentum positivo: breakout con aceleración de volumen", () => {
  const c = baseCandidate({
    priceChangeH1: 8,
    priceChangeH6: 10,
    volumeH1: 40_000,
    volumeH24: 400_000,
    txns: { ...baseCandidate().txns, h1: { buys: 80, sells: 40 } },
  });
  assert.equal(momentumSignal(c, rules).ok, true);
});

test("momentum negativo: sin aceleración o sin datos", () => {
  assert.equal(momentumSignal(baseCandidate({ volumeH1: 1_000, volumeH24: 400_000 }), rules).ok, false);
  assert.equal(momentumSignal(baseCandidate({ priceChangeH1: null }), rules).ok, false);
  assert.equal(momentumSignal(baseCandidate({ priceChangeH1: 1 }), rules).ok, false);
});

test("pullback positivo: retroceso acotado en tendencia alcista", () => {
  const c = baseCandidate({ priceChangeH24: 20, priceChangeH6: 8, priceChangeH1: -5 });
  assert.equal(pullbackSignal(c, rules).ok, true);
});

test("pullback negativo: sin tendencia o retroceso excesivo", () => {
  assert.equal(pullbackSignal(baseCandidate({ priceChangeH24: 1, priceChangeH1: -5 }), rules).ok, false);
  assert.equal(pullbackSignal(baseCandidate({ priceChangeH24: 20, priceChangeH6: 8, priceChangeH1: -20 }), rules).ok, false);
  assert.equal(pullbackSignal(baseCandidate({ priceChangeH1: null }), rules).ok, false);
});

test("buy_pressure positivo: ratio alto y liquidez estable", () => {
  const c = baseCandidate({
    priceChangeH1: 1,
    liquidityUsd: 250_000,
    txns: { ...baseCandidate().txns, h1: { buys: 80, sells: 40 } },
  });
  assert.equal(buyPressureSignal(c, rules, 245_000).ok, true);
});

test("buy_pressure negativo: ratio bajo, pocas compras o liquidez inestable", () => {
  assert.equal(
    buyPressureSignal(baseCandidate({ txns: { ...baseCandidate().txns, h1: { buys: 30, sells: 40 } } }), rules, 250_000).ok,
    false,
  );
  assert.equal(
    buyPressureSignal(baseCandidate({ txns: { ...baseCandidate().txns, h1: { buys: 10, sells: 1 } } }), rules, 250_000).ok,
    false,
  );
  assert.equal(buyPressureSignal(baseCandidate({ liquidityUsd: 250_000 }), rules, 100_000).ok, false);
  assert.equal(buyPressureSignal(baseCandidate({ txns: { ...baseCandidate().txns, h1: null } }), rules, null).ok, false);
});
