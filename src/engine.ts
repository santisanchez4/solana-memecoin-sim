import { applySlippage, buildCosts, netPnlAfterCosts } from "./costs.ts";
import { pickControlCandidates } from "./control.ts";
import { discoverCandidates, fetchPair } from "./dexscreener.ts";
import { processOpenPosition } from "./exits.ts";
import { fetchMinuteCandles } from "./geckoterminal.ts";
import { quoteBuyImpactPct } from "./jupiter.ts";
import { dataDir, ensureDataDirs } from "./paths.ts";
import {
  checkOpen,
  filterUniverse,
  loadRules,
  markEquity,
  positionSizeUsd,
  runWindowId,
  utcDayKey,
} from "./rules.ts";
import { sanitizeSymbol } from "./sanitize.ts";
import {
  acquireLock,
  appendEquity,
  appendRun,
  loadState,
  loadTrades,
  persistAll,
  tradeCloseId,
  tradeOpenId,
  writeSnapshot,
} from "./state.ts";
import { buyPressureSignal, momentumSignal, pullbackSignal } from "./strategies.ts";
import {
  WALLETS,
  type Candidate,
  type Clock,
  type FetchLike,
  type Logger,
  type Rules,
  type SimState,
  type Trade,
  type WalletId,
} from "./types.ts";

export type RunDeps = {
  fetchFn?: FetchLike;
  clock?: Clock;
  dataDir?: string;
  rules?: Rules;
  logger?: Logger;
  discover?: (fetchFn: FetchLike, rules: Rules, log: (msg: string) => void) => Promise<Candidate[]>;
};

export type RunResult = {
  windowId: string;
  opened: string[];
  closed: string[];
  skipped: string[];
  notes: string[];
};

const defaultLogger: Logger = {
  info: (m) => console.log(m),
  warn: (m) => console.warn(m),
  error: (m) => console.error(m),
};

function walletTrades(trades: Trade[], wallet: WalletId): Trade[] {
  return trades.filter((t) => t.wallet === wallet);
}

function refreshDay(state: SimState, now: Date): void {
  const key = utcDayKey(now);
  for (const id of WALLETS) {
    const w = state.wallets[id];
    if (w.dayKey !== key) {
      w.dayKey = key;
      w.dayStartEquityUsd = w.equityUsd;
    }
  }
}

function closeTrade(
  trade: Trade,
  exitMid: number,
  reason: string,
  now: Date,
  rules: Rules,
  candleTs: number | null,
): Trade {
  const sizeUsd = trade.qty * Math.max(exitMid, 0);
  const exitCosts = buildCosts({
    notionalUsd: Math.max(sizeUsd, 0),
    sizeUsd: trade.sizeUsd,
    liquidityUsd: trade.lastLiquidityUsd,
    rules,
    jupiterImpactPct: null,
    historical: true,
  });
  const exitFill = exitMid > 0 ? applySlippage(exitMid, "sell", exitCosts.slippageBps) : 0;
  const gross = trade.qty * (exitMid - trade.entryMid);
  const proceeds = Math.max(0, trade.qty * exitFill - exitCosts.dexFeeUsd - exitCosts.networkUsd);
  const costsUsd = trade.entryCosts.totalUsd + exitCosts.totalUsd;
  const net = netPnlAfterCosts(gross, trade.entryCosts, exitCosts);
  return {
    trade: {
      ...trade,
      status: "closed" as const,
      exitMid,
      exitFill,
      closedAt: now.toISOString(),
      closeReason: reason,
      exitCosts,
      grossPnlUsd: gross,
      costsUsd,
      netPnlUsd: net,
      lastProcessedCandleTs: candleTs ?? trade.lastProcessedCandleTs,
      lastPriceUsd: exitMid,
    },
    proceedsUsd: proceeds,
  };
}

