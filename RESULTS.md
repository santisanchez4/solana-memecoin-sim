# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 23 | 5 | -78.61 USD | 16.26 USD | -94.86 USD | 21.74% | 0.35 | 10.39 USD | -8.16 USD | 9.99% | -9.03% |
| pullback | 16 | 5 | 34.11 USD | 11.94 USD | 22.17 USD | 43.75% | 1.31 | 13.28 USD | -7.87 USD | 3.82% | 3.01% |
| buy_pressure | 22 | 5 | -147.26 USD | 13.48 USD | -160.74 USD | 36.36% | 0.23 | 5.84 USD | -14.82 USD | 17.15% | -15.51% |
| control | 25 | 5 | -68.32 USD | 29.48 USD | -97.80 USD | 32.00% | 0.34 | 6.29 USD | -8.71 USD | 10.46% | -8.90% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -94.86 vs -97.80 USD (delta 2.93 USD).
- `pullback` vs `control`: P&L neto 22.17 vs -97.80 USD (delta 119.97 USD).
- `buy_pressure` vs `control`: P&L neto -160.74 vs -97.80 USD (delta -62.94 USD).

> Muestra de 23 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 16 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 22 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 25 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
