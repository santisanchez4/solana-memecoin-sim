# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 30 | 5 | -68.35 USD | 20.77 USD | -89.12 USD | 30.00% | 0.49 | 9.40 USD | -8.27 USD | 11.07% | -8.88% |
| pullback | 24 | 3 | 5.04 USD | 18.37 USD | -13.33 USD | 37.50% | 0.89 | 12.46 USD | -8.36 USD | 7.19% | -2.62% |
| buy_pressure | 24 | 5 | -162.58 USD | 14.40 USD | -176.98 USD | 33.33% | 0.21 | 5.84 USD | -13.98 USD | 17.88% | -17.30% |
| control | 30 | 5 | -74.86 USD | 32.41 USD | -107.27 USD | 30.00% | 0.39 | 7.50 USD | -8.32 USD | 10.46% | -10.10% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -89.12 vs -107.27 USD (delta 18.15 USD).
- `pullback` vs `control`: P&L neto -13.33 vs -107.27 USD (delta 93.94 USD).
- `buy_pressure` vs `control`: P&L neto -176.98 vs -107.27 USD (delta -69.71 USD).

> Muestra de 30 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 24 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 24 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 30 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
