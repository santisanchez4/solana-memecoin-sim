# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 29 | 2 | -60.05 USD | 20.25 USD | -80.30 USD | 31.03% | 0.51 | 9.40 USD | -8.24 USD | 9.99% | -8.66% |
| pullback | 19 | 4 | 22.36 USD | 14.97 USD | 7.40 USD | 42.11% | 1.09 | 11.71 USD | -7.84 USD | 3.82% | 0.82% |
| buy_pressure | 23 | 5 | -155.07 USD | 13.94 USD | -169.01 USD | 34.78% | 0.22 | 5.84 USD | -14.38 USD | 17.15% | -14.94% |
| control | 30 | 5 | -74.86 USD | 32.41 USD | -107.27 USD | 30.00% | 0.39 | 7.50 USD | -8.32 USD | 10.46% | -10.67% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -80.30 vs -107.27 USD (delta 26.98 USD).
- `pullback` vs `control`: P&L neto 7.40 vs -107.27 USD (delta 114.67 USD).
- `buy_pressure` vs `control`: P&L neto -169.01 vs -107.27 USD (delta -61.74 USD).

> Muestra de 29 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 19 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 23 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 30 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
