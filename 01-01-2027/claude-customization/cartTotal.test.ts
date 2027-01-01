import { cartTotal, type CartResult } from "./cartTotal.ts";

let failures = 0;

function check(name: string, actual: CartResult, expected: CartResult): void {
  const pass = JSON.stringify(actual) === JSON.stringify(expected);
  if (!pass) failures++;
  console.log(`${pass ? "PASS" : "FAIL"} ${name}`);
  if (!pass) console.log("  expected:", expected, "\n  actual:  ", actual);
}

const items = [
  { sku: "SHP-0001", priceCents: 1999, quantity: 2 },
  { sku: "SHP-0002", priceCents: 500, quantity: 1 },
];

check("no discount", cartTotal(items), { ok: true, subtotalCents: 4498, discountCents: 0, totalCents: 4498 });
check("10% discount rounds to cent", cartTotal(items, 10), { ok: true, subtotalCents: 4498, discountCents: 450, totalCents: 4048 });
check("100% discount", cartTotal(items, 100), { ok: true, subtotalCents: 4498, discountCents: 4498, totalCents: 0 });
check("empty cart", cartTotal([]), { ok: false, code: "INVALID_INPUT", message: "items must be a non-empty array" });
check("discount over 100", cartTotal(items, 150), { ok: false, code: "INVALID_INPUT", message: "discountPercent must be a number from 0 to 100" });
check("blank sku", cartTotal([{ sku: "  ", priceCents: 100, quantity: 1 }]), { ok: false, code: "INVALID_INPUT", message: "item 0: sku must be a non-blank string" });
check("fractional price", cartTotal([{ sku: "A", priceCents: 1.5, quantity: 1 }]), { ok: false, code: "INVALID_INPUT", message: "item 0: priceCents must be a whole number >= 0" });
check("zero quantity", cartTotal([{ sku: "A", priceCents: 100, quantity: 0 }]), { ok: false, code: "INVALID_INPUT", message: "item 0: quantity must be a whole number >= 1" });
check("null item", cartTotal([null]), { ok: false, code: "INVALID_INPUT", message: "item 0 must be an object" });

// Throwing (rather than setting process.exitCode) gives a non-zero exit without needing @types/node.
if (failures > 0) throw new Error(`${failures} test(s) failed.`);
console.log("\nAll tests passed.");
