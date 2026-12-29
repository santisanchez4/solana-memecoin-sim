# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 12 | 5 | -54.49 USD | 8.72 USD | -63.21 USD | 16.67% | 0.28 | 12.45 USD | -8.81 USD | 6.40% | -6.30% |
| pullback | 6 | 4 | -3.97 USD | 3.67 USD | -7.64 USD | 33.33% | 0.74 | 10.66 USD | -7.24 USD | 2.58% | -0.58% |
| buy_pressure | 15 | 4 | -117.03 USD | 9.93 USD | -126.96 USD | 33.33% | 0.17 | 5.25 USD | -15.32 USD | 13.04% | -12.50% |
| control | 15 | 5 | -57.27 USD | 23.23 USD | -80.50 USD | 33.33% | 0.23 | 4.94 USD | -10.52 USD | 8.67% | -8.26% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -63.21 vs -80.50 USD (delta 17.28 USD).
- `pullback` vs `control`: P&L neto -7.64 vs -80.50 USD (delta 72.85 USD).
- `buy_pressure` vs `control`: P&L neto -126.96 vs -80.50 USD (delta -46.46 USD).

> Muestra de 12 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 6 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 15 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 15 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
