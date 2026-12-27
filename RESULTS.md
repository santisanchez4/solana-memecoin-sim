# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 0 | 4 | sin datos | sin datos | sin datos | sin datos | sin datos | sin datos | sin datos | 0.27% | -0.27% |
| pullback | 0 | 2 | sin datos | sin datos | sin datos | sin datos | sin datos | sin datos | sin datos | 0.21% | -0.21% |
| buy_pressure | 1 | 5 | -50.00 USD | 0.30 USD | -50.30 USD | 0.00% | 0.00 | sin datos | -50.30 USD | 5.04% | -4.45% |
| control | 4 | 5 | -58.70 USD | 16.68 USD | -75.37 USD | 0.00% | 0.00 | sin datos | -18.84 USD | 6.76% | -7.48% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: sin datos suficientes para comparar P&L neto.
- `pullback` vs `control`: sin datos suficientes para comparar P&L neto.
- `buy_pressure` vs `control`: P&L neto -50.30 vs -75.37 USD (delta 25.07 USD).

> Muestra de 0 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 0 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 1 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 4 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
