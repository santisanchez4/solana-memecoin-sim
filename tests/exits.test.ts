import test from "node:test";
import assert from "node:assert/strict";
import {
  discardOpenCandle,
  evaluateCandleExit,
  processOpenPosition,
} from "../src/exits.ts";
import { openTrade, testRules } from "./helpers.ts";
import type { Candle } from "../src/types.ts";

const rules = testRules();
const trade = openTrade();

function candle(ts: number, o: number, h: number, l: number, c: number): Candle {
  return { ts, open: o, high: h, low: l, close: c, volume: 1 };
}

test("stop loss -18%", () => {
  const hit = evaluateCandleExit(trade, candle(1, 1, 1.01, 0.82, 0.83), rules);
  assert.equal(hit?.reason, "stop_loss");
  assert.ok(Math.abs((hit?.exitMid ?? 0) - 0.82) < 1e-12);
});

test("take profit +40%", () => {
  const hit = evaluateCandleExit(trade, candle(1, 1, 1.4, 0.99, 1.35), rules);
  assert.equal(hit?.reason, "take_profit");
  assert.equal(hit?.exitMid, 1.4);
});

test("vela que toca stop y target cuenta como stop", () => {
  const hit = evaluateCandleExit(trade, candle(1, 1, 1.5, 0.8, 1.1), rules);
  assert.equal(hit?.reason, "stop_loss");
});

test("descarta la vela del minuto en curso", () => {
  const now = Date.parse("2026-12-27T12:00:30.000Z");
  const openTs = Math.floor(now / 60_000) * 60;
  const kept = discardOpenCandle(
    [candle(openTs - 60, 1, 1, 1, 1), candle(openTs, 1, 1, 1, 1)],
    now,
  );
  assert.equal(kept.length, 1);
  assert.equal(kept[0].ts, openTs - 60);
});

test("huecos de minutos sin trades no inventan precios", () => {
  const now = Date.parse("2026-12-27T10:10:00.000Z");
  const t0 = trade.lastProcessedCandleTs;
  const result = processOpenPosition({
    trade,
    candles: [candle(t0 + 180, 1.01, 1.02, 1.0, 1.01)],
    nowMs: now,
    liquidityUsd: 250_000,
    lastPriceUsd: 1,
    fetchFailed: false,
    rules,
  });
  assert.equal(result.decision, null);
  assert.equal(result.lastProcessedCandleTs, t0 + 180);
  assert.equal(result.lastClose, 1.01);
});

test("tiempo máximo 24h", () => {
  const now = trade.openedAtMs + 24 * 3_600_000;
  const nearEnd = Math.floor(now / 1000) - 60;
  const result = processOpenPosition({
    trade,
    candles: [candle(nearEnd, 1.05, 1.06, 1.04, 1.05)],
    nowMs: now,
    liquidityUsd: 250_000,
    lastPriceUsd: 1.05,
    fetchFailed: false,
    rules,
  });
  assert.equal(result.decision?.reason, "max_hold");
  assert.equal(result.decision?.exitMid, 1.05);
});

test("colapso de liquidez sale al peor precio razonable", () => {
  const result = processOpenPosition({
    trade,
    candles: [candle(trade.lastProcessedCandleTs + 60, 0.9, 0.91, 0.4, 0.5)],
    nowMs: trade.openedAtMs + 120_000,
    liquidityUsd: 10_000,
    lastPriceUsd: 0.5,
    fetchFailed: false,
    rules,
  });
  assert.equal(result.decision?.reason, "liquidity_collapse");
  assert.equal(result.decision?.exitMid, 0.4);
});

test("datos faltantes más allá de la tolerancia pueden implicar pérdida total", () => {
  const now = trade.openedAtMs + (rules.exits.missingCandleToleranceMinutes + 5) * 60_000;
  const result = processOpenPosition({
    trade: { ...trade, lastPriceUsd: null },
    candles: [],
    nowMs: now,
    liquidityUsd: null,
    lastPriceUsd: null,
    fetchFailed: true,
    rules,
  });
  assert.equal(result.decision?.reason, "missing_data");
  assert.equal(result.decision?.exitMid, 0);
});
