import { fetchJson } from "./http.ts";
import { fetchGeckoDiscoveryMints } from "./geckoterminal.ts";
import { parseFinite, sanitizeSymbol, sanitizeText } from "./sanitize.ts";
import type { Candidate, FetchLike, Rules, TxnWindow } from "./types.ts";

type DexPair = {
  chainId?: unknown;
  dexId?: unknown;
  url?: unknown;
  pairAddress?: unknown;
  baseToken?: { address?: unknown; name?: unknown; symbol?: unknown };
  quoteToken?: { address?: unknown; name?: unknown; symbol?: unknown };
  priceUsd?: unknown;
  liquidity?: { usd?: unknown };
  volume?: { h24?: unknown; h6?: unknown; h1?: unknown; m5?: unknown };
  priceChange?: { m5?: unknown; h1?: unknown; h6?: unknown; h24?: unknown };
  pairCreatedAt?: unknown;
  txns?: Record<string, { buys?: unknown; sells?: unknown }>;
};

function txnWindow(raw: { buys?: unknown; sells?: unknown } | undefined): TxnWindow | null {
  if (!raw) return null;
  const buys = parseFinite(raw.buys);
  const sells = parseFinite(raw.sells);
  if (buys === null || sells === null) return null;
  return { buys, sells };
}

export function parseDexPair(raw: DexPair): Candidate | null {
  const pairAddress = sanitizeText(raw.pairAddress, 80);
  const baseMint = sanitizeText(raw.baseToken?.address, 80);
  if (!pairAddress || !baseMint) return null;
  return {
    chainId: sanitizeText(raw.chainId, 24),
    pairAddress,
    dexId: sanitizeText(raw.dexId, 32),
    baseMint,
    baseSymbol: sanitizeSymbol(raw.baseToken?.symbol),
    baseName: sanitizeText(raw.baseToken?.name, 64),
    quoteMint: sanitizeText(raw.quoteToken?.address, 80),
    quoteSymbol: sanitizeSymbol(raw.quoteToken?.symbol),
    priceUsd: parseFinite(raw.priceUsd),
    liquidityUsd: parseFinite(raw.liquidity?.usd),
    volumeH24: parseFinite(raw.volume?.h24),
    volumeH1: parseFinite(raw.volume?.h1),
    volumeH6: parseFinite(raw.volume?.h6),
    volumeM5: parseFinite(raw.volume?.m5),
    pairCreatedAt: parseFinite(raw.pairCreatedAt),
    priceChangeM5: parseFinite(raw.priceChange?.m5),
    priceChangeH1: parseFinite(raw.priceChange?.h1),
    priceChangeH6: parseFinite(raw.priceChange?.h6),
    priceChangeH24: parseFinite(raw.priceChange?.h24),
    txns: {
      m5: txnWindow(raw.txns?.m5),
      h1: txnWindow(raw.txns?.h1),
      h6: txnWindow(raw.txns?.h6),
      h24: txnWindow(raw.txns?.h24),
    },
    url: sanitizeText(raw.url, 200),
  };
}

async function getJson(fetchFn: FetchLike, url: string, rules: Rules): Promise<unknown> {
  return fetchJson(fetchFn, url, rules, "dex");
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

export async function discoverCandidates(
  fetchFn: FetchLike,
  rules: Rules,
  log: (msg: string) => void,
): Promise<Candidate[]> {
  const mints = new Set<string>();
  const pairHints = new Set<string>();

  const profileUrls = [
    "https://api.dexscreener.com/token-boosts/latest/v1",
    "https://api.dexscreener.com/token-boosts/top/v1",
    "https://api.dexscreener.com/token-profiles/latest/v1",
    "https://api.dexscreener.com/token-profiles/recent-updates/v1",
    "https://api.dexscreener.com/community-takeovers/latest/v1",
  ];

  for (const url of profileUrls) {
    try {
      const data = await getJson(fetchFn, url, rules);
      for (const row of asArray(data)) {
        const item = row as { chainId?: unknown; tokenAddress?: unknown };
        if (sanitizeText(item.chainId, 24) !== rules.universe.chainId) continue;
        const mint = sanitizeText(item.tokenAddress, 80);
        if (mint) mints.add(mint);
      }
    } catch (err) {
      log(`DexScreener perfiles falló (${url}): ${(err as Error).message}`);
    }
  }

  try {
    for (const mint of await fetchGeckoDiscoveryMints(fetchFn, rules, log)) mints.add(mint);
  } catch (err) {
    log(`GeckoTerminal discovery falló: ${(err as Error).message}`);
  }

  for (const q of rules.universe.searchQueries) {
    try {
      const data = (await getJson(
        fetchFn,
        `https://api.dexscreener.com/latest/dex/search?q=${encodeURIComponent(q)}`,
        rules,
      )) as { pairs?: unknown };
      for (const row of asArray(data.pairs)) {
        const parsed = parseDexPair(row as DexPair);
        if (parsed && parsed.chainId === rules.universe.chainId) {
          mints.add(parsed.baseMint);
          pairHints.add(parsed.pairAddress);
        }
      }
    } catch (err) {
      log(`DexScreener search falló (${q}): ${(err as Error).message}`);
    }
  }

  const candidates: Candidate[] = [];
  const mintList = [...mints];
  for (let i = 0; i < mintList.length; i += 30) {
    const batch = mintList.slice(i, i + 30);
    try {
      const data = await getJson(
        fetchFn,
        `https://api.dexscreener.com/tokens/v1/${rules.universe.chainId}/${batch.join(",")}`,
        rules,
      );
      for (const row of asArray(data)) {
        const parsed = parseDexPair(row as DexPair);
        if (parsed) candidates.push(parsed);
      }
    } catch (err) {
      log(`DexScreener tokens batch falló: ${(err as Error).message}`);
    }
  }

  return candidates;
}

export async function fetchPair(
  fetchFn: FetchLike,
  rules: Rules,
  pairAddress: string,
): Promise<Candidate | null> {
  const data = (await fetchJson(
    fetchFn,
    `https://api.dexscreener.com/latest/dex/pairs/${rules.universe.chainId}/${encodeURIComponent(pairAddress)}`,
    rules,
    "dex",
  )) as { pairs?: unknown; pair?: unknown };
  const rows = asArray(data.pairs);
  if (data.pair) rows.push(data.pair);
  for (const row of rows) {
    const parsed = parseDexPair(row as DexPair);
    if (parsed) return parsed;
  }
  return null;
}
