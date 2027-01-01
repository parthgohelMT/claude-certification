// Simple calculator demo. Division returns a structured result instead of throwing,
// so callers must handle the divide-by-zero case explicitly.

export type DivideResult =
  | { readonly ok: true; readonly value: number }
  | { readonly ok: false; readonly code: "DIVISION_BY_ZERO"; readonly message: string };

export function add(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}

export function multiply(a: number, b: number): number {
  return a * b;
}

export function divide(a: number, b: number): DivideResult {
  // JavaScript would return Infinity or NaN here, which hides the mistake.
  // Both 0 and -0 are caught, because -0 === 0.
  if (b === 0) {
    return { ok: false, code: "DIVISION_BY_ZERO", message: "Cannot divide by zero" };
  }
  return { ok: true, value: a / b };
}
