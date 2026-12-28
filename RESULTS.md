# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 2 | 3 | -17.99 USD | 1.94 USD | -19.93 USD | 0.00% | 0.00 | sin datos | -9.96 USD | 1.59% | -0.15% |
| pullback | 2 | 0 | -8.80 USD | 1.13 USD | -9.94 USD | 0.00% | 0.00 | sin datos | -4.97 USD | 0.99% | -0.99% |
| buy_pressure | 6 | 4 | -46.23 USD | 4.23 USD | -50.46 USD | 33.33% | 0.30 | 11.00 USD | -18.12 USD | 6.31% | -5.72% |
| control | 9 | 5 | -78.08 USD | 19.52 USD | -97.60 USD | 11.11% | 0.02 | 1.65 USD | -12.41 USD | 8.67% | -9.19% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -19.93 vs -97.60 USD (delta 77.67 USD).
- `pullback` vs `control`: P&L neto -9.94 vs -97.60 USD (delta 87.67 USD).
- `buy_pressure` vs `control`: P&L neto -50.46 vs -97.60 USD (delta 47.14 USD).

> Muestra de 2 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 2 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 6 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 9 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
