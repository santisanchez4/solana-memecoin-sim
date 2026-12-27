# solana-memecoin-sim

Simulador CLI de paper trading de memecoins en Solana. Opera **solo con dinero ficticio**: cada cartera arranca con 1.000 USD. No crea wallets, no pide claves y no envía transacciones reales.

Las decisiones de compra y venta las toma el código con reglas fijas en `config/rules.json`. Nombres, símbolos, descripciones y URLs de tokens se tratan como datos no confiables.

## Requisitos

- Node.js 22.18 o superior
- Sin dependencias externas (`fetch` y `node --test` nativos)

## Uso

    npm test
    npm run run
    npm run report

`npm run run` es una ejecución única, pensada para cron o GitHub Actions cada 30 minutos. No deja un proceso permanente.

## Carteras

Cuatro carteras independientes, cada una con 1.000 USD, máximo 5% por posición y máximo 5 posiciones abiertas:

- `momentum`: breakout con aceleración de volumen
- `pullback`: retroceso acotado dentro de tendencia alcista
- `buy_pressure`: presión compradora reciente con liquidez estable
- `control`: selección aleatoria determinista sobre la misma lista filtrada, con el mismo tamaño, salidas y costos

## Datos de mercado

- **DexScreener**: fuente canónica de edad del pool, liquidez, volumen 24 h, precio y transacciones
- **GeckoTerminal API v2**: velas de 1 minuto para gestionar salidas
- **Jupiter lite quote**: impacto de precio al abrir, sin API key; si falla, slippage conservador por liquidez

Nunca se inventan precios. Si falta un dato, se registra y se aplica la regla conservadora.

## Salidas

- Stop loss: -18%
- Take profit: +40%
- Tiempo máximo: 24 horas
- Si una vela toca stop y target, cuenta como stop
- Se descarta siempre la vela del minuto en curso
- Colapso de liquidez o datos faltantes: salida al peor precio razonable, incluso -100%

## Resultados

`npm run report` escribe `RESULTS.md`. Si no hay trades cerrados, las métricas dicen `sin datos`. Si hay ganancias y cero pérdidas, el profit factor dice `sin pérdidas`. Con menos de 100 trades cerrados aparece una advertencia de muestra insuficiente.

No es asesoramiento financiero.