export async function runSimulation(deps: RunDeps = {}): Promise<RunResult> {
  const rules = deps.rules ?? loadRules();
  const fetchFn = deps.fetchFn ?? fetch;
  const clock = deps.clock ?? { now: () => new Date() };
  const dir = deps.dataDir ?? dataDir();
  const log = deps.logger ?? defaultLogger;
  const discover = deps.discover ?? discoverCandidates;
  const now = clock.now();
  const nowMs = now.getTime();
  const windowId = runWindowId(now, rules.runWindowMinutes);

  ensureDataDirs(dir);
  const release = acquireLock(dir, nowMs);
  const opened: string[] = [];
  const closed: string[] = [];
  const skipped: string[] = [];
  const notes: string[] = [];

  try {
    const state = loadState(dir, rules.initialCapitalUsd, rules.strategies.control.defaultSeed, now);
    let trades = loadTrades(dir);
    refreshDay(state, now);

    for (const trade of trades.filter((t) => t.status === "open")) {
      const pair = await fetchPair(fetchFn, rules, trade.pairAddress).catch((err) => {
        notes.push(`sin dato de par ${trade.pairAddress}: ${(err as Error).message}`);
        return null;
      });
      if (pair?.priceUsd && pair.priceUsd > 0) trade.lastPriceUsd = pair.priceUsd;
      if (pair?.liquidityUsd !== null && pair?.liquidityUsd !== undefined) {
        trade.lastLiquidityUsd = pair.liquidityUsd;
      } else if (!pair) {
        notes.push(`liquidez no disponible para ${trade.pairAddress}`);
      }

      const afterTs = trade.lastProcessedCandleTs || Math.floor(trade.openedAtMs / 1000);
      const ohlcv = await fetchMinuteCandles({
        fetchFn,
        rules,
        pool: trade.pairAddress,
        afterTs,
        nowMs,
        log: (m) => notes.push(m),
      });

      const processed = processOpenPosition({
        trade,
        candles: ohlcv.candles,
        nowMs,
        liquidityUsd: pair ? pair.liquidityUsd : trade.lastLiquidityUsd,
        lastPriceUsd: trade.lastPriceUsd,
        fetchFailed: ohlcv.failed || !pair,
        rules,
      });
      trade.lastProcessedCandleTs = processed.lastProcessedCandleTs;
      if (processed.lastClose && processed.lastClose > 0) trade.lastPriceUsd = processed.lastClose;

      if (processed.decision) {
        const closeId = tradeCloseId(trade.id, processed.decision.reason, processed.decision.candleTs);
        if (state.processedCloseIds.includes(closeId) || trade.status === "closed") {
          skipped.push(`cierre duplicado evitado ${trade.id}`);
          continue;
        }
        const closedTrade = closeTrade(
          trade,
          processed.decision.exitMid,
          processed.decision.reason,
          now,
          rules,
          processed.decision.candleTs,
        );
        const idx = trades.findIndex((t) => t.id === trade.id);
        trades[idx] = closedTrade.trade;
        state.wallets[trade.wallet].cashUsd += closedTrade.proceedsUsd;
        state.processedCloseIds.push(closeId);
        closed.push(`${trade.id}:${processed.decision.reason}`);
        log.info(`Cierre ${trade.wallet} ${sanitizeSymbol(trade.symbol)} ${processed.decision.reason} @ ${processed.decision.exitMid}`);
      }
    }

    for (const id of WALLETS) {
      const open = walletTrades(trades, id).filter((t) => t.status === "open");
      state.wallets[id].equityUsd = markEquity(state.wallets[id].cashUsd, open);
    }

    let candidates: Candidate[] = [];
    try {
      const raw = await discover(fetchFn, rules, (m) => notes.push(m));
      candidates = filterUniverse(raw, rules, nowMs);
    } catch (err) {
      notes.push(`descubrimiento falló: ${(err as Error).message}`);
    }

    const previousLiquidity = { ...state.liquiditySnapshots };
    for (const c of candidates) {
      if (c.liquidityUsd !== null) {
        state.liquiditySnapshots[c.pairAddress] = { ts: nowMs, liquidityUsd: c.liquidityUsd };
      }
    }

    const tryOpen = async (wallet: WalletId, candidate: Candidate, signalReason: string) => {
      const w = state.wallets[wallet];
      if (w.lastEntryWindowId === windowId) {
        skipped.push(`${wallet}: ventana ${windowId} ya procesó entradas`);
        return;
      }
      const openId = tradeOpenId(wallet, candidate.pairAddress, windowId);
      if (state.processedOpenIds.includes(openId) || trades.some((t) => t.id === openId)) {
        skipped.push(`apertura duplicada evitada ${openId}`);
        return;
      }
      if (!(candidate.priceUsd && candidate.priceUsd > 0)) {
        skipped.push(`${wallet}: sin precio en vivo para ${candidate.pairAddress}`);
        return;
      }
      const sizeUsd = positionSizeUsd(w.equityUsd, rules);
      const impact = await quoteBuyImpactPct({
        fetchFn,
        rules,
        outputMint: candidate.baseMint,
        sizeUsd,
        log: (m) => notes.push(m),
      });
      const entryCosts = buildCosts({
        notionalUsd: sizeUsd,
        sizeUsd,
        liquidityUsd: candidate.liquidityUsd,
        rules,
        jupiterImpactPct: impact,
        historical: false,
      });
      const reasons = checkOpen(
        {
          wallet,
          equityUsd: w.equityUsd,
          cashUsd: w.cashUsd,
          dayStartEquityUsd: w.dayStartEquityUsd,
          openTrades: walletTrades(trades, wallet),
          candidate,
          sizeUsd,
          estimatedCostsUsd: entryCosts.totalUsd,
        },
        rules,
        nowMs,
      );
      if (reasons.length) {
        skipped.push(`${wallet} ${candidate.baseSymbol}: ${reasons.join("; ")}`);
        return;
      }
      const entryFill = applySlippage(candidate.priceUsd, "buy", entryCosts.slippageBps);
      const qty = sizeUsd / candidate.priceUsd;
      const tokenCostUsd = qty * entryFill;
      const trade: Trade = {
        id: openId,
        wallet,
        pairAddress: candidate.pairAddress,
        baseMint: candidate.baseMint,
        symbol: sanitizeSymbol(candidate.baseSymbol),
        qty,
        sizeUsd,
        entryMid: candidate.priceUsd,
        entryFill,
        openedAt: now.toISOString(),
        openedAtMs: nowMs,
        windowId,
        lastProcessedCandleTs: Math.floor(nowMs / 1000),
        lastPriceUsd: candidate.priceUsd,
        lastLiquidityUsd: candidate.liquidityUsd,
        entryCosts,
        status: "open",
      };
      trades.push(trade);
      w.cashUsd -= tokenCostUsd + entryCosts.dexFeeUsd + entryCosts.networkUsd;
      state.processedOpenIds.push(openId);
      opened.push(openId);
      log.info(`Apertura ${wallet} ${trade.symbol} ${signalReason} @ ${candidate.priceUsd}`);
    };

    const strategyFns: Record<Exclude<WalletId, "control">, (c: Candidate) => { ok: boolean; reason: string }> = {
      momentum: (c) => momentumSignal(c, rules),
      pullback: (c) => pullbackSignal(c, rules),
        buy_pressure: (c) =>
        buyPressureSignal(c, rules, previousLiquidity[c.pairAddress]?.liquidityUsd ?? null),
    };

    for (const wallet of ["momentum", "pullback", "buy_pressure"] as const) {
      const w = state.wallets[wallet];
      if (w.lastEntryWindowId === windowId) {
        skipped.push(`${wallet}: entradas ya hechas en ${windowId}`);
        continue;
      }
      const open = walletTrades(trades, wallet).filter((t) => t.status === "open");
      let slots = rules.maxOpenPositions - open.length;
      for (const c of candidates) {
        if (slots <= 0) break;
        const signal = strategyFns[wallet](c);
        if (!signal.ok) continue;
        const before = opened.length;
        await tryOpen(wallet, c, signal.reason);
        if (opened.length > before) slots -= 1;
      }
      w.lastEntryWindowId = windowId;
    }

    {
      const wallet: WalletId = "control";
      const w = state.wallets[wallet];
      if (w.lastEntryWindowId !== windowId) {
        const open = walletTrades(trades, wallet).filter((t) => t.status === "open");
        const held = new Set(open.map((t) => t.baseMint));
        const pool = candidates.filter((c) => !held.has(c.baseMint));
        const slots = Math.max(0, rules.maxOpenPositions - open.length);
        const { picks, nextState } = pickControlCandidates(pool, slots, state.controlRngState);
        state.controlRngState = nextState;
        for (const c of picks) await tryOpen(wallet, c, "control aleatorio");
        w.lastEntryWindowId = windowId;
      } else {
        skipped.push(`control: entradas ya hechas en ${windowId}`);
      }
    }

    for (const id of WALLETS) {
      const open = walletTrades(trades, id).filter((t) => t.status === "open");
      state.wallets[id].equityUsd = markEquity(state.wallets[id].cashUsd, open);
    }

    state.updatedAt = now.toISOString();
    state.lastRunWindowId = windowId;
    persistAll(dir, state, trades);
    appendEquity(dir, now.toISOString(), {
      momentum: state.wallets.momentum.equityUsd,
      pullback: state.wallets.pullback.equityUsd,
      buy_pressure: state.wallets.buy_pressure.equityUsd,
      control: state.wallets.control.equityUsd,
    });
    const summary = { windowId, at: now.toISOString(), opened, closed, skipped, notes, candidates: candidates.length };
    appendRun(dir, summary);
    writeSnapshot(dir, `${windowId}-${nowMs}`, { state, trades, summary });
    return { windowId, opened, closed, skipped, notes };
  } finally {
    release();
  }
}
