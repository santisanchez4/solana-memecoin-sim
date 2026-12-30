# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 22 | 5 | -86.37 USD | 15.69 USD | -102.07 USD | 18.18% | 0.30 | 11.19 USD | -8.16 USD | 9.99% | -9.01% |
| pullback | 15 | 3 | 27.22 USD | 10.48 USD | 16.74 USD | 40.00% | 1.24 | 14.59 USD | -7.87 USD | 3.82% | 1.30% |
| buy_pressure | 18 | 5 | -146.97 USD | 11.48 USD | -158.44 USD | 33.33% | 0.20 | 6.55 USD | -16.48 USD | 17.15% | -15.59% |
| control | 21 | 5 | -87.75 USD | 27.18 USD | -114.93 USD | 23.81% | 0.18 | 4.94 USD | -8.73 USD | 10.46% | -11.15% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -102.07 vs -114.93 USD (delta 12.87 USD).
- `pullback` vs `control`: P&L neto 16.74 vs -114.93 USD (delta 131.67 USD).
- `buy_pressure` vs `control`: P&L neto -158.44 vs -114.93 USD (delta -43.51 USD).

> Muestra de 22 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 15 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 18 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 21 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
