import { writeFileSync } from "node:fs";
import { dataDir, resultsPath } from "./paths.ts";
import { loadRules } from "./rules.ts";
import { loadEquityCsv, loadTrades, parseEquity } from "./state.ts";
import { WALLETS, type Trade, type WalletId } from "./types.ts";

export type WalletMetrics = {
  closed: number;
  open: number;
  grossPnl: number | null;
  costs: number | null;
  netPnl: number | null;
  winRate: number | null;
  profitFactor: number | null;
  avgWin: number | null;
  avgLoss: number | null;
  maxDrawdown: number | null;
  totalReturnPct: number | null;
};

function sum(a: number[]): number {
  return a.reduce((x, y) => x + y, 0);
}

export function metricsFor(trades: Trade[], equity: number[], initial: number): WalletMetrics {
  const closed = trades.filter((t) => t.status === "closed");
  const open = trades.filter((t) => t.status === "open");
  const nets = closed.map((t) => t.netPnlUsd ?? 0);
  const wins = nets.filter((p) => p > 0);
  const losses = nets.filter((p) => p < 0);
  let peak = equity[0] ?? initial;
  let dd = 0;
  for (const e of equity) {
    peak = Math.max(peak, e);
    if (peak > 0) dd = Math.max(dd, ((peak - e) * 100) / peak);
  }
  const last = equity.length ? equity[equity.length - 1] : initial;
  return {
    closed: closed.length,
    open: open.length,
    grossPnl: closed.length ? sum(closed.map((t) => t.grossPnlUsd ?? 0)) : null,
    costs: closed.length ? sum(closed.map((t) => t.costsUsd ?? 0)) : null,
    netPnl: closed.length ? sum(nets) : null,
    winRate: closed.length ? (wins.length * 100) / closed.length : null,
    profitFactor: !closed.length ? null : losses.length ? sum(wins) / -sum(losses) : wins.length ? Infinity : null,
    avgWin: wins.length ? sum(wins) / wins.length : closed.length ? null : null,
    avgLoss: losses.length ? sum(losses) / losses.length : null,
    maxDrawdown: equity.length ? dd : null,
    totalReturnPct: ((last / initial) - 1) * 100,
  };
}

export function formatMetric(n: number | null, unit = ""): string {
  if (n === null) return "sin datos";
  if (n === Infinity) return "sin pérdidas";
  return n.toFixed(2) + unit;
}

export function formatProfitFactor(n: number | null): string {
  if (n === null) return "sin datos";
  if (n === Infinity) return "sin pérdidas";
  return n.toFixed(2);
}

export function buildReport(opts: {
  trades: Trade[];
  equityCsv: string;
  initialCapitalUsd: number;
}): string {
  const rows = parseEquity(opts.equityCsv);
  const byWallet = {} as Record<WalletId, WalletMetrics>;
  for (const id of WALLETS) {
    const eq = rows.map((r) => r.values[id]);
    byWallet[id] = metricsFor(
      opts.trades.filter((t) => t.wallet === id),
      eq,
      opts.initialCapitalUsd,
    );
  }

  const header = [
    "| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |",
    "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
  ];
  const body = WALLETS.map((id) => {
    const m = byWallet[id];
    return `| ${id} | ${m.closed} | ${m.open} | ${formatMetric(m.grossPnl, " USD")} | ${formatMetric(m.costs, " USD")} | ${formatMetric(m.netPnl, " USD")} | ${formatMetric(m.winRate, "%")} | ${formatProfitFactor(m.profitFactor)} | ${formatMetric(m.avgWin, " USD")} | ${formatMetric(m.avgLoss, " USD")} | ${formatMetric(m.maxDrawdown, "%")} | ${m.totalReturnPct === null ? "sin datos" : m.totalReturnPct.toFixed(2) + "%"} |`;
  });

  const warnings: string[] = [];
  for (const id of WALLETS) {
    if (byWallet[id].closed < 100) {
      warnings.push(
        `> Muestra de ${byWallet[id].closed} trades cerrados en \`${id}\`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).`,
      );
    }
  }

  const control = byWallet.control;
  const compare = WALLETS.filter((id) => id !== "control").map((id) => {
    const m = byWallet[id];
    if (m.netPnl === null || control.netPnl === null) {
      return `- \`${id}\` vs \`control\`: sin datos suficientes para comparar P&L neto.`;
    }
    const delta = m.netPnl - control.netPnl;
    return `- \`${id}\` vs \`control\`: P&L neto ${m.netPnl.toFixed(2)} vs ${control.netPnl.toFixed(2)} USD (delta ${delta.toFixed(2)} USD).`;
  });

  return `# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con ${opts.initialCapitalUsd} USD. No es asesoramiento financiero.

${header.join("\n")}
${body.join("\n")}

## Comparativa contra el grupo de control

${compare.join("\n")}

${warnings.join("\n")}

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo \`control\` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
`;
}

export function writeReport(): string {
  const rules = loadRules();
  const dir = dataDir();
  const md = buildReport({
    trades: loadTrades(dir),
    equityCsv: loadEquityCsv(dir),
    initialCapitalUsd: rules.initialCapitalUsd,
  });
  writeFileSync(resultsPath(), md);
  return md;
}

if (process.argv[1]?.endsWith("report.ts")) {
  const md = writeReport();
  console.log(md);
}
