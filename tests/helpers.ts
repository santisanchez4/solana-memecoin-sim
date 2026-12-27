import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { loadRules } from "../src/rules.ts";
import type { Candidate, Rules, Trade } from "../src/types.ts";

export function testRules(): Rules {
  const r = loadRules();
  r.http.geckoMinIntervalMs = 0;
  r.http.dexMinIntervalMs = 0;
  r.http.jupiterMinIntervalMs = 0;
  r.http.maxRetries = 0;
  return r;
}

export function tempDir(): string {
  return mkdtempSync(join(tmpdir(), "meme-sim-"));
}

export function baseCandidate(over: Partial<Candidate> = {}): Candidate {
  const now = Date.parse("2026-12-27T12:00:00.000Z");
  return {
    chainId: "solana",
    pairAddress: "Pair111111111111111111111111111111111111111",
    dexId: "raydium",
    baseMint: "Mint111111111111111111111111111111111111111",
    baseSymbol: "WIF",
    baseName: "dogwifhat",
    quoteMint: "So11111111111111111111111111111111111111112",
    quoteSymbol: "SOL",
    priceUsd: 1,
    liquidityUsd: 250_000,
    volumeH24: 400_000,
    volumeH1: 40_000,
    volumeH6: 120_000,
    volumeM5: 5_000,
    pairCreatedAt: now - 48 * 3_600_000,
    priceChangeM5: 1,
    priceChangeH1: 8,
    priceChangeH6: 12,
    priceChangeH24: 20,
    txns: {
      m5: { buys: 20, sells: 10 },
      h1: { buys: 80, sells: 40 },
      h6: { buys: 300, sells: 200 },
      h24: { buys: 900, sells: 700 },
    },
    url: "https://dexscreener.com/solana/pair",
    ...over,
  };
}

export function openTrade(over: Partial<Trade> = {}): Trade {
  return {
    id: "momentum:pair:window",
    wallet: "momentum",
    pairAddress: "Pair111111111111111111111111111111111111111",
    baseMint: "Mint111111111111111111111111111111111111111",
    symbol: "WIF",
    qty: 50,
    sizeUsd: 50,
    entryMid: 1,
    entryFill: 1.003,
    openedAt: "2026-12-27T10:00:00.000Z",
    openedAtMs: Date.parse("2026-12-27T10:00:00.000Z"),
    windowId: "2026-12-27T10:00:00.000Z",
    lastProcessedCandleTs: Date.parse("2026-12-27T10:00:00.000Z") / 1000,
    lastPriceUsd: 1,
    lastLiquidityUsd: 250_000,
    entryCosts: {
      dexFeeUsd: 0.125,
      slippageUsd: 0.15,
      slippageBps: 30,
      networkUsd: 0.012,
      totalUsd: 0.287,
      source: "liquidity_fallback",
    },
    status: "open",
    ...over,
  };
}

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}
