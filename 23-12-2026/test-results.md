# Day 12 – Structured Output Testing

## Task
Extract support ticket information using a JSON schema in Claude.ai and validate the output using a defensive TypeScript parser.

## Claude.ai Testing

| Test | Category | Priority | Customer |
|---|---|---|---|
| Duplicate payment | billing | high | Rahul |
| Dashboard crash | technical | medium | null |
| Duplicate payment | billing | high | Parth |
| Dark mode request | other | low | Amit |
| Extra invoice charge | billing | low | null |
| Password reset | account | high | Priya |

## Parser Testing

| Test case | Actual result | Status |
|---|---|---|
| Valid JSON | success: true | Pass |
| Invalid JSON | Invalid JSON | Pass |
| Missing required keys | Invalid customer | Pass |
| Wrong data type | Invalid customer | Pass |
| Invalid enum | Invalid category | Pass |
| Empty response | Invalid JSON | Pass |

## Key Learnings

- JSON schemas define the expected output structure.
- Missing customer names should return null instead of guessed information.
- TypeScript validation catches invalid JSON, missing fields, incorrect types and invalid enum values.
- Defensive parsing prevents invalid data from reaching the frontend.

## Improvement

Add a separate error message for missing required fields.