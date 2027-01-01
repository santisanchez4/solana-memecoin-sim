# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 31 | 5 | -76.52 USD | 21.27 USD | -97.79 USD | 29.03% | 0.46 | 9.40 USD | -8.29 USD | 11.07% | -10.36% |
| pullback | 28 | 3 | -24.98 USD | 22.06 USD | -47.04 USD | 32.14% | 0.70 | 12.46 USD | -8.38 USD | 8.82% | -5.78% |
| buy_pressure | 30 | 5 | -173.69 USD | 17.86 USD | -191.54 USD | 33.33% | 0.24 | 6.15 USD | -12.65 USD | 19.89% | -17.77% |
| control | 37 | 5 | -92.43 USD | 37.01 USD | -129.44 USD | 27.03% | 0.40 | 8.47 USD | -7.93 USD | 12.15% | -12.26% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -97.79 vs -129.44 USD (delta 31.65 USD).
- `pullback` vs `control`: P&L neto -47.04 vs -129.44 USD (delta 82.41 USD).
- `buy_pressure` vs `control`: P&L neto -191.54 vs -129.44 USD (delta -62.10 USD).

> Muestra de 31 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 28 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 30 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 37 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
