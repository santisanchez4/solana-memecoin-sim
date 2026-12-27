import { runSimulation } from "./engine.ts";

const result = await runSimulation();
console.log(JSON.stringify({ ok: true, ...result, skipped: result.skipped.length, notes: result.notes.length }, null, 2));
