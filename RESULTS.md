# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 9 | 3 | -36.14 USD | 6.75 USD | -42.90 USD | 22.22% | 0.37 | 12.45 USD | -9.69 USD | 4.71% | -4.53% |
| pullback | 3 | 4 | 11.00 USD | 1.92 USD | 9.08 USD | 33.33% | 1.91 | 19.02 USD | -4.97 USD | 1.25% | 1.32% |
| buy_pressure | 9 | 5 | -58.09 USD | 6.42 USD | -64.52 USD | 33.33% | 0.26 | 7.70 USD | -14.60 USD | 6.72% | -4.79% |
| control | 11 | 5 | -64.80 USD | 20.82 USD | -85.62 USD | 18.18% | 0.18 | 9.55 USD | -11.63 USD | 8.67% | -7.77% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -42.90 vs -85.62 USD (delta 42.72 USD).
- `pullback` vs `control`: P&L neto 9.08 vs -85.62 USD (delta 94.70 USD).
- `buy_pressure` vs `control`: P&L neto -64.52 vs -85.62 USD (delta 21.10 USD).

> Muestra de 9 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 3 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 9 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 11 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
