# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 18 | 5 | -60.45 USD | 13.24 USD | -73.69 USD | 22.22% | 0.38 | 11.19 USD | -8.46 USD | 9.99% | -8.32% |
| pullback | 7 | 5 | 15.94 USD | 4.45 USD | 11.49 USD | 42.86% | 1.40 | 13.48 USD | -7.24 USD | 3.48% | 0.60% |
| buy_pressure | 16 | 5 | -160.79 USD | 10.20 USD | -170.99 USD | 31.25% | 0.13 | 5.25 USD | -17.93 USD | 17.15% | -16.52% |
| control | 17 | 5 | -65.24 USD | 24.77 USD | -90.01 USD | 29.41% | 0.22 | 4.94 USD | -9.56 USD | 9.52% | -10.22% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -73.69 vs -90.01 USD (delta 16.32 USD).
- `pullback` vs `control`: P&L neto 11.49 vs -90.01 USD (delta 101.50 USD).
- `buy_pressure` vs `control`: P&L neto -170.99 vs -90.01 USD (delta -80.98 USD).

> Muestra de 18 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 7 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 16 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 17 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
