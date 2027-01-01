# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 31 | 5 | -76.52 USD | 21.27 USD | -97.79 USD | 29.03% | 0.46 | 9.40 USD | -8.29 USD | 11.07% | -9.27% |
| pullback | 27 | 3 | -16.17 USD | 21.48 USD | -37.64 USD | 33.33% | 0.75 | 12.46 USD | -8.32 USD | 7.56% | -4.40% |
| buy_pressure | 28 | 5 | -160.61 USD | 16.94 USD | -177.55 USD | 35.71% | 0.26 | 6.15 USD | -13.28 USD | 18.04% | -17.17% |
| control | 32 | 5 | -63.11 USD | 33.65 USD | -96.77 USD | 31.25% | 0.47 | 8.47 USD | -8.25 USD | 10.46% | -10.36% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -97.79 vs -96.77 USD (delta -1.03 USD).
- `pullback` vs `control`: P&L neto -37.64 vs -96.77 USD (delta 59.12 USD).
- `buy_pressure` vs `control`: P&L neto -177.55 vs -96.77 USD (delta -80.78 USD).

> Muestra de 31 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 27 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 28 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 32 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
