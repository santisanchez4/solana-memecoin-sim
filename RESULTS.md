# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 39 | 3 | -26.55 USD | 26.53 USD | -53.08 USD | 33.33% | 0.73 | 11.00 USD | -7.54 USD | 11.07% | -5.77% |
| pullback | 32 | 5 | -21.58 USD | 25.27 USD | -46.85 USD | 34.38% | 0.74 | 11.88 USD | -8.46 USD | 9.61% | -5.04% |
| buy_pressure | 33 | 5 | -205.50 USD | 19.34 USD | -224.84 USD | 33.33% | 0.26 | 7.02 USD | -13.73 USD | 22.30% | -21.15% |
| control | 41 | 5 | -122.10 USD | 39.03 USD | -161.13 USD | 29.27% | 0.40 | 8.78 USD | -9.19 USD | 15.79% | -16.44% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -53.08 vs -161.13 USD (delta 108.05 USD).
- `pullback` vs `control`: P&L neto -46.85 vs -161.13 USD (delta 114.28 USD).
- `buy_pressure` vs `control`: P&L neto -224.84 vs -161.13 USD (delta -63.72 USD).

> Muestra de 39 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 32 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 33 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 41 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
