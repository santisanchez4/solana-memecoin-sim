import { fetchJson } from "./http.ts";
import { parseFinite } from "./sanitize.ts";
import type { Candle, FetchLike, Rules } from "./types.ts";

type OhlcvResponse = {
  data?: { attributes?: { ohlcv_list?: unknown } };
};

export function parseOhlcvList(raw: unknown): Candle[] {
  if (!Array.isArray(raw)) return [];
  const out: Candle[] = [];
  for (const row of raw) {
    if (!Array.isArray(row) || row.length < 5) continue;
    const ts = parseFinite(row[0]);
    const open = parseFinite(row[1]);
    const high = parseFinite(row[2]);
    const low = parseFinite(row[3]);
    const close = parseFinite(row[4]);
    const volume = parseFinite(row[5]) ?? 0;
    if (ts === null || open === null || high === null || low === null || close === null) continue;
    if (!(open > 0 && high > 0 && low > 0 && close > 0)) continue;
    out.push({ ts, open, high, low, close, volume });
  }
  return out;
}

export async function fetchGeckoDiscoveryMints(
  fetchFn: FetchLike,
  rules: Rules,
  log: (msg: string) => void,
): Promise<string[]> {
  const urls = [
    "https://api.geckoterminal.com/api/v2/networks/solana/trending_pools?duration=1h&include=base_token",
    "https://api.geckoterminal.com/api/v2/networks/solana/trending_pools?duration=24h&include=base_token",
    "https://api.geckoterminal.com/api/v2/networks/solana/pools?sort=h24_volume_usd_desc&page=1&include=base_token",
  ];
  const mints = new Set<string>();
  for (const url of urls) {
    try {
      const data = await fetchJson<{
        data?: Array<{ relationships?: { base_token?: { data?: { id?: string } } } }>;
      }>(fetchFn, url, rules, "gecko");
      for (const row of data.data ?? []) {
        const id = row.relationships?.base_token?.data?.id ?? "";
        const mint = id.startsWith("solana_") ? id.slice("solana_".length) : id;
        if (mint) mints.add(mint);
      }
    } catch (err) {
      log(`GeckoTerminal discovery falló (${url}): ${(err as Error).message}`);
    }
  }
  return [...mints];
}

export async function fetchMinuteCandles(opts: {
  fetchFn: FetchLike;
  rules: Rules;
  pool: string;
  afterTs: number;
  nowMs: number;
  log: (msg: string) => void;
}): Promise<{ candles: Candle[]; failed: boolean }> {
  const { fetchFn, rules, pool, afterTs, nowMs, log } = opts;
  const collected: Candle[] = [];
  let before: number | undefined;
  let pages = 0;
  const maxPages = 8;
  try {
    while (pages < maxPages) {
      pages += 1;
      const params = new URLSearchParams({
        aggregate: "1",
        limit: "1000",
        currency: "usd",
      });
      if (before !== undefined) params.set("before_timestamp", String(before));
      const url =
        `https://api.geckoterminal.com/api/v2/networks/solana/pools/${encodeURIComponent(pool)}` +
        `/ohlcv/minute?${params.toString()}`;
      const data = await fetchJson<OhlcvResponse>(fetchFn, url, rules, "gecko");
      const page = parseOhlcvList(data.data?.attributes?.ohlcv_list);
      if (!page.length) break;
      collected.push(...page);
      const oldest = Math.min(...page.map((c) => c.ts));
      if (oldest <= afterTs) break;
      if (page.length < 1000) break;
      before = oldest;
      const gapMinutes = Math.ceil((nowMs / 1000 - afterTs) / 60);
      if (gapMinutes <= 1000 && pages >= 1 && oldest <= afterTs + 60) break;
    }
  } catch (err) {
    log(`GeckoTerminal OHLCV falló para ${pool}: ${(err as Error).message}`);
    return { candles: collected, failed: true };
  }
  const uniq = new Map<number, Candle>();
  for (const c of collected) uniq.set(c.ts, c);
  return { candles: [...uniq.values()].sort((a, b) => a.ts - b.ts), failed: false };
}
