# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 32 | 5 | -77.14 USD | 21.81 USD | -98.94 USD | 28.13% | 0.46 | 9.40 USD | -7.98 USD | 11.07% | -9.98% |
| pullback | 28 | 4 | -24.98 USD | 22.06 USD | -47.04 USD | 32.14% | 0.70 | 12.46 USD | -8.38 USD | 9.61% | -5.32% |
| buy_pressure | 31 | 5 | -215.01 USD | 18.11 USD | -233.12 USD | 32.26% | 0.21 | 6.15 USD | -14.03 USD | 22.30% | -21.82% |
| control | 38 | 5 | -136.32 USD | 37.38 USD | -173.71 USD | 26.32% | 0.33 | 8.47 USD | -9.23 USD | 14.64% | -15.30% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -98.94 vs -173.71 USD (delta 74.76 USD).
- `pullback` vs `control`: P&L neto -47.04 vs -173.71 USD (delta 126.67 USD).
- `buy_pressure` vs `control`: P&L neto -233.12 vs -173.71 USD (delta -59.42 USD).

> Muestra de 32 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 28 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 31 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 38 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
