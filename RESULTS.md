# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 2 | 2 | -17.99 USD | 1.94 USD | -19.93 USD | 0.00% | 0.00 | sin datos | -9.96 USD | 1.59% | -1.59% |
| pullback | 0 | 2 | sin datos | sin datos | sin datos | sin datos | sin datos | sin datos | sin datos | 0.68% | -0.68% |
| buy_pressure | 3 | 5 | -38.61 USD | 2.25 USD | -40.86 USD | 33.33% | 0.32 | 19.31 USD | -30.09 USD | 5.66% | -4.73% |
| control | 7 | 5 | -66.14 USD | 18.45 USD | -84.58 USD | 14.29% | 0.02 | 1.65 USD | -14.37 USD | 8.67% | -9.38% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -19.93 vs -84.58 USD (delta 64.65 USD).
- `pullback` vs `control`: sin datos suficientes para comparar P&L neto.
- `buy_pressure` vs `control`: P&L neto -40.86 vs -84.58 USD (delta 43.72 USD).

> Muestra de 2 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 0 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 3 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 7 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
