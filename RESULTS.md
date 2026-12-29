# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 8 | 4 | -27.42 USD | 6.24 USD | -33.66 USD | 25.00% | 0.43 | 12.45 USD | -9.76 USD | 3.19% | -3.09% |
| pullback | 2 | 4 | -8.80 USD | 1.13 USD | -9.94 USD | 0.00% | 0.00 | sin datos | -4.97 USD | 1.25% | -0.80% |
| buy_pressure | 9 | 5 | -58.09 USD | 6.42 USD | -64.52 USD | 33.33% | 0.26 | 7.70 USD | -14.60 USD | 6.72% | -5.91% |
| control | 11 | 5 | -64.80 USD | 20.82 USD | -85.62 USD | 18.18% | 0.18 | 9.55 USD | -11.63 USD | 8.67% | -7.77% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -33.66 vs -85.62 USD (delta 51.96 USD).
- `pullback` vs `control`: P&L neto -9.94 vs -85.62 USD (delta 75.68 USD).
- `buy_pressure` vs `control`: P&L neto -64.52 vs -85.62 USD (delta 21.10 USD).

> Muestra de 8 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 2 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 9 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 11 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
