# Support Ticket Parser (`parse_ticket`)

A TypeScript implementation for parsing and validating raw support-ticket JSON responses returned by Claude, without external dependencies or API calls.

## How to Run

From the repository root:

```powershell
node "24-12-2026/parseTicket.test.ts"
```

Optional strict TypeScript type-check:

```powershell
tsc --noEmit --target es2022 --module nodenext --moduleResolution nodenext --allowImportingTsExtensions --strict "24-12-2026/parseTicket.ts" "24-12-2026/parseTicket.test.ts"
```
