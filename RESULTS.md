# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 21 | 5 | -78.10 USD | 14.93 USD | -93.03 USD | 19.05% | 0.32 | 11.19 USD | -8.11 USD | 9.99% | -9.07% |
| pullback | 12 | 5 | 20.77 USD | 7.94 USD | 12.83 USD | 41.67% | 1.23 | 13.79 USD | -8.02 USD | 3.82% | -0.26% |
| buy_pressure | 16 | 5 | -160.79 USD | 10.20 USD | -170.99 USD | 31.25% | 0.13 | 5.25 USD | -17.93 USD | 17.15% | -15.82% |
| control | 20 | 5 | -82.01 USD | 26.67 USD | -108.67 USD | 25.00% | 0.19 | 4.94 USD | -8.89 USD | 10.33% | -10.99% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -93.03 vs -108.67 USD (delta 15.64 USD).
- `pullback` vs `control`: P&L neto 12.83 vs -108.67 USD (delta 121.50 USD).
- `buy_pressure` vs `control`: P&L neto -170.99 vs -108.67 USD (delta -62.32 USD).

> Muestra de 21 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 12 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 16 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 20 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
