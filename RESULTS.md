# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 29 | 2 | -60.05 USD | 20.25 USD | -80.30 USD | 31.03% | 0.51 | 9.40 USD | -8.24 USD | 9.99% | -8.33% |
| pullback | 19 | 3 | 22.36 USD | 14.97 USD | 7.40 USD | 42.11% | 1.09 | 11.71 USD | -7.84 USD | 3.82% | 0.10% |
| buy_pressure | 23 | 5 | -155.07 USD | 13.94 USD | -169.01 USD | 34.78% | 0.22 | 5.84 USD | -14.38 USD | 17.15% | -15.59% |
| control | 29 | 5 | -66.77 USD | 31.90 USD | -98.66 USD | 31.03% | 0.41 | 7.50 USD | -8.31 USD | 10.46% | -9.07% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -80.30 vs -98.66 USD (delta 18.37 USD).
- `pullback` vs `control`: P&L neto 7.40 vs -98.66 USD (delta 106.06 USD).
- `buy_pressure` vs `control`: P&L neto -169.01 vs -98.66 USD (delta -70.35 USD).

> Muestra de 29 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 19 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 23 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 29 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
