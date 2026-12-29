# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 5 | 5 | -0.61 USD | 4.01 USD | -4.62 USD | 40.00% | 0.84 | 12.45 USD | -9.84 USD | 1.59% | -1.11% |
| pullback | 2 | 4 | -8.80 USD | 1.13 USD | -9.94 USD | 0.00% | 0.00 | sin datos | -4.97 USD | 1.25% | -0.23% |
| buy_pressure | 8 | 5 | -49.60 USD | 5.41 USD | -55.01 USD | 37.50% | 0.30 | 7.70 USD | -15.62 USD | 6.72% | -5.67% |
| control | 11 | 5 | -64.80 USD | 20.82 USD | -85.62 USD | 18.18% | 0.18 | 9.55 USD | -11.63 USD | 8.67% | -7.16% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -4.62 vs -85.62 USD (delta 81.00 USD).
- `pullback` vs `control`: P&L neto -9.94 vs -85.62 USD (delta 75.68 USD).
- `buy_pressure` vs `control`: P&L neto -55.01 vs -85.62 USD (delta 30.61 USD).

> Muestra de 5 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 2 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 8 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 11 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
