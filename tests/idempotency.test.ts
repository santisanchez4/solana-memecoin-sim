import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runSimulation } from "../src/engine.ts";
import { parseEquity } from "../src/state.ts";
import { baseCandidate, jsonResponse, tempDir, testRules } from "./helpers.ts";

const rules = testRules();
const candidate = baseCandidate({
  priceChangeH1: 8,
  priceChangeH6: 10,
  priceChangeH24: 20,
  volumeH1: 40_000,
  volumeH24: 400_000,
});

function mockFetch(url: string): Promise<Response> {
  const u = String(url);
  if (u.includes("jup.ag")) return Promise.resolve(jsonResponse({ priceImpactPct: "0.0001" }));
  if (u.includes("dexscreener.com/latest/dex/pairs")) {
    return Promise.resolve(jsonResponse({ pairs: [dexPair()] }));
  }
  if (u.includes("ohlcv/minute")) {
    return Promise.resolve(jsonResponse({ data: { attributes: { ohlcv_list: [] } } }));
  }
  return Promise.resolve(jsonResponse([]));
}

function dexPair() {
  return {
    chainId: "solana",
    dexId: "raydium",
    url: "https://dexscreener.com/solana/x",
    pairAddress: candidate.pairAddress,
    baseToken: { address: candidate.baseMint, name: candidate.baseName, symbol: candidate.baseSymbol },
    quoteToken: { address: candidate.quoteMint, name: "Wrapped SOL", symbol: "SOL" },
    priceUsd: "1",
    liquidity: { usd: 250000 },
    volume: { h24: 400000, h6: 120000, h1: 40000, m5: 5000 },
    priceChange: { m5: 1, h1: 8, h6: 10, h24: 20 },
    pairCreatedAt: candidate.pairCreatedAt,
    txns: candidate.txns,
  };
}

test("doble ejecución consecutiva no duplica aperturas ni cierres", async () => {
  const dir = tempDir();
  const clock = { now: () => new Date("2026-12-27T12:00:00.000Z") };
  const deps = {
    dataDir: dir,
    rules,
    clock,
    fetchFn: mockFetch as typeof fetch,
    discover: async () => [candidate],
    logger: { info() {}, warn() {}, error() {} },
  };
  const first = await runSimulation(deps);
  const second = await runSimulation(deps);
  assert.ok(first.opened.length >= 1);
  assert.equal(second.opened.length, 0);
  const trades = JSON.parse(readFileSync(join(dir, "trades.json"), "utf8")) as { id: string }[];
  const control = JSON.parse(readFileSync(join(dir, "control-trades.json"), "utf8")) as { id: string }[];
  const ids = [...trades, ...control].map((t) => t.id);
  assert.equal(ids.length, new Set(ids).size);
  assert.equal(ids.length, first.opened.length);
});

test("equity.csv mantiene fechas en orden", async () => {
  const dir = tempDir();
  let t = Date.parse("2026-12-27T12:00:00.000Z");
  const deps = {
    dataDir: dir,
    rules,
    clock: { now: () => new Date(t) },
    fetchFn: mockFetch as typeof fetch,
    discover: async () => [candidate],
    logger: { info() {}, warn() {}, error() {} },
  };
  await runSimulation(deps);
  t += 31 * 60_000;
  await runSimulation(deps);
  const csv = readFileSync(join(dir, "equity.csv"), "utf8");
  const rows = parseEquity(csv);
  assert.ok(rows.length >= 2);
  for (let i = 1; i < rows.length; i++) {
    assert.ok(rows[i].timestamp >= rows[i - 1].timestamp);
  }
});
