import type { Candle, Rules, Trade } from "./types.ts";

export type ExitDecision = {
  reason: "stop_loss" | "take_profit" | "max_hold" | "liquidity_collapse" | "missing_data";
  exitMid: number;
  candleTs: number | null;
  note: string;
};

export function currentMinuteTs(nowMs: number): number {
  return Math.floor(nowMs / 60_000) * 60;
}

export function discardOpenCandle(candles: Candle[], nowMs: number): Candle[] {
  const openTs = currentMinuteTs(nowMs);
  return candles.filter((c) => c.ts < openTs);
}

export function sortCandles(candles: Candle[]): Candle[] {
  return [...candles].sort((a, b) => a.ts - b.ts);
}

export function stopPrice(entry: number, rules: Rules): number {
  return (entry * (100 - rules.exits.stopLossPct)) / 100;
}

export function targetPrice(entry: number, rules: Rules): number {
  return (entry * (100 + rules.exits.takeProfitPct)) / 100;
}

export function worstReasonablePrice(opts: {
  lastPriceUsd: number | null;
  candles: Candle[];
  entryMid: number;
}): number {
  const prices: number[] = [];
  if (opts.lastPriceUsd !== null && opts.lastPriceUsd > 0) prices.push(opts.lastPriceUsd);
  for (const c of opts.candles) {
    if (c.low > 0) prices.push(c.low);
    if (c.close > 0) prices.push(c.close);
  }
  if (!prices.length) return 0;
  return Math.min(...prices);
}

export function evaluateCandleExit(trade: Trade, candle: Candle, rules: Rules): ExitDecision | null {
  const stop = stopPrice(trade.entryMid, rules);
  const target = targetPrice(trade.entryMid, rules);
  const hitStop = candle.low <= stop;
  const hitTarget = candle.high >= target;
  if (hitStop && hitTarget) {
    const fill = candle.open <= stop ? candle.open : stop;
    return {
      reason: "stop_loss",
      exitMid: fill,
      candleTs: candle.ts,
      note: "la misma vela tocó stop y target: cuenta como stop",
    };
  }
  if (hitStop) {
    const fill = candle.open <= stop ? candle.open : stop;
    return { reason: "stop_loss", exitMid: fill, candleTs: candle.ts, note: "stop loss" };
  }
  if (hitTarget) {
    const fill = candle.open >= target ? candle.open : target;
    return { reason: "take_profit", exitMid: fill, candleTs: candle.ts, note: "take profit" };
  }
  return null;
}

export function evaluateTimeExit(trade: Trade, lastClose: number | null, nowMs: number, rules: Rules): ExitDecision | null {
  const maxMs = rules.exits.maxHoldHours * 3_600_000;
  if (nowMs - trade.openedAtMs < maxMs) return null;
  if (lastClose === null || !(lastClose > 0)) {
    return {
      reason: "missing_data",
      exitMid: 0,
      candleTs: null,
      note: "tiempo máximo alcanzado sin precio de cierre usable",
    };
  }
  return { reason: "max_hold", exitMid: lastClose, candleTs: null, note: "tiempo máximo 24h" };
}

export function evaluateLiquidityCollapse(
  liquidityUsd: number | null,
  lastPriceUsd: number | null,
  candles: Candle[],
  entryMid: number,
  rules: Rules,
): ExitDecision | null {
  if (liquidityUsd === null) return null;
  if (liquidityUsd >= rules.exits.minLiquidityUsd) return null;
  const worst = worstReasonablePrice({ lastPriceUsd, candles, entryMid });
  return {
    reason: "liquidity_collapse",
    exitMid: worst,
    candleTs: null,
    note: `liquidez ${liquidityUsd} < umbral ${rules.exits.minLiquidityUsd}`,
  };
}

export function evaluateMissingData(opts: {
  trade: Trade;
  candles: Candle[];
  nowMs: number;
  fetchFailed: boolean;
  lastPriceUsd: number | null;
  rules: Rules;
}): ExitDecision | null {
  const toleranceMs = opts.rules.exits.missingCandleToleranceMinutes * 60_000;
  const lastTs = opts.candles.length
    ? opts.candles[opts.candles.length - 1].ts * 1000
    : opts.trade.lastProcessedCandleTs * 1000;
  const age = opts.nowMs - (lastTs || opts.trade.openedAtMs);
  if (!opts.fetchFailed && age <= toleranceMs) return null;
  if (opts.fetchFailed && age <= toleranceMs && opts.candles.length) return null;
  if (!opts.fetchFailed && opts.candles.length === 0 && age <= toleranceMs) return null;
  if (age <= toleranceMs && !opts.fetchFailed) return null;
  if (age <= toleranceMs) return null;
  const worst = worstReasonablePrice({
    lastPriceUsd: opts.lastPriceUsd,
    candles: opts.candles,
    entryMid: opts.trade.entryMid,
  });
  return {
    reason: "missing_data",
    exitMid: worst,
    candleTs: null,
    note: opts.fetchFailed
      ? "faltan velas o falló la descarga más allá de la tolerancia"
      : "hueco de velas más allá de la tolerancia",
  };
}

export function processOpenPosition(opts: {
  trade: Trade;
  candles: Candle[];
  nowMs: number;
  liquidityUsd: number | null;
  lastPriceUsd: number | null;
  fetchFailed: boolean;
  rules: Rules;
}): { decision: ExitDecision | null; lastProcessedCandleTs: number; lastClose: number | null } {
  const closed = sortCandles(discardOpenCandle(opts.candles, opts.nowMs)).filter(
    (c) => c.ts > opts.trade.lastProcessedCandleTs,
  );
  let lastProcessed = opts.trade.lastProcessedCandleTs;
  let lastClose = opts.trade.lastPriceUsd;

  const liq = evaluateLiquidityCollapse(
    opts.liquidityUsd,
    opts.lastPriceUsd ?? lastClose,
    closed,
    opts.trade.entryMid,
    opts.rules,
  );
  if (liq) return { decision: liq, lastProcessedCandleTs: lastProcessed, lastClose };

  for (const candle of closed) {
    lastProcessed = candle.ts;
    lastClose = candle.close;
    const hit = evaluateCandleExit(opts.trade, candle, opts.rules);
    if (hit) return { decision: hit, lastProcessedCandleTs: lastProcessed, lastClose };
    const time = evaluateTimeExit(opts.trade, lastClose, candle.ts * 1000 + 60_000, opts.rules);
    if (time) return { decision: time, lastProcessedCandleTs: lastProcessed, lastClose };
  }

  const timeNow = evaluateTimeExit(opts.trade, lastClose, opts.nowMs, opts.rules);
  if (timeNow && timeNow.reason === "max_hold") {
    return { decision: timeNow, lastProcessedCandleTs: lastProcessed, lastClose };
  }

  const missing = evaluateMissingData({
    trade: opts.trade,
    candles: closed,
    nowMs: opts.nowMs,
    fetchFailed: opts.fetchFailed,
    lastPriceUsd: opts.lastPriceUsd ?? lastClose,
    rules: opts.rules,
  });
  if (missing) return { decision: missing, lastProcessedCandleTs: lastProcessed, lastClose };

  if (timeNow) return { decision: timeNow, lastProcessedCandleTs: lastProcessed, lastClose };

  return { decision: null, lastProcessedCandleTs: lastProcessed, lastClose };
}
