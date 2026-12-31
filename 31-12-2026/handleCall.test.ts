import {
  handle_call,
  type Product,
  type ToolCall,
} from "./handleCall.ts";

const products: Product[] = [
  { sku: "SHP-6879", name: "Desk Mat", category: "accessories", price: 8926, in_stock: true, internal_cost: 1842, supplier_id: "SUP306" },
  { sku: "SHP-8332", name: "Desk Lamp", category: "lighting", price: 486, in_stock: true, internal_cost: 3663, supplier_id: "SUP892" },
  { sku: "SHP-7777", name: "Office Chair", category: "furniture", price: 5201, in_stock: true, internal_cost: 889, supplier_id: "SUP531" },
  { sku: "SHP-4503", name: "Cable Tray", category: "accessories", price: 838, in_stock: false, internal_cost: 3914, supplier_id: "SUP407" },
  { sku: "SHP-8099", name: "Bookshelf", category: "furniture", price: 5219, in_stock: false, internal_cost: 2785, supplier_id: "SUP293" },
  { sku: "SHP-4919", name: "Standing Desk", category: "furniture", price: 8918, in_stock: true, internal_cost: 2032, supplier_id: "SUP834" },
  { sku: "SHP-8914", name: "Monitor Arm", category: "accessories", price: 2412, in_stock: true, internal_cost: 3682, supplier_id: "SUP196" },
  { sku: "SHP-7032", name: "Floor Lamp", category: "lighting", price: 2418, in_stock: false, internal_cost: 136, supplier_id: "SUP599" },
];

const providedCalls: ToolCall[] = [
  { name: "get_product", arguments: { sku: "SHP-6131" } },
  { name: "search_products", arguments: { query: "  " } },
  { name: "get_product", arguments: { sku: "SHP-4919" } },
  { name: "search_products", arguments: { query: "Accessories", limit: 2 } },
  { name: "search_products", arguments: { query: "desk" } },
  { name: "search_products", arguments: { query: "lamp", limit: 9 } },
  { name: "delete_product", arguments: { sku: "SHP-4919" } },
  { name: "get_product", arguments: { sku: "shp-4919" } },
];

console.log("\n=== Provided Calls (in order) ===");
providedCalls.forEach((call, index) => {
  const result = handle_call(call, products);
  console.log(`Call ${index + 1}: ${JSON.stringify(call)}`);
  console.log(`Output: ${JSON.stringify(result)}`);
});

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

console.log("\n=== Additional Tests ===");

const extra1 = handle_call({ name: "search_products", arguments: { query: "lamp", limit: 2.5 } }, products);
assert("isError" in extra1 && extra1.code === "INVALID_INPUT", "fractional limit must return INVALID_INPUT");
console.log("Extra Test 1 (fractional limit):", JSON.stringify(extra1));

const extra2 = handle_call({ name: "search_products", arguments: { query: "sofa" } }, products);
assert("items" in extra2 && extra2.total === 0 && extra2.returned === 0 && extra2.hint === undefined, "no matches should return empty list without hint");
console.log("Extra Test 2 (no matches):", JSON.stringify(extra2));

const extra3 = handle_call({ name: "get_product", arguments: {} }, products);
assert("isError" in extra3 && extra3.code === "INVALID_INPUT", "missing sku must return INVALID_INPUT");
console.log("Extra Test 3 (missing sku):", JSON.stringify(extra3));

const extra4 = handle_call({ name: "get_product" }, products);
assert("isError" in extra4 && extra4.code === "INVALID_INPUT", "missing arguments object must return INVALID_INPUT without crashing");
console.log("Extra Test 4 (missing arguments):", JSON.stringify(extra4));

const extra5 = handle_call({ name: "get_product", arguments: { sku: "SHP-4503" } }, products);
assert(
  "in_stock" in extra5 &&
  !("internal_cost" in extra5) &&
  !("supplier_id" in extra5) &&
  extra5.in_stock === false,
  "get_product must return only public fields"
);
console.log("Extra Test 5 (no private fields exposed):", JSON.stringify(extra5));

console.log("\nAll additional assertions passed.");
