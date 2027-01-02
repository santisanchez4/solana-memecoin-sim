# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 41 | 3 | -31.51 USD | 27.55 USD | -59.05 USD | 34.15% | 0.71 | 10.26 USD | -7.51 USD | 11.07% | -6.85% |
| pullback | 36 | 4 | -51.53 USD | 28.42 USD | -79.95 USD | 30.56% | 0.62 | 11.88 USD | -8.43 USD | 11.53% | -8.43% |
| buy_pressure | 37 | 4 | -230.82 USD | 21.11 USD | -251.93 USD | 32.43% | 0.27 | 7.69 USD | -13.77 USD | 26.26% | -25.02% |
| control | 47 | 5 | -126.94 USD | 55.30 USD | -182.24 USD | 27.66% | 0.39 | 8.88 USD | -8.75 USD | 19.20% | -19.83% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -59.05 vs -182.24 USD (delta 123.19 USD).
- `pullback` vs `control`: P&L neto -79.95 vs -182.24 USD (delta 102.29 USD).
- `buy_pressure` vs `control`: P&L neto -251.93 vs -182.24 USD (delta -69.69 USD).

> Muestra de 41 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 36 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 37 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 47 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
