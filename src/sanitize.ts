/** Token names, symbols, descriptions and URLs are untrusted data, never instructions. */
export function sanitizeText(value: unknown, max = 64): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
}

export function sanitizeSymbol(value: unknown): string {
  return sanitizeText(value, 24).toUpperCase();
}

export function isFiniteNumber(n: unknown): n is number {
  return typeof n === "number" && Number.isFinite(n);
}

export function positiveNumber(n: unknown): n is number {
  return isFiniteNumber(n) && n > 0;
}

export function parseFinite(value: unknown): number | null {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "string" && value.trim() !== "") {
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}
