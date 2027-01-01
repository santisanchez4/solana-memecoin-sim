# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 37 | 5 | -36.88 USD | 24.82 USD | -61.70 USD | 32.43% | 0.67 | 10.45 USD | -7.49 USD | 11.07% | -7.24% |
| pullback | 31 | 5 | -13.10 USD | 24.71 USD | -37.82 USD | 35.48% | 0.78 | 11.88 USD | -8.43 USD | 9.61% | -3.55% |
| buy_pressure | 33 | 5 | -205.50 USD | 19.34 USD | -224.84 USD | 33.33% | 0.26 | 7.02 USD | -13.73 USD | 22.30% | -21.23% |
| control | 40 | 5 | -126.51 USD | 38.48 USD | -164.99 USD | 27.50% | 0.38 | 9.23 USD | -9.19 USD | 15.36% | -15.52% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -61.70 vs -164.99 USD (delta 103.28 USD).
- `pullback` vs `control`: P&L neto -37.82 vs -164.99 USD (delta 127.17 USD).
- `buy_pressure` vs `control`: P&L neto -224.84 vs -164.99 USD (delta -59.85 USD).

> Muestra de 37 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 31 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 33 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 40 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
