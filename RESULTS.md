# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 11 | 5 | -45.95 USD | 8.14 USD | -54.09 USD | 18.18% | 0.32 | 12.45 USD | -8.78 USD | 5.50% | -5.07% |
| pullback | 4 | 5 | 2.09 USD | 2.48 USD | -0.38 USD | 25.00% | 0.98 | 19.02 USD | -6.47 USD | 2.03% | -0.01% |
| buy_pressure | 13 | 5 | -110.44 USD | 8.73 USD | -119.17 USD | 30.77% | 0.17 | 6.22 USD | -16.00 USD | 12.19% | -11.65% |
| control | 14 | 5 | -58.84 USD | 22.69 USD | -81.53 USD | 28.57% | 0.23 | 5.92 USD | -10.52 USD | 8.67% | -7.96% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -54.09 vs -81.53 USD (delta 27.44 USD).
- `pullback` vs `control`: P&L neto -0.38 vs -81.53 USD (delta 81.15 USD).
- `buy_pressure` vs `control`: P&L neto -119.17 vs -81.53 USD (delta -37.64 USD).

> Muestra de 11 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 4 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 13 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 14 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
