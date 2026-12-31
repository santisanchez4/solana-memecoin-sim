# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 30 | 5 | -68.35 USD | 20.77 USD | -89.12 USD | 30.00% | 0.49 | 9.40 USD | -8.27 USD | 11.07% | -9.38% |
| pullback | 25 | 4 | -3.84 USD | 18.92 USD | -22.76 USD | 36.00% | 0.83 | 12.46 USD | -8.43 USD | 7.19% | -2.81% |
| buy_pressure | 26 | 5 | -146.75 USD | 15.46 USD | -162.22 USD | 38.46% | 0.27 | 6.15 USD | -13.98 USD | 17.88% | -16.74% |
| control | 31 | 5 | -56.99 USD | 33.08 USD | -90.07 USD | 32.26% | 0.48 | 8.47 USD | -8.32 USD | 10.46% | -10.04% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -89.12 vs -90.07 USD (delta 0.94 USD).
- `pullback` vs `control`: P&L neto -22.76 vs -90.07 USD (delta 67.31 USD).
- `buy_pressure` vs `control`: P&L neto -162.22 vs -90.07 USD (delta -72.15 USD).

> Muestra de 30 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 25 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 26 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 31 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
