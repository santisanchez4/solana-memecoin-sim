# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 31 | 5 | -76.52 USD | 21.27 USD | -97.79 USD | 29.03% | 0.46 | 9.40 USD | -8.29 USD | 11.07% | -9.45% |
| pullback | 27 | 3 | -16.17 USD | 21.48 USD | -37.64 USD | 33.33% | 0.75 | 12.46 USD | -8.32 USD | 7.56% | -4.47% |
| buy_pressure | 29 | 5 | -168.06 USD | 17.39 USD | -185.46 USD | 34.48% | 0.25 | 6.15 USD | -13.00 USD | 19.89% | -19.40% |
| control | 33 | 5 | -71.15 USD | 34.16 USD | -105.31 USD | 30.30% | 0.45 | 8.47 USD | -8.26 USD | 10.86% | -11.55% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -97.79 vs -105.31 USD (delta 7.52 USD).
- `pullback` vs `control`: P&L neto -37.64 vs -105.31 USD (delta 67.67 USD).
- `buy_pressure` vs `control`: P&L neto -185.46 vs -105.31 USD (delta -80.15 USD).

> Muestra de 31 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 27 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 29 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 33 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
