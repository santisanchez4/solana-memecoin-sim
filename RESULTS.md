# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 16 | 3 | -70.15 USD | 11.65 USD | -81.80 USD | 18.75% | 0.25 | 9.19 USD | -8.41 USD | 8.58% | -8.48% |
| pullback | 6 | 5 | -3.97 USD | 3.67 USD | -7.64 USD | 33.33% | 0.74 | 10.66 USD | -7.24 USD | 3.48% | -0.77% |
| buy_pressure | 15 | 5 | -117.03 USD | 9.93 USD | -126.96 USD | 33.33% | 0.17 | 5.25 USD | -15.32 USD | 13.04% | -12.13% |
| control | 16 | 5 | -56.98 USD | 23.76 USD | -80.74 USD | 31.25% | 0.23 | 4.94 USD | -9.59 USD | 8.67% | -8.80% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -81.80 vs -80.74 USD (delta -1.06 USD).
- `pullback` vs `control`: P&L neto -7.64 vs -80.74 USD (delta 73.10 USD).
- `buy_pressure` vs `control`: P&L neto -126.96 vs -80.74 USD (delta -46.22 USD).

> Muestra de 16 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 6 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 15 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 16 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
