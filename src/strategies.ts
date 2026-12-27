import type { Candidate, Rules } from "./types.ts";

export type Signal = { ok: true; reason: string } | { ok: false; reason: string };

function need(n: number | null, label: string): n is number {
  return n !== null && Number.isFinite(n);
}

export function momentumSignal(c: Candidate, rules: Rules): Signal {
  const p = rules.strategies.momentum;
  if (!need(c.priceChangeH1, "h1") || !need(c.priceChangeH6, "h6")) {
    return { ok: false, reason: "faltan cambios de precio para momentum" };
  }
  if (!need(c.volumeH1, "vol h1") || !need(c.volumeH24, "vol h24") || !(c.volumeH24 > 0)) {
    return { ok: false, reason: "faltan volúmenes para momentum" };
  }
  if (!c.txns.h1) return { ok: false, reason: "faltan txns h1 para momentum" };
  if (c.priceChangeH1 < p.minPriceChangeH1Pct) {
    return { ok: false, reason: `h1 ${c.priceChangeH1}% < ${p.minPriceChangeH1Pct}%` };
  }
  if (c.priceChangeH6 < p.minPriceChangeH6Pct) {
    return { ok: false, reason: `h6 ${c.priceChangeH6}% < ${p.minPriceChangeH6Pct}%` };
  }
  const accel = (c.volumeH1 * 24) / c.volumeH24;
  if (accel < p.volumeAccelMin) {
    return { ok: false, reason: `aceleración de volumen ${accel.toFixed(2)} < ${p.volumeAccelMin}` };
  }
  if (c.txns.h1.buys < p.minBuysH1) {
    return { ok: false, reason: `compras h1 ${c.txns.h1.buys} < ${p.minBuysH1}` };
  }
  return { ok: true, reason: `momentum h1=${c.priceChangeH1}% accel=${accel.toFixed(2)}` };
}

export function pullbackSignal(c: Candidate, rules: Rules): Signal {
  const p = rules.strategies.pullback;
  if (!need(c.priceChangeH24, "h24") || !need(c.priceChangeH6, "h6") || !need(c.priceChangeH1, "h1")) {
    return { ok: false, reason: "faltan cambios de precio para pullback" };
  }
  if (c.priceChangeH24 < p.minPriceChangeH24Pct) {
    return { ok: false, reason: `h24 ${c.priceChangeH24}% < ${p.minPriceChangeH24Pct}%` };
  }
  if (c.priceChangeH6 < p.minPriceChangeH6Pct) {
    return { ok: false, reason: `h6 ${c.priceChangeH6}% < ${p.minPriceChangeH6Pct}%` };
  }
  if (c.priceChangeH1 > p.maxPullbackH1Pct || c.priceChangeH1 < p.minPullbackH1Pct) {
    return {
      ok: false,
      reason: `retroceso h1 ${c.priceChangeH1}% fuera de [${p.minPullbackH1Pct}, ${p.maxPullbackH1Pct}]`,
    };
  }
  return { ok: true, reason: `pullback h24=${c.priceChangeH24}% h1=${c.priceChangeH1}%` };
}

export function buyPressureSignal(
  c: Candidate,
  rules: Rules,
  previousLiquidityUsd: number | null,
): Signal {
  const p = rules.strategies.buy_pressure;
  const window = c.txns[p.window];
  if (!window) return { ok: false, reason: `faltan txns ${p.window} para buy_pressure` };
  if (!need(c.priceChangeH1, "h1")) return { ok: false, reason: "falta priceChange h1" };
  if (c.liquidityUsd === null) return { ok: false, reason: "falta liquidez" };
  if (window.buys < p.minBuys) return { ok: false, reason: `compras ${window.buys} < ${p.minBuys}` };
  const ratio = window.sells === 0 ? Number.POSITIVE_INFINITY : window.buys / window.sells;
  if (ratio < p.minBuySellRatio) {
    return { ok: false, reason: `ratio compras/ventas ${ratio.toFixed(2)} < ${p.minBuySellRatio}` };
  }
  if (c.priceChangeH1 < p.minPriceChangeH1Pct) {
    return { ok: false, reason: `h1 ${c.priceChangeH1}% < ${p.minPriceChangeH1Pct}%` };
  }
  if (previousLiquidityUsd !== null && previousLiquidityUsd > 0) {
    const changePct = (Math.abs(c.liquidityUsd - previousLiquidityUsd) * 100) / previousLiquidityUsd;
    if (changePct > p.maxLiquidityChangePct) {
      return { ok: false, reason: `liquidez cambió ${changePct.toFixed(2)}% > ${p.maxLiquidityChangePct}%` };
    }
  }
  return { ok: true, reason: `buy_pressure ratio=${Number.isFinite(ratio) ? ratio.toFixed(2) : "inf"}` };
}
