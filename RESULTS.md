# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 33 | 5 | -78.37 USD | 22.32 USD | -100.70 USD | 27.27% | 0.46 | 9.40 USD | -7.72 USD | 11.07% | -9.80% |
| pullback | 30 | 4 | -31.87 USD | 23.49 USD | -55.35 USD | 33.33% | 0.67 | 11.32 USD | -8.43 USD | 9.61% | -6.26% |
| buy_pressure | 31 | 5 | -215.01 USD | 18.11 USD | -233.12 USD | 32.26% | 0.21 | 6.15 USD | -14.03 USD | 22.30% | -20.58% |
| control | 39 | 5 | -118.88 USD | 38.02 USD | -156.91 USD | 28.21% | 0.39 | 9.23 USD | -9.23 USD | 14.64% | -15.29% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -100.70 vs -156.91 USD (delta 56.21 USD).
- `pullback` vs `control`: P&L neto -55.35 vs -156.91 USD (delta 101.55 USD).
- `buy_pressure` vs `control`: P&L neto -233.12 vs -156.91 USD (delta -76.22 USD).

> Muestra de 33 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 30 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 31 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 39 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
