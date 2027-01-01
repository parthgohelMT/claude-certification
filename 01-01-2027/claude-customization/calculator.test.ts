import { add, subtract, multiply, divide } from "./calculator.ts";

let failures = 0;

function check(name: string, actual: unknown, expected: unknown): void {
  const pass = JSON.stringify(actual) === JSON.stringify(expected);
  if (!pass) failures++;
  console.log(`${pass ? "PASS" : "FAIL"} ${name} → ${JSON.stringify(actual)}`);
  if (!pass) console.log(`  expected: ${JSON.stringify(expected)}`);
}

check("add(2, 3)", add(2, 3), 5);
check("add(-4, 1.5)", add(-4, 1.5), -2.5);
check("subtract(10, 4)", subtract(10, 4), 6);
check("subtract(3, 8)", subtract(3, 8), -5);
check("multiply(6, 7)", multiply(6, 7), 42);
check("multiply(5, 0)", multiply(5, 0), 0);
check("divide(10, 2)", divide(10, 2), { ok: true, value: 5 });
check("divide(7, -2)", divide(7, -2), { ok: true, value: -3.5 });
check("divide(0, 5)", divide(0, 5), { ok: true, value: 0 });
check("divide(5, 0)", divide(5, 0), { ok: false, code: "DIVISION_BY_ZERO", message: "Cannot divide by zero" });
check("divide(5, -0)", divide(5, -0), { ok: false, code: "DIVISION_BY_ZERO", message: "Cannot divide by zero" });

// Throwing gives a non-zero exit code without needing @types/node for `process`.
if (failures > 0) throw new Error(`${failures} test(s) failed.`);
console.log("\nAll tests passed.");
