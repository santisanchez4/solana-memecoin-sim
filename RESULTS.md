# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 31 | 5 | -76.52 USD | 21.27 USD | -97.79 USD | 29.03% | 0.46 | 9.40 USD | -8.29 USD | 11.07% | -9.61% |
| pullback | 27 | 4 | -16.17 USD | 21.48 USD | -37.64 USD | 33.33% | 0.75 | 12.46 USD | -8.32 USD | 8.07% | -4.81% |
| buy_pressure | 30 | 5 | -173.69 USD | 17.86 USD | -191.54 USD | 33.33% | 0.24 | 6.15 USD | -12.65 USD | 19.89% | -18.64% |
| control | 35 | 5 | -76.31 USD | 35.25 USD | -111.56 USD | 28.57% | 0.43 | 8.47 USD | -7.85 USD | 11.68% | -12.36% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -97.79 vs -111.56 USD (delta 13.77 USD).
- `pullback` vs `control`: P&L neto -37.64 vs -111.56 USD (delta 73.92 USD).
- `buy_pressure` vs `control`: P&L neto -191.54 vs -111.56 USD (delta -79.98 USD).

> Muestra de 31 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 27 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 30 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 35 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
