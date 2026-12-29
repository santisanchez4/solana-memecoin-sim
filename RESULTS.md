# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 12 | 4 | -54.49 USD | 8.72 USD | -63.21 USD | 16.67% | 0.28 | 12.45 USD | -8.81 USD | 5.90% | -5.11% |
| pullback | 5 | 5 | 4.99 USD | 3.07 USD | 1.92 USD | 40.00% | 1.10 | 10.66 USD | -6.47 USD | 2.43% | -0.43% |
| buy_pressure | 13 | 5 | -110.44 USD | 8.73 USD | -119.17 USD | 30.77% | 0.17 | 6.22 USD | -16.00 USD | 12.19% | -11.64% |
| control | 15 | 5 | -57.27 USD | 23.23 USD | -80.50 USD | 33.33% | 0.23 | 4.94 USD | -10.52 USD | 8.67% | -7.07% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -63.21 vs -80.50 USD (delta 17.28 USD).
- `pullback` vs `control`: P&L neto 1.92 vs -80.50 USD (delta 82.42 USD).
- `buy_pressure` vs `control`: P&L neto -119.17 vs -80.50 USD (delta -38.67 USD).

> Muestra de 12 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 5 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 13 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 15 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
