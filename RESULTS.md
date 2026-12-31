# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 26 | 2 | -61.72 USD | 17.95 USD | -79.67 USD | 30.77% | 0.46 | 8.39 USD | -8.16 USD | 9.99% | -9.24% |
| pullback | 17 | 5 | 35.38 USD | 12.55 USD | 22.84 USD | 47.06% | 1.32 | 11.71 USD | -7.87 USD | 3.82% | 1.67% |
| buy_pressure | 23 | 5 | -155.07 USD | 13.94 USD | -169.01 USD | 34.78% | 0.22 | 5.84 USD | -14.38 USD | 17.15% | -16.30% |
| control | 26 | 5 | -76.55 USD | 29.96 USD | -106.51 USD | 30.77% | 0.32 | 6.29 USD | -8.71 USD | 10.46% | -10.57% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -79.67 vs -106.51 USD (delta 26.84 USD).
- `pullback` vs `control`: P&L neto 22.84 vs -106.51 USD (delta 129.35 USD).
- `buy_pressure` vs `control`: P&L neto -169.01 vs -106.51 USD (delta -62.50 USD).

> Muestra de 26 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 17 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 23 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 26 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
