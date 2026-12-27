import test from "node:test";
import assert from "node:assert/strict";
import { buildReport, formatProfitFactor, metricsFor } from "../src/report.ts";
import { openTrade } from "./helpers.ts";
import type { Trade } from "../src/types.ts";

function closed(over: Partial<Trade>): Trade {
  return openTrade({
    status: "closed",
    exitMid: 1.2,
    closedAt: "2026-12-27T12:00:00.000Z",
    closeReason: "take_profit",
    grossPnlUsd: 10,
    costsUsd: 1,
    netPnlUsd: 9,
    ...over,
  });
}

test("0 trades muestra sin datos", () => {
  const md = buildReport({
    trades: [],
    equityCsv: "timestamp,momentum,pullback,buy_pressure,control\n",
    initialCapitalUsd: 1000,
  });
  assert.match(md, /sin datos/);
  assert.match(md, /insuficiente/);
  const m = metricsFor([], [], 1000);
  assert.equal(m.winRate, null);
  assert.equal(m.profitFactor, null);
});

test("solo ganadores muestra sin pérdidas", () => {
  const trades = [closed({ id: "1", wallet: "momentum", netPnlUsd: 5, grossPnlUsd: 6, costsUsd: 1 })];
  const m = metricsFor(trades, [1000, 1005], 1000);
  assert.equal(m.profitFactor, Infinity);
  assert.equal(formatProfitFactor(m.profitFactor), "sin pérdidas");
  const md = buildReport({
    trades,
    equityCsv: "timestamp,momentum,pullback,buy_pressure,control\n2026-12-27T12:00:00.000Z,1005,1000,1000,1000\n",
    initialCapitalUsd: 1000,
  });
  assert.match(md, /sin pérdidas/);
});

test("menos de 100 trades advierte muestra insuficiente", () => {
  const md = buildReport({
    trades: [closed({ id: "1" })],
    equityCsv: "timestamp,momentum,pullback,buy_pressure,control\n",
    initialCapitalUsd: 1000,
  });
  assert.match(md, /insuficiente/);
  assert.match(md, /al menos 100/);
});

test("comparativa contra control", () => {
  const trades = [
    closed({ id: "m", wallet: "momentum", netPnlUsd: 10, grossPnlUsd: 12, costsUsd: 2 }),
    closed({ id: "c", wallet: "control", netPnlUsd: 1, grossPnlUsd: 2, costsUsd: 1 }),
  ];
  const md = buildReport({
    trades,
    equityCsv:
      "timestamp,momentum,pullback,buy_pressure,control\n2026-12-27T12:00:00.000Z,1010,1000,1000,1001\n",
    initialCapitalUsd: 1000,
  });
  assert.match(md, /Comparativa contra el grupo de control/);
  assert.match(md, /momentum/);
  assert.match(md, /control/);
});
