export const WALLETS = ["momentum", "pullback", "buy_pressure", "control"] as const;
export type WalletId = (typeof WALLETS)[number];

export type Rules = {
  initialCapitalUsd: number;
  maxPositionPct: number;
  maxOpenPositions: number;
  maxDailyLossPct: number;
  runWindowMinutes: number;
  universe: {
    chainId: string;
    minPoolAgeHours: number;
    minLiquidityUsd: number;
    minVolume24hUsd: number;
    allowedQuoteSymbols: string[];
    excludedSymbols: string[];
    excludedMints: string[];
    searchQueries: string[];
  };
  exits: {
    stopLossPct: number;
    takeProfitPct: number;
    maxHoldHours: number;
    minLiquidityUsd: number;
    missingCandleToleranceMinutes: number;
  };
  costs: {
    dexFeeBps: number;
    baseSlippageBps: number;
    slippageLiquidityMultiplier: number;
    maxSlippageBps: number;
    networkBaseFeeUsd: number;
    networkPriorityFeeUsd: number;
    jupiterQuoteUrl: string;
    usdcMint: string;
    usdcDecimals: number;
  };
  strategies: {
    momentum: {
      minPriceChangeH1Pct: number;
      minPriceChangeH6Pct: number;
      volumeAccelMin: number;
      minBuysH1: number;
    };
    pullback: {
      minPriceChangeH24Pct: number;
      minPriceChangeH6Pct: number;
      maxPullbackH1Pct: number;
      minPullbackH1Pct: number;
    };
    buy_pressure: {
      window: "m5" | "h1" | "h6" | "h24";
      minBuySellRatio: number;
      minBuys: number;
      maxLiquidityChangePct: number;
      minPriceChangeH1Pct: number;
    };
    control: { defaultSeed: number };
  };
  http: {
    geckoMinIntervalMs: number;
    dexMinIntervalMs: number;
    jupiterMinIntervalMs: number;
    maxRetries: number;
    timeoutMs: number;
  };
};

export type TxnWindow = { buys: number; sells: number };

export type Candidate = {
  chainId: string;
  pairAddress: string;
  dexId: string;
  baseMint: string;
  baseSymbol: string;
  baseName: string;
  quoteMint: string;
  quoteSymbol: string;
  priceUsd: number | null;
  liquidityUsd: number | null;
  volumeH24: number | null;
  volumeH1: number | null;
  volumeH6: number | null;
  volumeM5: number | null;
  pairCreatedAt: number | null;
  priceChangeM5: number | null;
  priceChangeH1: number | null;
  priceChangeH6: number | null;
  priceChangeH24: number | null;
  txns: {
    m5: TxnWindow | null;
    h1: TxnWindow | null;
    h6: TxnWindow | null;
    h24: TxnWindow | null;
  };
  url: string;
};

export type Candle = {
  ts: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

export type CostBreakdown = {
  dexFeeUsd: number;
  slippageUsd: number;
  slippageBps: number;
  networkUsd: number;
  totalUsd: number;
  source: "jupiter" | "liquidity_fallback" | "historical_liquidity";
};

export type Trade = {
  id: string;
  wallet: WalletId;
  pairAddress: string;
  baseMint: string;
  symbol: string;
  qty: number;
  sizeUsd: number;
  entryMid: number;
  entryFill: number;
  openedAt: string;
  openedAtMs: number;
  windowId: string;
  lastProcessedCandleTs: number;
  lastPriceUsd: number | null;
  lastLiquidityUsd: number | null;
  entryCosts: CostBreakdown;
  status: "open" | "closed";
  exitMid?: number;
  exitFill?: number;
  closedAt?: string;
  closeReason?: string;
  exitCosts?: CostBreakdown;
  grossPnlUsd?: number;
  costsUsd?: number;
  netPnlUsd?: number;
};

export type WalletState = {
  cashUsd: number;
  equityUsd: number;
  dayStartEquityUsd: number;
  dayKey: string;
  lastEntryWindowId: string | null;
};

export type SimState = {
  version: 1;
  createdAt: string;
  updatedAt: string;
  controlSeed: number;
  controlRngState: number;
  lastRunWindowId: string | null;
  wallets: Record<WalletId, WalletState>;
  liquiditySnapshots: Record<string, { ts: number; liquidityUsd: number }>;
  processedOpenIds: string[];
  processedCloseIds: string[];
};

export type FetchLike = typeof fetch;

export type Clock = { now: () => Date };

export type Logger = {
  info: (msg: string) => void;
  warn: (msg: string) => void;
  error: (msg: string) => void;
};
