# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 9 | 5 | -36.14 USD | 6.75 USD | -42.90 USD | 22.22% | 0.37 | 12.45 USD | -9.69 USD | 4.94% | -4.27% |
| pullback | 4 | 5 | 2.09 USD | 2.48 USD | -0.38 USD | 25.00% | 0.98 | 19.02 USD | -6.47 USD | 1.64% | 0.47% |
| buy_pressure | 12 | 4 | -102.31 USD | 7.96 USD | -110.27 USD | 33.33% | 0.18 | 6.22 USD | -16.89 USD | 11.38% | -10.44% |
| control | 14 | 5 | -58.84 USD | 22.69 USD | -81.53 USD | 28.57% | 0.23 | 5.92 USD | -10.52 USD | 8.67% | -8.33% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -42.90 vs -81.53 USD (delta 38.63 USD).
- `pullback` vs `control`: P&L neto -0.38 vs -81.53 USD (delta 81.15 USD).
- `buy_pressure` vs `control`: P&L neto -110.27 vs -81.53 USD (delta -28.74 USD).

> Muestra de 9 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 4 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 12 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 14 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
