# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 27 | 2 | -69.91 USD | 18.81 USD | -88.72 USD | 29.63% | 0.43 | 8.39 USD | -8.20 USD | 9.99% | -9.58% |
| pullback | 18 | 4 | 26.26 USD | 13.73 USD | 12.53 USD | 44.44% | 1.15 | 11.71 USD | -8.11 USD | 3.82% | -0.34% |
| buy_pressure | 23 | 5 | -155.07 USD | 13.94 USD | -169.01 USD | 34.78% | 0.22 | 5.84 USD | -14.38 USD | 17.15% | -16.33% |
| control | 28 | 5 | -66.62 USD | 31.38 USD | -98.00 USD | 32.14% | 0.41 | 7.50 USD | -8.71 USD | 10.46% | -10.11% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -88.72 vs -98.00 USD (delta 9.28 USD).
- `pullback` vs `control`: P&L neto 12.53 vs -98.00 USD (delta 110.53 USD).
- `buy_pressure` vs `control`: P&L neto -169.01 vs -98.00 USD (delta -71.00 USD).

> Muestra de 27 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 18 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 23 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 28 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
