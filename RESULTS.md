# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 4 | 2 | 8.38 USD | 3.41 USD | 4.97 USD | 50.00% | 1.25 | 12.45 USD | -9.96 USD | 1.59% | -0.28% |
| pullback | 2 | 3 | -8.80 USD | 1.13 USD | -9.94 USD | 0.00% | 0.00 | sin datos | -4.97 USD | 1.25% | -1.25% |
| buy_pressure | 7 | 4 | -51.35 USD | 4.76 USD | -56.10 USD | 28.57% | 0.28 | 11.00 USD | -15.62 USD | 6.72% | -6.14% |
| control | 10 | 5 | -83.03 USD | 20.03 USD | -103.06 USD | 10.00% | 0.02 | 1.65 USD | -11.63 USD | 8.67% | -9.04% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto 4.97 vs -103.06 USD (delta 108.04 USD).
- `pullback` vs `control`: P&L neto -9.94 vs -103.06 USD (delta 93.13 USD).
- `buy_pressure` vs `control`: P&L neto -56.10 vs -103.06 USD (delta 46.96 USD).

> Muestra de 4 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 2 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 7 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 10 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
