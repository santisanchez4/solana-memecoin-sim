import type { FetchLike, Rules } from "./types.ts";

const lastCall = new Map<string, number>();

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function pacedFetch(
  fetchFn: FetchLike,
  url: string,
  opts: {
    bucket: string;
    minIntervalMs: number;
    timeoutMs: number;
    maxRetries: number;
    headers?: Record<string, string>;
  },
): Promise<Response> {
  let attempt = 0;
  let lastError: unknown;
  while (attempt <= opts.maxRetries) {
    const prev = lastCall.get(opts.bucket) ?? 0;
    const wait = opts.minIntervalMs - (Date.now() - prev);
    if (wait > 0) await sleep(wait);
    lastCall.set(opts.bucket, Date.now());
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), opts.timeoutMs);
    try {
      const res = await fetchFn(url, { headers: opts.headers, signal: ctrl.signal });
      clearTimeout(timer);
      if (res.status === 429 || res.status >= 500) {
        const retryAfter = Number(res.headers.get("retry-after"));
        const backoff = Number.isFinite(retryAfter) && retryAfter > 0
          ? retryAfter * 1000
          : Math.min(30_000, 1000 * 2 ** attempt);
        lastError = new Error(`HTTP ${res.status} en ${url}`);
        attempt += 1;
        if (attempt > opts.maxRetries) break;
        await sleep(backoff);
        continue;
      }
      return res;
    } catch (err) {
      clearTimeout(timer);
      lastError = err;
      attempt += 1;
      if (attempt > opts.maxRetries) break;
      await sleep(Math.min(30_000, 1000 * 2 ** (attempt - 1)));
    }
  }
  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

export async function fetchJson<T>(
  fetchFn: FetchLike,
  url: string,
  rules: Rules,
  bucket: "dex" | "gecko" | "jupiter",
): Promise<T> {
  const minIntervalMs =
    bucket === "gecko"
      ? rules.http.geckoMinIntervalMs
      : bucket === "jupiter"
        ? rules.http.jupiterMinIntervalMs
        : rules.http.dexMinIntervalMs;
  const res = await pacedFetch(fetchFn, url, {
    bucket,
    minIntervalMs,
    timeoutMs: rules.http.timeoutMs,
    maxRetries: rules.http.maxRetries,
    headers: bucket === "gecko" ? { Accept: "application/json;version=20230203" } : { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} en ${url}`);
  return (await res.json()) as T;
}

export function resetHttpPacing(): void {
  lastCall.clear();
}
