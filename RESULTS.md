# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 30 | 5 | -68.35 USD | 20.77 USD | -89.12 USD | 30.00% | 0.49 | 9.40 USD | -8.27 USD | 10.76% | -10.42% |
| pullback | 23 | 3 | -14.15 USD | 17.62 USD | -31.77 USD | 34.78% | 0.75 | 11.71 USD | -8.36 USD | 7.19% | -4.09% |
| buy_pressure | 23 | 5 | -155.07 USD | 13.94 USD | -169.01 USD | 34.78% | 0.22 | 5.84 USD | -14.38 USD | 17.15% | -15.82% |
| control | 30 | 5 | -74.86 USD | 32.41 USD | -107.27 USD | 30.00% | 0.39 | 7.50 USD | -8.32 USD | 10.46% | -10.83% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -89.12 vs -107.27 USD (delta 18.15 USD).
- `pullback` vs `control`: P&L neto -31.77 vs -107.27 USD (delta 75.50 USD).
- `buy_pressure` vs `control`: P&L neto -169.01 vs -107.27 USD (delta -61.74 USD).

> Muestra de 30 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 23 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 23 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 30 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
