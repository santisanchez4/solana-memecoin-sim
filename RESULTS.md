# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 22 | 5 | -86.37 USD | 15.69 USD | -102.07 USD | 18.18% | 0.30 | 11.19 USD | -8.16 USD | 9.99% | -8.53% |
| pullback | 16 | 3 | 34.11 USD | 11.94 USD | 22.17 USD | 43.75% | 1.31 | 13.28 USD | -7.87 USD | 3.82% | 2.00% |
| buy_pressure | 19 | 5 | -142.14 USD | 12.02 USD | -154.15 USD | 36.84% | 0.22 | 6.23 USD | -16.48 USD | 17.15% | -15.08% |
| control | 22 | 5 | -82.06 USD | 27.75 USD | -109.81 USD | 27.27% | 0.21 | 4.97 USD | -8.73 USD | 10.46% | -10.36% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -102.07 vs -109.81 USD (delta 7.75 USD).
- `pullback` vs `control`: P&L neto 22.17 vs -109.81 USD (delta 131.98 USD).
- `buy_pressure` vs `control`: P&L neto -154.15 vs -109.81 USD (delta -44.34 USD).

> Muestra de 22 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 16 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 19 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 22 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
