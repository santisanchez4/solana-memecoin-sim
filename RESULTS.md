# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 22 | 5 | -86.37 USD | 15.69 USD | -102.07 USD | 18.18% | 0.30 | 11.19 USD | -8.16 USD | 9.99% | -8.84% |
| pullback | 16 | 5 | 34.11 USD | 11.94 USD | 22.17 USD | 43.75% | 1.31 | 13.28 USD | -7.87 USD | 3.82% | 2.86% |
| buy_pressure | 21 | 5 | -139.66 USD | 13.03 USD | -152.69 USD | 38.10% | 0.23 | 5.84 USD | -15.34 USD | 17.15% | -13.26% |
| control | 23 | 5 | -78.14 USD | 28.30 USD | -106.44 USD | 30.43% | 0.24 | 4.74 USD | -8.73 USD | 10.46% | -8.55% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -102.07 vs -106.44 USD (delta 4.38 USD).
- `pullback` vs `control`: P&L neto 22.17 vs -106.44 USD (delta 128.61 USD).
- `buy_pressure` vs `control`: P&L neto -152.69 vs -106.44 USD (delta -46.24 USD).

> Muestra de 22 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 16 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 21 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 23 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
