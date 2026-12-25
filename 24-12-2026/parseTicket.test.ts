import { parse_ticket, type ParseTicketResult } from "./parseTicket.ts";

interface TestCase {
  name: string;
  input: string;
  expected: ParseTicketResult;
}

function isDeepEqual(a: unknown, b: unknown): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

const taskCases: TestCase[] = [
  {
    name: "Case 1: Missing customer field",
    input: `{"category":"technical","priority":"high","summary":"Website down for our branch"}`,
    expected: { ok: false, errors: ["MISSING:customer"] },
  },
  {
    name: "Case 2: Surrounding text with invalid category enum",
    input: `Sure! Here is the ticket: {"category":"refund","priority":"low","customer":"Asha Iyer","summary":"Asked about refund timeline"}`,
    expected: { ok: false, errors: ["ENUM:category"] },
  },
  {
    name: "Case 3: Invalid priority enum",
    input: `{"category":"billing","priority":"urgent","customer":"Vikram Singh","summary":"Refund not received"}`,
    expected: { ok: false, errors: ["ENUM:priority"] },
  },
  {
    name: "Case 4: Valid ticket JSON",
    input: `{"category":"technical","priority":"low","customer":"Karan Shah","summary":"App logs out after the latest update"}`,
    expected: {
      ok: true,
      ticket: {
        category: "technical",
        priority: "low",
        customer: "Karan Shah",
        summary: "App logs out after the latest update",
      },
    },
  },
  {
    name: "Case 5: Valid JSON wrapped in Markdown json code fences",
    input: "```json\n{\"category\":\"billing\",\"priority\":\"high\",\"customer\":\"Asha Iyer\",\"summary\":\"Charged twice for the December invoice\"}\n```",
    expected: {
      ok: true,
      ticket: {
        category: "billing",
        priority: "high",
        customer: "Asha Iyer",
        summary: "Charged twice for the December invoice",
      },
    },
  },
  {
    name: "Case 6: Incomplete JSON (missing closing brace)",
    input: `{"category":"account","priority":"medium","customer":"Neha Joshi","summary":"Cannot reset password"`,
    expected: { ok: false, errors: ["INVALID_JSON"] },
  },
  {
    name: "Case 7: Wrong type for priority",
    input: `{"category":"other","priority":2,"customer":"Rohan Gupta","summary":"Wants a call back"}`,
    expected: { ok: false, errors: ["TYPE:priority"] },
  },
];

const additionalCases: TestCase[] = [
  {
    name: "Additional 1: Empty customer",
    input: `{"category":"account","priority":"medium","customer":"   ","summary":"Unable to update email"}`,
    expected: { ok: false, errors: ["EMPTY:customer"] },
  },
  {
    name: "Additional 2: Missing multiple fields",
    input: `{"category":"billing"}`,
    expected: {
      ok: false,
      errors: ["MISSING:priority", "MISSING:customer", "MISSING:summary"],
    },
  },
  {
    name: "Additional 3: Invalid enum values for both category and priority",
    input: `{"category":"sales","priority":"critical","customer":"Meera Nair","summary":"Pricing inquiry"}`,
    expected: { ok: false, errors: ["ENUM:category", "ENUM:priority"] },
  },
  {
    name: "Additional 4: Incorrect data types",
    input: `{"category":123,"priority":true,"customer":["Asha"],"summary":{"text":"Help"}}`,
    expected: {
      ok: false,
      errors: ["TYPE:category", "TYPE:priority", "TYPE:customer", "TYPE:summary"],
    },
  },
  {
    name: "Additional 5: Summary exceeding 200 characters",
    input: JSON.stringify({
      category: "technical",
      priority: "high",
      customer: "Dev Patel",
      summary: "x".repeat(201),
    }),
    expected: { ok: false, errors: ["MAX_LENGTH:summary"] },
  },
  {
    name: "Additional 6: Multiple validation errors combined",
    input: JSON.stringify({
      category: "unknown",
      priority: 1,
      customer: "",
      summary: "a".repeat(205),
    }),
    expected: {
      ok: false,
      errors: [
        "ENUM:category",
        "TYPE:priority",
        "EMPTY:customer",
        "MAX_LENGTH:summary",
      ],
    },
  },
];

const allCases = [...taskCases, ...additionalCases];
let passed = 0;

for (const testCase of allCases) {
  const actual = parse_ticket(testCase.input);
  const ok = isDeepEqual(actual, testCase.expected);

  if (ok) {
    passed++;
    console.log(`[PASS] ${testCase.name}`);
  } else {
    console.log(`[FAIL] ${testCase.name}`);
    console.log(`  Expected: ${JSON.stringify(testCase.expected)}`);
  }
  console.log(`  Output:   ${JSON.stringify(actual)}`);
}

console.log(`\nSummary: ${passed}/${allCases.length} tests passed.`);

if (passed !== allCases.length) {
  throw new Error("Some tests failed.");
}
