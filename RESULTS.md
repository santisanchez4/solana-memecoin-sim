# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 22 | 4 | -86.37 USD | 15.69 USD | -102.07 USD | 18.18% | 0.30 | 11.19 USD | -8.16 USD | 9.99% | -9.02% |
| pullback | 13 | 5 | 16.42 USD | 8.59 USD | 7.82 USD | 38.46% | 1.13 | 13.79 USD | -7.64 USD | 3.82% | -0.58% |
| buy_pressure | 16 | 5 | -160.79 USD | 10.20 USD | -170.99 USD | 31.25% | 0.13 | 5.25 USD | -17.93 USD | 17.15% | -15.64% |
| control | 20 | 5 | -82.01 USD | 26.67 USD | -108.67 USD | 25.00% | 0.19 | 4.94 USD | -8.89 USD | 10.33% | -10.82% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -102.07 vs -108.67 USD (delta 6.61 USD).
- `pullback` vs `control`: P&L neto 7.82 vs -108.67 USD (delta 116.50 USD).
- `buy_pressure` vs `control`: P&L neto -170.99 vs -108.67 USD (delta -62.32 USD).

> Muestra de 22 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 13 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 16 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 20 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
