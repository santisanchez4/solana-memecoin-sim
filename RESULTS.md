# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 48 | 1 | -47.65 USD | 32.78 USD | -80.44 USD | 33.33% | 0.69 | 11.16 USD | -8.09 USD | 11.07% | -8.39% |
| pullback | 39 | 3 | -49.01 USD | 30.66 USD | -79.68 USD | 30.77% | 0.65 | 12.42 USD | -8.47 USD | 12.35% | -9.39% |
| buy_pressure | 39 | 4 | -274.73 USD | 21.75 USD | -296.48 USD | 30.77% | 0.24 | 7.69 USD | -14.40 USD | 31.06% | -30.63% |
| control | 49 | 5 | -168.99 USD | 61.98 USD | -230.97 USD | 26.53% | 0.33 | 8.88 USD | -9.62 USD | 23.09% | -23.54% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -80.44 vs -230.97 USD (delta 150.53 USD).
- `pullback` vs `control`: P&L neto -79.68 vs -230.97 USD (delta 151.29 USD).
- `buy_pressure` vs `control`: P&L neto -296.48 vs -230.97 USD (delta -65.51 USD).

> Muestra de 48 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 39 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 39 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 49 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
