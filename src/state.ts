import { closeSync, existsSync, openSync, readFileSync, renameSync, unlinkSync, writeFileSync, writeSync } from "node:fs";
import { join } from "node:path";
import { dataDir, ensureDataDirs } from "./paths.ts";
import { utcDayKey } from "./rules.ts";
import { WALLETS, type SimState, type Trade, type WalletId } from "./types.ts";

const LOCK_STALE_MS = 20 * 60_000;

export function paths(dir = dataDir()) {
  return {
    dir,
    state: join(dir, "state.json"),
    trades: join(dir, "trades.json"),
    controlTrades: join(dir, "control-trades.json"),
    equity: join(dir, "equity.csv"),
    runs: join(dir, "runs.jsonl"),
    snapshots: join(dir, "snapshots"),
    lock: join(dir, "sim.lock"),
  };
}

export function atomicWrite(file: string, contents: string): void {
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  writeFileSync(tmp, contents);
  renameSync(tmp, file);
}

export function acquireLock(dir = dataDir(), nowMs = Date.now()): () => void {
  ensureDataDirs(dir);
  const lock = paths(dir).lock;
  try {
    const fd = openSync(lock, "wx");
    writeSync(fd, JSON.stringify({ pid: process.pid, ts: nowMs }));
    closeSync(fd);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code !== "EEXIST") throw err;
    if (existsSync(lock)) {
      try {
        const raw = JSON.parse(readFileSync(lock, "utf8")) as { ts?: number };
        if (raw.ts && nowMs - raw.ts > LOCK_STALE_MS) {
          unlinkSync(lock);
          return acquireLock(dir, nowMs);
        }
      } catch {
        unlinkSync(lock);
        return acquireLock(dir, nowMs);
      }
    }
    throw new Error("No se pudo adquirir el lock: otra ejecución está en curso");
  }
  return () => {
    try {
      unlinkSync(lock);
    } catch {
      /* already released */
    }
  };
}

export function emptyWallet(capital: number, now: Date) {
  return {
    cashUsd: capital,
    equityUsd: capital,
    dayStartEquityUsd: capital,
    dayKey: utcDayKey(now),
    lastEntryWindowId: null as string | null,
  };
}

export function defaultState(capital: number, seed: number, now: Date): SimState {
  const wallets = {} as SimState["wallets"];
  for (const id of WALLETS) wallets[id] = emptyWallet(capital, now);
  return {
    version: 1,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    controlSeed: seed,
    controlRngState: seed,
    lastRunWindowId: null,
    wallets,
    liquiditySnapshots: {},
    processedOpenIds: [],
    processedCloseIds: [],
  };
}

export function loadJson<T>(file: string, fallback: T): T {
  if (!existsSync(file)) return fallback;
  return JSON.parse(readFileSync(file, "utf8")) as T;
}

export function loadState(dir: string, capital: number, seed: number, now: Date): SimState {
  const p = paths(dir);
  return loadJson(p.state, defaultState(capital, seed, now));
}

export function loadTrades(dir: string): Trade[] {
  const p = paths(dir);
  const main = loadJson<Trade[]>(p.trades, []);
  const control = loadJson<Trade[]>(p.controlTrades, []);
  const byId = new Map<string, Trade>();
  for (const t of [...main, ...control]) byId.set(t.id, t);
  return [...byId.values()];
}

export function saveTrades(dir: string, trades: Trade[]): void {
  const p = paths(dir);
  const main = trades.filter((t) => t.wallet !== "control");
  const control = trades.filter((t) => t.wallet === "control");
  atomicWrite(p.trades, JSON.stringify(main, null, 2) + "\n");
  atomicWrite(p.controlTrades, JSON.stringify(control, null, 2) + "\n");
}

export function loadEquityCsv(dir: string): string {
  const p = paths(dir);
  if (!existsSync(p.equity)) return "timestamp,momentum,pullback,buy_pressure,control\n";
  return readFileSync(p.equity, "utf8");
}

export function parseEquity(csv: string): { timestamp: string; values: Record<WalletId, number> }[] {
  const lines = csv.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length <= 1) return [];
  return lines.slice(1).map((line) => {
    const [timestamp, momentum, pullback, buy_pressure, control] = line.split(",");
    return {
      timestamp,
      values: {
        momentum: Number(momentum),
        pullback: Number(pullback),
        buy_pressure: Number(buy_pressure),
        control: Number(control),
      },
    };
  });
}

export function appendEquity(
  dir: string,
  timestamp: string,
  equity: Record<WalletId, number>,
): void {
  const p = paths(dir);
  const csv = loadEquityCsv(dir);
  const rows = parseEquity(csv);
  if (rows.length && rows[rows.length - 1].timestamp === timestamp) {
    rows[rows.length - 1] = { timestamp, values: equity };
  } else {
    if (rows.length && timestamp < rows[rows.length - 1].timestamp) {
      throw new Error(`equity.csv fuera de orden: ${timestamp} < ${rows[rows.length - 1].timestamp}`);
    }
    rows.push({ timestamp, values: equity });
  }
  const out = [
    "timestamp,momentum,pullback,buy_pressure,control",
    ...rows.map(
      (r) =>
        `${r.timestamp},${r.values.momentum},${r.values.pullback},${r.values.buy_pressure},${r.values.control}`,
    ),
  ].join("\n") + "\n";
  atomicWrite(p.equity, out);
}

export function appendRun(dir: string, record: unknown): void {
  const p = paths(dir);
  const prev = existsSync(p.runs) ? readFileSync(p.runs, "utf8") : "";
  atomicWrite(p.runs, prev + JSON.stringify(record) + "\n");
}

export function writeSnapshot(dir: string, windowId: string, payload: unknown): void {
  const p = paths(dir);
  const safe = windowId.replace(/[:.]/g, "-");
  atomicWrite(join(p.snapshots, `${safe}.json`), JSON.stringify(payload, null, 2) + "\n");
}

export function persistAll(dir: string, state: SimState, trades: Trade[]): void {
  const p = paths(dir);
  atomicWrite(p.state, JSON.stringify(state, null, 2) + "\n");
  saveTrades(dir, trades);
}

export function tradeOpenId(wallet: WalletId, pairAddress: string, windowId: string): string {
  return `${wallet}:${pairAddress}:${windowId}`;
}

export function tradeCloseId(tradeId: string, reason: string, candleTs: number | null): string {
  return `${tradeId}:close:${reason}:${candleTs ?? "na"}`;
}
