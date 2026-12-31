# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 27 | 1 | -69.91 USD | 18.81 USD | -88.72 USD | 29.63% | 0.43 | 8.39 USD | -8.20 USD | 9.99% | -9.36% |
| pullback | 17 | 5 | 35.38 USD | 12.55 USD | 22.84 USD | 47.06% | 1.32 | 11.71 USD | -7.87 USD | 3.82% | 0.72% |
| buy_pressure | 23 | 5 | -155.07 USD | 13.94 USD | -169.01 USD | 34.78% | 0.22 | 5.84 USD | -14.38 USD | 17.15% | -16.35% |
| control | 27 | 5 | -58.49 USD | 30.87 USD | -89.36 USD | 33.33% | 0.43 | 7.50 USD | -8.71 USD | 10.46% | -9.24% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -88.72 vs -89.36 USD (delta 0.64 USD).
- `pullback` vs `control`: P&L neto 22.84 vs -89.36 USD (delta 112.20 USD).
- `buy_pressure` vs `control`: P&L neto -169.01 vs -89.36 USD (delta -79.65 USD).

> Muestra de 27 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 17 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 23 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 27 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
