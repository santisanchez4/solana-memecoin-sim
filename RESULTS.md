# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 39 | 3 | -26.55 USD | 26.53 USD | -53.08 USD | 33.33% | 0.73 | 11.00 USD | -7.54 USD | 11.07% | -6.31% |
| pullback | 36 | 3 | -51.53 USD | 28.42 USD | -79.95 USD | 30.56% | 0.62 | 11.88 USD | -8.43 USD | 11.53% | -8.57% |
| buy_pressure | 35 | 5 | -245.66 USD | 20.08 USD | -265.74 USD | 31.43% | 0.23 | 7.02 USD | -14.29 USD | 26.26% | -25.70% |
| control | 45 | 5 | -136.97 USD | 54.14 USD | -191.12 USD | 26.67% | 0.36 | 8.78 USD | -8.98 USD | 18.75% | -19.38% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -53.08 vs -191.12 USD (delta 138.04 USD).
- `pullback` vs `control`: P&L neto -79.95 vs -191.12 USD (delta 111.17 USD).
- `buy_pressure` vs `control`: P&L neto -265.74 vs -191.12 USD (delta -74.62 USD).

> Muestra de 39 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 36 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 35 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 45 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
