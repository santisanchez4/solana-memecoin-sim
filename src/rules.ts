import { readFileSync } from "node:fs";
import { rulesPath } from "./paths.ts";
import { sanitizeSymbol } from "./sanitize.ts";
import type { Candidate, Rules, Trade, WalletId } from "./types.ts";

export function loadRules(path = rulesPath()): Rules {
  return JSON.parse(readFileSync(path, "utf8")) as Rules;
}

export function utcDayKey(now: Date): string {
  return now.toISOString().slice(0, 10);
}

export function runWindowId(now: Date, windowMinutes: number): string {
  const ms = windowMinutes * 60_000;
  const start = Math.floor(now.getTime() / ms) * ms;
  return new Date(start).toISOString();
}

export function poolAgeHours(pairCreatedAt: number | null, nowMs: number): number | null {
  if (pairCreatedAt === null || !Number.isFinite(pairCreatedAt) || pairCreatedAt <= 0) return null;
  return (nowMs - pairCreatedAt) / 3_600_000;
}

export function isExcludedToken(candidate: Candidate, rules: Rules): boolean {
  const symbol = sanitizeSymbol(candidate.baseSymbol);
  const mint = candidate.baseMint.trim();
  const excludedSymbols = new Set(rules.universe.excludedSymbols.map((s) => s.trim().toUpperCase()));
  const excludedMints = new Set(rules.universe.excludedMints.map((m) => m.trim()));
  if (!mint || excludedMints.has(mint)) return true;
  if (!symbol || excludedSymbols.has(symbol)) return true;
  return false;
}

export type UniverseReject = { ok: false; reasons: string[] };
export type UniverseAccept = { ok: true };
export type UniverseResult = UniverseAccept | UniverseReject;

export function evaluateUniverse(candidate: Candidate, rules: Rules, nowMs: number): UniverseResult {
  const reasons: string[] = [];
  if (candidate.chainId !== rules.universe.chainId) reasons.push("cadena distinta de Solana");
  if (!candidate.pairAddress) reasons.push("falta pairAddress");
  if (!candidate.baseMint) reasons.push("falta mint del token");

  const quote = sanitizeSymbol(candidate.quoteSymbol);
  const allowedQuotes = new Set(rules.universe.allowedQuoteSymbols.map((s) => s.toUpperCase()));
  if (!allowedQuotes.has(quote)) reasons.push(`quote no permitido: ${quote || "sin dato"}`);

  if (isExcludedToken(candidate, rules)) {
    reasons.push(`excluido como no-memecoin: ${sanitizeSymbol(candidate.baseSymbol) || candidate.baseMint}`);
  }

  const age = poolAgeHours(candidate.pairCreatedAt, nowMs);
  if (age === null) reasons.push("falta pairCreatedAt");
  else if (!(age > rules.universe.minPoolAgeHours)) {
    reasons.push(`edad del pool ${age.toFixed(2)}h no supera ${rules.universe.minPoolAgeHours}h`);
  }

  if (candidate.liquidityUsd === null) reasons.push("falta liquidez");
  else if (candidate.liquidityUsd < rules.universe.minLiquidityUsd) {
    reasons.push(`liquidez ${candidate.liquidityUsd} < ${rules.universe.minLiquidityUsd}`);
  }

  if (candidate.volumeH24 === null) reasons.push("falta volumen 24h");
  else if (candidate.volumeH24 < rules.universe.minVolume24hUsd) {
    reasons.push(`volumen 24h ${candidate.volumeH24} < ${rules.universe.minVolume24hUsd}`);
  }

  if (candidate.priceUsd === null || !(candidate.priceUsd > 0)) reasons.push("falta precio actual");

  return reasons.length ? { ok: false, reasons } : { ok: true };
}

export function filterUniverse(candidates: Candidate[], rules: Rules, nowMs: number): Candidate[] {
  const bestByMint = new Map<string, Candidate>();
  for (const c of candidates) {
    const verdict = evaluateUniverse(c, rules, nowMs);
    if (!verdict.ok) continue;
    const prev = bestByMint.get(c.baseMint);
    if (!prev || (c.liquidityUsd ?? 0) > (prev.liquidityUsd ?? 0)) bestByMint.set(c.baseMint, c);
  }
  return [...bestByMint.values()].sort((a, b) => a.pairAddress.localeCompare(b.pairAddress));
}

export function positionSizeUsd(equityUsd: number, rules: Rules): number {
  return (equityUsd * rules.maxPositionPct) / 100;
}

export type OpenCheckInput = {
  wallet: WalletId;
  equityUsd: number;
  cashUsd: number;
  dayStartEquityUsd: number;
  openTrades: Trade[];
  candidate: Candidate;
  sizeUsd: number;
  estimatedCostsUsd: number;
};

export function checkOpen(input: OpenCheckInput, rules: Rules, nowMs: number): string[] {
  const v: string[] = [];
  const universe = evaluateUniverse(input.candidate, rules, nowMs);
  if (!universe.ok) v.push(...universe.reasons);

  if (!Number.isFinite(input.equityUsd) || input.equityUsd <= 0) v.push("equity inválido");
  if (!Number.isFinite(input.dayStartEquityUsd) || input.dayStartEquityUsd <= 0) v.push("equity de inicio de día inválido");
  if (!Number.isFinite(input.sizeUsd) || input.sizeUsd <= 0) v.push("tamaño de posición inválido");

  const sizePct = (input.sizeUsd * 100) / input.equityUsd;
  if (sizePct > rules.maxPositionPct + 1e-9) {
    v.push(`posición ${sizePct.toFixed(2)}% > ${rules.maxPositionPct}%`);
  }

  const open = input.openTrades.filter((t) => t.status === "open" && t.wallet === input.wallet);
  if (open.length >= rules.maxOpenPositions) v.push(`máximo de ${rules.maxOpenPositions} posiciones abiertas`);
  if (open.some((t) => t.pairAddress === input.candidate.pairAddress || t.baseMint === input.candidate.baseMint)) {
    v.push("ya hay una posición abierta en ese token");
  }

  const dayPnlPct = ((input.equityUsd - input.dayStartEquityUsd) * 100) / input.dayStartEquityUsd;
  if (dayPnlPct <= -rules.maxDailyLossPct) {
    v.push(`corte diario: el día va ${dayPnlPct.toFixed(2)}% (<= -${rules.maxDailyLossPct}%)`);
  }

  const needed = input.sizeUsd + input.estimatedCostsUsd;
  if (input.cashUsd + 1e-9 < needed) v.push("efectivo insuficiente para tamaño y costos");
  return v;
}

export function markEquity(cashUsd: number, openTrades: Trade[]): number {
  let equity = cashUsd;
  for (const t of openTrades) {
    if (t.status !== "open") continue;
    const px = t.lastPriceUsd && t.lastPriceUsd > 0 ? t.lastPriceUsd : t.entryMid;
    equity += t.qty * px;
  }
  return equity;
}
