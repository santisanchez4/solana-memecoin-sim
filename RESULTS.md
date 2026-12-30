# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 19 | 5 | -68.76 USD | 13.79 USD | -82.56 USD | 21.05% | 0.35 | 11.19 USD | -8.49 USD | 9.99% | -8.07% |
| pullback | 8 | 5 | 6.81 USD | 5.39 USD | 1.42 USD | 37.50% | 1.04 | 13.48 USD | -7.81 USD | 3.48% | 0.00% |
| buy_pressure | 16 | 5 | -160.79 USD | 10.20 USD | -170.99 USD | 31.25% | 0.13 | 5.25 USD | -17.93 USD | 17.15% | -16.06% |
| control | 17 | 5 | -65.24 USD | 24.77 USD | -90.01 USD | 29.41% | 0.22 | 4.94 USD | -9.56 USD | 9.52% | -9.91% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -82.56 vs -90.01 USD (delta 7.46 USD).
- `pullback` vs `control`: P&L neto 1.42 vs -90.01 USD (delta 91.43 USD).
- `buy_pressure` vs `control`: P&L neto -170.99 vs -90.01 USD (delta -80.98 USD).

> Muestra de 19 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 8 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 16 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 17 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
