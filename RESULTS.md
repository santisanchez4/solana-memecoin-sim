# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 44 | 3 | -42.81 USD | 30.48 USD | -73.29 USD | 34.09% | 0.69 | 10.72 USD | -8.07 USD | 11.07% | -5.59% |
| pullback | 38 | 3 | -40.77 USD | 29.60 USD | -70.37 USD | 31.58% | 0.68 | 12.42 USD | -8.44 USD | 12.35% | -8.26% |
| buy_pressure | 38 | 5 | -268.05 USD | 21.34 USD | -289.39 USD | 31.58% | 0.24 | 7.69 USD | -14.68 USD | 29.37% | -28.78% |
| control | 49 | 5 | -168.99 USD | 61.98 USD | -230.97 USD | 26.53% | 0.33 | 8.88 USD | -9.62 USD | 23.09% | -23.45% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -73.29 vs -230.97 USD (delta 157.68 USD).
- `pullback` vs `control`: P&L neto -70.37 vs -230.97 USD (delta 160.60 USD).
- `buy_pressure` vs `control`: P&L neto -289.39 vs -230.97 USD (delta -58.43 USD).

> Muestra de 44 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 38 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 38 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 49 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
