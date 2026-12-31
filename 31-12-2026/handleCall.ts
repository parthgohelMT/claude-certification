export interface Product {
  sku: string;
  name: string;
  category: string;
  price: number;
  in_stock: boolean;
  internal_cost: number;
  supplier_id: string;
}

export interface ToolCall {
  name: string;
  arguments?: Record<string, unknown>;
}

export interface SearchProductsResult {
  total: number;
  returned: number;
  items: Array<{ sku: string; name: string; price: number }>;
  hint?: string;
}

export interface GetProductResult {
  sku: string;
  name: string;
  price: number;
  in_stock: boolean;
}

export interface ToolErrorResult {
  isError: true;
  code: "UNKNOWN_TOOL" | "INVALID_INPUT" | "NOT_FOUND";
  message: string;
  next_step: string;
}

export type ToolResult = SearchProductsResult | GetProductResult | ToolErrorResult;

const SKU_PATTERN = /^[A-Z]{3}-\d{4}$/;

function makeError(
  code: ToolErrorResult["code"],
  message: string,
  next_step: string
): ToolErrorResult {
  return { isError: true, code, message, next_step };
}

function handleSearchProducts(
  args: Record<string, unknown>,
  products: Product[]
): SearchProductsResult | ToolErrorResult {
  const { query, limit } = args;

  if (typeof query !== "string" || query.trim().length === 0) {
    return makeError(
      "INVALID_INPUT",
      "Parameter 'query' is required and must be a non-blank string.",
      "Call search_products with a non-empty 'query' string (e.g. 'desk')."
    );
  }

  let resolvedLimit = 3;
  if (limit !== undefined) {
    if (typeof limit !== "number" || !Number.isInteger(limit) || limit < 1 || limit > 5) {
      return makeError(
        "INVALID_INPUT",
        "Parameter 'limit' must be a whole number from 1 to 5 (default is 3).",
        "Retry search_products with an integer 'limit' between 1 and 5, or omit 'limit'."
      );
    }
    resolvedLimit = limit;
  }

  const term = query.trim().toLowerCase();
  const matches = products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
    )
    .sort((a, b) => a.price - b.price);

  const items = matches.slice(0, resolvedLimit).map((p) => ({
    sku: p.sku,
    name: p.name,
    price: p.price,
  }));

  const result: SearchProductsResult = {
    total: matches.length,
    returned: items.length,
    items,
  };

  if (matches.length > items.length) {
    result.hint =
      items.length < 5
        ? `Showing ${items.length} of ${matches.length} matches. Increase 'limit' (up to 5) or refine 'query' to see more.`
        : `Showing ${items.length} of ${matches.length} matches. Refine 'query' to narrow down the results.`;
  }

  return result;
}

function handleGetProduct(
  args: Record<string, unknown>,
  products: Product[]
): GetProductResult | ToolErrorResult {
  const { sku } = args;

  if (typeof sku !== "string" || !SKU_PATTERN.test(sku)) {
    return makeError(
      "INVALID_INPUT",
      "Parameter 'sku' is required and must be 3 uppercase letters, a dash, and 4 digits (e.g. 'SHP-4919').",
      "Call get_product with a valid uppercase SKU matching AAA-0000."
    );
  }

  const product = products.find((p) => p.sku === sku);
  if (!product) {
    return makeError(
      "NOT_FOUND",
      `No product found with SKU '${sku}'. Verify the SKU is correct.`,
      "Use search_products to find available products and their SKUs."
    );
  }

  return {
    sku: product.sku,
    name: product.name,
    price: product.price,
    in_stock: product.in_stock,
  };
}

export function handle_call(call: ToolCall, products: Product[]): ToolResult {
  if (!call || typeof call !== "object" || typeof call.name !== "string") {
    return makeError(
      "INVALID_INPUT",
      "Tool call must be an object with a string 'name'.",
      "Provide a valid tool call object with 'name' and 'arguments'."
    );
  }

  if (call.name !== "search_products" && call.name !== "get_product") {
    return makeError(
      "UNKNOWN_TOOL",
      `Unknown tool '${call.name}'. Supported tools are 'search_products' and 'get_product'.`,
      "Call either 'search_products' or 'get_product'."
    );
  }

  const args = call.arguments;
  if (!args || typeof args !== "object" || Array.isArray(args)) {
    return makeError(
      "INVALID_INPUT",
      `Tool '${call.name}' requires an 'arguments' object.`,
      `Pass a valid 'arguments' object to '${call.name}'.`
    );
  }

  const safeProducts = Array.isArray(products) ? products : [];

  if (call.name === "search_products") {
    return handleSearchProducts(args, safeProducts);
  }

  return handleGetProduct(args, safeProducts);
}
