# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 31 | 5 | -76.52 USD | 21.27 USD | -97.79 USD | 29.03% | 0.46 | 9.40 USD | -8.29 USD | 11.07% | -9.73% |
| pullback | 27 | 4 | -16.17 USD | 21.48 USD | -37.64 USD | 33.33% | 0.75 | 12.46 USD | -8.32 USD | 8.07% | -5.00% |
| buy_pressure | 29 | 5 | -168.06 USD | 17.39 USD | -185.46 USD | 34.48% | 0.25 | 6.15 USD | -13.00 USD | 19.89% | -19.03% |
| control | 34 | 5 | -76.32 USD | 34.67 USD | -110.99 USD | 29.41% | 0.43 | 8.47 USD | -8.15 USD | 11.04% | -11.73% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -97.79 vs -110.99 USD (delta 13.20 USD).
- `pullback` vs `control`: P&L neto -37.64 vs -110.99 USD (delta 73.35 USD).
- `buy_pressure` vs `control`: P&L neto -185.46 vs -110.99 USD (delta -74.47 USD).

> Muestra de 31 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 27 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 29 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 34 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
