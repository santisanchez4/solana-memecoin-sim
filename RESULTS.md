# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 41 | 2 | -31.51 USD | 27.55 USD | -59.05 USD | 34.15% | 0.71 | 10.26 USD | -7.51 USD | 11.07% | -6.68% |
| pullback | 36 | 4 | -51.53 USD | 28.42 USD | -79.95 USD | 30.56% | 0.62 | 11.88 USD | -8.43 USD | 11.53% | -8.36% |
| buy_pressure | 36 | 5 | -246.42 USD | 20.54 USD | -266.96 USD | 30.56% | 0.22 | 7.02 USD | -13.77 USD | 26.26% | -24.95% |
| control | 46 | 5 | -126.31 USD | 54.79 USD | -181.10 USD | 28.26% | 0.39 | 8.88 USD | -8.98 USD | 19.07% | -19.65% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -59.05 vs -181.10 USD (delta 122.05 USD).
- `pullback` vs `control`: P&L neto -79.95 vs -181.10 USD (delta 101.15 USD).
- `buy_pressure` vs `control`: P&L neto -266.96 vs -181.10 USD (delta -85.86 USD).

> Muestra de 41 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 36 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 36 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 46 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
