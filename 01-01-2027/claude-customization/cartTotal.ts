// Sample lab task: compute a cart total in cents with an optional percentage discount.
// Errors are returned as structured results instead of thrown, matching earlier tasks.

export interface CartItem {
  readonly sku: string;
  readonly priceCents: number;
  readonly quantity: number;
}

export type CartResult =
  | { readonly ok: true; readonly subtotalCents: number; readonly discountCents: number; readonly totalCents: number }
  | { readonly ok: false; readonly code: "INVALID_INPUT"; readonly message: string };

function invalid(message: string): CartResult {
  return { ok: false, code: "INVALID_INPUT", message };
}

// Whole, non-negative numbers only: prices are stored in cents to avoid float rounding.
function isNonNegativeInt(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

export function cartTotal(items: unknown, discountPercent: unknown = 0): CartResult {
  if (!Array.isArray(items) || items.length === 0) {
    return invalid("items must be a non-empty array");
  }
  if (typeof discountPercent !== "number" || !Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) {
    return invalid("discountPercent must be a number from 0 to 100");
  }

  let subtotalCents = 0;
  for (const [index, item] of items.entries()) {
    if (typeof item !== "object" || item === null) {
      return invalid(`item ${index} must be an object`);
    }
    const { sku, priceCents, quantity } = item as Record<string, unknown>;
    if (typeof sku !== "string" || sku.trim() === "") {
      return invalid(`item ${index}: sku must be a non-blank string`);
    }
    if (!isNonNegativeInt(priceCents)) {
      return invalid(`item ${index}: priceCents must be a whole number >= 0`);
    }
    // A zero quantity line is almost certainly a mistake, so require at least 1.
    if (!isNonNegativeInt(quantity) || quantity < 1) {
      return invalid(`item ${index}: quantity must be a whole number >= 1`);
    }
    subtotalCents += priceCents * quantity;
  }

  // Round the discount to the nearest cent so the total stays a whole number.
  const discountCents = Math.round((subtotalCents * discountPercent) / 100);
  return { ok: true, subtotalCents, discountCents, totalCents: subtotalCents - discountCents };
}
