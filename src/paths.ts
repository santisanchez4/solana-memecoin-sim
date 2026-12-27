import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export function dataDir(): string {
  return process.env.SIM_DATA_DIR || join(ROOT, "data");
}

export function rulesPath(): string {
  return process.env.SIM_RULES_PATH || join(ROOT, "config", "rules.json");
}

export function resultsPath(): string {
  return process.env.SIM_RESULTS_PATH || join(ROOT, "RESULTS.md");
}

export function ensureDataDirs(dir = dataDir()): void {
  mkdirSync(join(dir, "snapshots"), { recursive: true });
}
