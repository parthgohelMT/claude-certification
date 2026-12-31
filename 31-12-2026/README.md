# MCP-Style Product Server Handler

A lightweight TypeScript implementation of `handle_call(call, products)` for an MCP-style product server with two tools (`search_products` and `get_product`), input validation, and structured error responses—no API key or MCP SDK required.

## Tool Descriptions

- **`search_products`**: Search the product catalog by matching a keyword against product name or category (case-insensitive), sorted by lowest price first. Parameters: `query` (required, non-blank string), `limit` (optional whole number `1`–`5`, default `3`). Returns total count, returned count, matching items (`sku`, `name`, `price`), and a `hint` when more results exist.
- **`get_product`**: Look up a single product by its exact SKU (`3` uppercase letters, a dash, and `4` digits, e.g. `SHP-4919`). Parameters: `sku` (required string). Returns only `sku`, `name`, `price`, and `in_stock` (never `internal_cost` or `supplier_id`).

## Input & Validation Rules

- **`search_products(query, limit)`**
  - `query`: required non-blank string (`query.trim().length > 0`).
  - `limit`: optional whole number from `1` to `5` (defaults to `3`).
  - Matches `query` (case-insensitive) against `name` or `category`, sorted by `price` ascending.
  - Includes `hint` only when `total > returned`.
- **`get_product(sku)`**
  - `sku`: required string matching `/^[A-Z]{3}-\d{4}$/`.
  - Returns only `{ sku, name, price, in_stock }`.

## Error Codes

Errors never throw and always return `{ isError: true, code, message, next_step }`:

- `UNKNOWN_TOOL` — Tool name is not `search_products` or `get_product`.
- `INVALID_INPUT` — Malformed call/arguments or invalid `query`, `limit`, or `sku`.
- `NOT_FOUND` — Valid SKU format, but no matching product exists.

## How to Run

From the repository root:

```powershell
node "31-12-2026/handleCall.test.ts"
```

## Given Test Cases & Outputs (In Order)

1. `{"name":"get_product","arguments":{"sku":"SHP-6131"}}`
   ```json
   {"isError":true,"code":"NOT_FOUND","message":"No product found with SKU 'SHP-6131'. Verify the SKU is correct.","next_step":"Use search_products to find available products and their SKUs."}
   ```
2. `{"name":"search_products","arguments":{"query":"  "}}`
   ```json
   {"isError":true,"code":"INVALID_INPUT","message":"Parameter 'query' is required and must be a non-blank string.","next_step":"Call search_products with a non-empty 'query' string (e.g. 'desk')."}
   ```
3. `{"name":"get_product","arguments":{"sku":"SHP-4919"}}`
   ```json
   {"sku":"SHP-4919","name":"Standing Desk","price":8918,"in_stock":true}
   ```
4. `{"name":"search_products","arguments":{"query":"Accessories","limit":2}}`
   ```json
   {"total":3,"returned":2,"items":[{"sku":"SHP-4503","name":"Cable Tray","price":838},{"sku":"SHP-8914","name":"Monitor Arm","price":2412}],"hint":"Showing 2 of 3 matches. Increase 'limit' (up to 5) or refine 'query' to see more."}
   ```
5. `{"name":"search_products","arguments":{"query":"desk"}}`
   ```json
   {"total":3,"returned":3,"items":[{"sku":"SHP-8332","name":"Desk Lamp","price":486},{"sku":"SHP-4919","name":"Standing Desk","price":8918},{"sku":"SHP-6879","name":"Desk Mat","price":8926}]}
   ```
6. `{"name":"search_products","arguments":{"query":"lamp","limit":9}}`
   ```json
   {"isError":true,"code":"INVALID_INPUT","message":"Parameter 'limit' must be a whole number from 1 to 5 (default is 3).","next_step":"Retry search_products with an integer 'limit' between 1 and 5, or omit 'limit'."}
   ```
7. `{"name":"delete_product","arguments":{"sku":"SHP-4919"}}`
   ```json
   {"isError":true,"code":"UNKNOWN_TOOL","message":"Unknown tool 'delete_product'. Supported tools are 'search_products' and 'get_product'.","next_step":"Call either 'search_products' or 'get_product'."}
   ```
8. `{"name":"get_product","arguments":{"sku":"shp-4919"}}`
   ```json
   {"isError":true,"code":"INVALID_INPUT","message":"Parameter 'sku' is required and must be 3 uppercase letters, a dash, and 4 digits (e.g. 'SHP-4919').","next_step":"Call get_product with a valid uppercase SKU matching AAA-0000."}
   ```

## Additional Test Cases & Outputs

1. **Fractional `limit` (`{"name":"search_products","arguments":{"query":"lamp","limit":2.5}}`)**
   ```json
   {"isError":true,"code":"INVALID_INPUT","message":"Parameter 'limit' must be a whole number from 1 to 5 (default is 3).","next_step":"Retry search_products with an integer 'limit' between 1 and 5, or omit 'limit'."}
   ```
2. **No matching products (`{"name":"search_products","arguments":{"query":"sofa"}}`)**
   ```json
   {"total":0,"returned":0,"items":[]}
   ```
3. **Public fields only (`{"name":"get_product","arguments":{"sku":"SHP-4503"}}`)**
   ```json
   {"sku":"SHP-4503","name":"Cable Tray","price":838,"in_stock":false}
   ```
