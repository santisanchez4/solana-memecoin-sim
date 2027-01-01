# Resultados (paper trading de memecoins Solana)

Dinero ficticio. Cada cartera arranca con 1000 USD. No es asesoramiento financiero.

| Cartera | Cerrados | Abiertos | P&L bruto | Costos | P&L neto | Win rate | Profit factor | Ganancia prom. | Pérdida prom. | Max DD | Retorno |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| momentum | 32 | 4 | -77.14 USD | 21.81 USD | -98.94 USD | 28.13% | 0.46 | 9.40 USD | -7.98 USD | 11.07% | -9.79% |
| pullback | 28 | 4 | -24.98 USD | 22.06 USD | -47.04 USD | 32.14% | 0.70 | 12.46 USD | -8.38 USD | 9.61% | -4.97% |
| buy_pressure | 30 | 5 | -173.69 USD | 17.86 USD | -191.54 USD | 33.33% | 0.24 | 6.15 USD | -12.65 USD | 19.89% | -16.64% |
| control | 37 | 5 | -92.43 USD | 37.01 USD | -129.44 USD | 27.03% | 0.40 | 8.47 USD | -7.93 USD | 12.15% | -10.84% |

## Comparativa contra el grupo de control

- `momentum` vs `control`: P&L neto -98.94 vs -129.44 USD (delta 30.50 USD).
- `pullback` vs `control`: P&L neto -47.04 vs -129.44 USD (delta 82.41 USD).
- `buy_pressure` vs `control`: P&L neto -191.54 vs -129.44 USD (delta -62.10 USD).

> Muestra de 32 trades cerrados en `momentum`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 28 trades cerrados en `pullback`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 30 trades cerrados en `buy_pressure`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).
> Muestra de 37 trades cerrados en `control`: insuficiente para concluir que la estrategia funciona (se requieren al menos 100).

Las métricas de trades usan solo operaciones cerradas. "sin datos" indica que todavía no hay trades cerrados. "sin pérdidas" indica ganancias y cero pérdidas. El grupo `control` elige al azar sobre la misma lista filtrada, con el mismo tamaño, salidas y costos.
