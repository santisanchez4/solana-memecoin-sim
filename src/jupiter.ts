import { fetchJson } from "./http.ts";
import { normalizePriceImpactPct } from "./costs.ts";
import type { FetchLike, Rules } from "./types.ts";

export async function quoteBuyImpactPct(opts: {
  fetchFn: FetchLike;
  rules: Rules;
  outputMint: string;
  sizeUsd: number;
  log: (msg: string) => void;
}): Promise<number | null> {
  const { fetchFn, rules, outputMint, sizeUsd, log } = opts;
  const amount = Math.max(1, Math.round(sizeUsd * 10 ** rules.costs.usdcDecimals));
  const url =
    `${rules.costs.jupiterQuoteUrl}?inputMint=${encodeURIComponent(rules.costs.usdcMint)}` +
    `&outputMint=${encodeURIComponent(outputMint)}&amount=${amount}&slippageBps=50`;
  try {
    const data = await fetchJson<{ priceImpactPct?: unknown }>(fetchFn, url, rules, "jupiter");
    const pct = normalizePriceImpactPct(data.priceImpactPct);
    if (pct === null) {
      log(`Jupiter priceImpactPct inválido: ${String(data.priceImpactPct)}`);
      return null;
    }
    return pct;
  } catch (err) {
    log(`Jupiter quote falló: ${(err as Error).message}`);
    return null;
  }
}
