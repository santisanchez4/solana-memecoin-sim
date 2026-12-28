# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 2 | 2 | -17.99 USD | 1.94 USD | -19.93 USD | 0.00% | 0.00 | sin datos | -9.96 USD | 1.47% | -1.47% |
| pullback | 0 | 2 | sin datos | sin datos | sin datos | sin datos | sin datos | sin datos | sin datos | 0.59% | -0.59% |
| buy_pressure | 2 | 5 | -58.61 USD | 1.56 USD | -60.17 USD | 0.00% | 0.00 | sin datos | -30.09 USD | 5.66% | -5.07% |
| control | 5 | 5 | -67.03 USD | 17.25 USD | -84.27 USD | 0.00% | 0.00 | sin datos | -16.85 USD | 8.14% | -8.85% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -19.93 vs -84.27 USD (delta 64.34 USD).
- `pullback` vs `control`: sin datos suficientes para comparar P&L neto.
- `buy_pressure` vs `control`: P&L neto -60.17 vs -84.27 USD (delta 24.10 USD).

> Muestra de 2 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 0 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 2 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 5 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
