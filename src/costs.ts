import { parseFinite } from "./sanitize.ts";
import type { CostBreakdown, Rules } from "./types.ts";

/**
 * Jupiter Swap V1 documents priceImpactPct as a decimal string in [0, 1].
 * Some payloads historically looked like percentages. Normalize conservatively:
 * - [0, 1] => fraction, multiply by 100
 * - (1, 100] => already a percent
 * - otherwise invalid
 */
export function normalizePriceImpactPct(raw: unknown): number | null {
  const n = parseFinite(raw);
  if (n === null || n < 0) return null;
  if (n <= 1) return n * 100;
  if (n <= 100) return n;
  return null;
}

export function networkCostUsd(rules: Rules): number {
  return rules.costs.networkBaseFeeUsd + rules.costs.networkPriorityFeeUsd;
}

export function dexFeeUsd(notionalUsd: number, rules: Rules): number {
  return (notionalUsd * rules.costs.dexFeeBps) / 10_000;
}

export function liquiditySlippageBps(sizeUsd: number, liquidityUsd: number | null, rules: Rules): number {
  if (liquidityUsd === null || !(liquidityUsd > 0) || !(sizeUsd > 0)) {
    return rules.costs.maxSlippageBps;
  }
  const ratioBps = (sizeUsd / liquidityUsd) * 10_000 * rules.costs.slippageLiquidityMultiplier;
  const bps = rules.costs.baseSlippageBps + ratioBps;
  return Math.min(rules.costs.maxSlippageBps, Math.max(rules.costs.baseSlippageBps, bps));
}

export function applySlippage(mid: number, side: "buy" | "sell", slippageBps: number): number {
  const frac = slippageBps / 10_000;
  return side === "buy" ? mid * (1 + frac) : mid * (1 - frac);
}

export function buildCosts(opts: {
  notionalUsd: number;
  sizeUsd: number;
  liquidityUsd: number | null;
  rules: Rules;
  jupiterImpactPct: number | null;
  historical: boolean;
}): CostBreakdown {
  const { notionalUsd, sizeUsd, liquidityUsd, rules, jupiterImpactPct, historical } = opts;
  let slippageBps: number;
  let source: CostBreakdown["source"];
  if (!historical && jupiterImpactPct !== null) {
    slippageBps = Math.min(rules.costs.maxSlippageBps, Math.max(0, jupiterImpactPct * 100));
    const floor = liquiditySlippageBps(sizeUsd, liquidityUsd, rules);
    slippageBps = Math.max(slippageBps, floor);
    source = "jupiter";
  } else if (historical) {
    slippageBps = liquiditySlippageBps(sizeUsd, liquidityUsd, rules);
    source = "historical_liquidity";
  } else {
    slippageBps = liquiditySlippageBps(sizeUsd, liquidityUsd, rules);
    source = "liquidity_fallback";
  }
  const dex = dexFeeUsd(notionalUsd, rules);
  const slip = (notionalUsd * slippageBps) / 10_000;
  const network = networkCostUsd(rules);
  return {
    dexFeeUsd: dex,
    slippageUsd: slip,
    slippageBps,
    networkUsd: network,
    totalUsd: dex + slip + network,
    source,
  };
}

export function netPnlAfterCosts(grossPnlUsd: number, entryCosts: CostBreakdown, exitCosts: CostBreakdown): number {
  return grossPnlUsd - entryCosts.totalUsd - exitCosts.totalUsd;
}
