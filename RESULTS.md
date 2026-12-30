# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 20 | 5 | -77.07 USD | 14.33 USD | -91.40 USD | 20.00% | 0.33 | 11.19 USD | -8.51 USD | 9.99% | -8.51% |
| pullback | 10 | 5 | -9.14 USD | 6.54 USD | -15.68 USD | 30.00% | 0.72 | 13.48 USD | -8.02 USD | 3.82% | -1.13% |
| buy_pressure | 16 | 5 | -160.79 USD | 10.20 USD | -170.99 USD | 31.25% | 0.13 | 5.25 USD | -17.93 USD | 17.15% | -15.78% |
| control | 18 | 5 | -73.47 USD | 25.33 USD | -98.80 USD | 27.78% | 0.20 | 4.94 USD | -9.50 USD | 9.94% | -10.64% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -91.40 vs -98.80 USD (delta 7.40 USD).
- `pullback` vs `control`: P&L neto -15.68 vs -98.80 USD (delta 83.12 USD).
- `buy_pressure` vs `control`: P&L neto -170.99 vs -98.80 USD (delta -72.19 USD).

> Muestra de 20 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 10 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 16 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 18 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
