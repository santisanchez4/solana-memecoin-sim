# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 31 | 4 | -76.52 USD | 21.27 USD | -97.79 USD | 29.03% | 0.46 | 9.40 USD | -8.29 USD | 11.07% | -9.41% |
| pullback | 26 | 4 | -7.42 USD | 20.26 USD | -27.68 USD | 34.62% | 0.80 | 12.46 USD | -8.22 USD | 7.19% | -3.57% |
| buy_pressure | 27 | 5 | -154.25 USD | 15.92 USD | -170.16 USD | 37.04% | 0.27 | 6.15 USD | -13.63 USD | 18.04% | -17.23% |
| control | 32 | 5 | -63.11 USD | 33.65 USD | -96.77 USD | 31.25% | 0.47 | 8.47 USD | -8.25 USD | 10.46% | -10.46% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -97.79 vs -96.77 USD (delta -1.03 USD).
- `pullback` vs `control`: P&L neto -27.68 vs -96.77 USD (delta 69.09 USD).
- `buy_pressure` vs `control`: P&L neto -170.16 vs -96.77 USD (delta -73.40 USD).

> Muestra de 31 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 26 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 27 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 32 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
