# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 48 | 3 | -47.65 USD | 32.78 USD | -80.44 USD | 33.33% | 0.69 | 11.16 USD | -8.09 USD | 11.07% | -8.01% |
| pullback | 40 | 3 | -54.91 USD | 31.18 USD | -86.09 USD | 30.00% | 0.63 | 12.42 USD | -8.40 USD | 12.43% | -9.12% |
| buy_pressure | 40 | 5 | -280.12 USD | 22.18 USD | -302.30 USD | 30.00% | 0.23 | 7.69 USD | -14.09 USD | 31.18% | -29.51% |
| control | 50 | 5 | -153.72 USD | 62.66 USD | -216.38 USD | 28.00% | 0.38 | 9.28 USD | -9.62 USD | 23.15% | -22.26% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -80.44 vs -216.38 USD (delta 135.94 USD).
- `pullback` vs `control`: P&L neto -86.09 vs -216.38 USD (delta 130.29 USD).
- `buy_pressure` vs `control`: P&L neto -302.30 vs -216.38 USD (delta -85.92 USD).

> Muestra de 48 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 40 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 40 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 50 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
