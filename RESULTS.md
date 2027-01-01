# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 34 | 5 | -79.67 USD | 22.90 USD | -102.57 USD | 26.47% | 0.45 | 9.40 USD | -7.49 USD | 11.07% | -9.70% |
| pullback | 30 | 4 | -31.87 USD | 23.49 USD | -55.35 USD | 33.33% | 0.67 | 11.32 USD | -8.43 USD | 9.61% | -6.03% |
| buy_pressure | 33 | 5 | -205.50 USD | 19.34 USD | -224.84 USD | 33.33% | 0.26 | 7.02 USD | -13.73 USD | 22.30% | -21.27% |
| control | 40 | 5 | -126.51 USD | 38.48 USD | -164.99 USD | 27.50% | 0.38 | 9.23 USD | -9.19 USD | 15.36% | -16.02% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -102.57 vs -164.99 USD (delta 62.42 USD).
- `pullback` vs `control`: P&L neto -55.35 vs -164.99 USD (delta 109.63 USD).
- `buy_pressure` vs `control`: P&L neto -224.84 vs -164.99 USD (delta -59.85 USD).

> Muestra de 34 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 30 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 33 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 40 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
