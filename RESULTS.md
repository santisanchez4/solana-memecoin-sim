# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 39 | 3 | -26.55 USD | 26.53 USD | -53.08 USD | 33.33% | 0.73 | 11.00 USD | -7.54 USD | 11.07% | -6.00% |
| pullback | 34 | 5 | -34.62 USD | 27.22 USD | -61.84 USD | 32.35% | 0.68 | 11.88 USD | -8.37 USD | 9.61% | -6.00% |
| buy_pressure | 33 | 5 | -205.50 USD | 19.34 USD | -224.84 USD | 33.33% | 0.26 | 7.02 USD | -13.73 USD | 22.30% | -21.34% |
| control | 43 | 5 | -129.62 USD | 46.70 USD | -176.32 USD | 27.91% | 0.37 | 8.78 USD | -9.09 USD | 17.34% | -17.98% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -53.08 vs -176.32 USD (delta 123.25 USD).
- `pullback` vs `control`: P&L neto -61.84 vs -176.32 USD (delta 114.48 USD).
- `buy_pressure` vs `control`: P&L neto -224.84 vs -176.32 USD (delta -48.52 USD).

> Muestra de 39 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 34 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 33 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 43 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
