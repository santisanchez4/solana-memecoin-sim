# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 9 | 5 | -36.14 USD | 6.75 USD | -42.90 USD | 22.22% | 0.37 | 12.45 USD | -9.69 USD | 4.94% | -4.80% |
| pullback | 4 | 5 | 2.09 USD | 2.48 USD | -0.38 USD | 25.00% | 0.98 | 19.02 USD | -6.47 USD | 1.64% | 0.39% |
| buy_pressure | 10 | 5 | -105.11 USD | 6.82 USD | -111.93 USD | 30.00% | 0.17 | 7.70 USD | -19.29 USD | 11.38% | -10.56% |
| control | 12 | 5 | -61.07 USD | 21.39 USD | -82.46 USD | 25.00% | 0.21 | 7.42 USD | -11.63 USD | 8.67% | -8.15% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -42.90 vs -82.46 USD (delta 39.56 USD).
- `pullback` vs `control`: P&L neto -0.38 vs -82.46 USD (delta 82.07 USD).
- `buy_pressure` vs `control`: P&L neto -111.93 vs -82.46 USD (delta -29.47 USD).

> Muestra de 9 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 4 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 10 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 12 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
