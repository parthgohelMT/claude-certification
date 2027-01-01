---
description: Review lab code for bugs, TypeScript practices, and error handling
argument-hint: "[file or folder, default: whole lab]"
allowed-tools: Read, Grep, Glob, Bash(node:*), Bash(tsc:*)
---

Review the code in this lab folder (`01-01-2027/claude-customization/`). Stay read-only: do not edit any files, and do not look outside this folder.

Target: $ARGUMENTS
(If no target is given, review every `.ts` file in the lab folder.)

Check the following, in order:

1. **Bugs:** logic errors, wrong edge-case handling (empty, blank, zero, negative, missing fields), off-by-one errors, and incorrect return values compared with the task's README or test cases.
2. **TypeScript practices:** `any` where `unknown` plus narrowing would fit, missing types on exported functions and data shapes, mutable values that should be `const`/`readonly`, and imports missing the `.ts` extension.
3. **Error handling:** errors that are swallowed, thrown where the task expects a structured result, inputs that aren't validated, or unclear error messages.
4. **Simple improvements:** only small, concrete changes that make the code clearer or simpler. No large refactors or new dependencies.

If a `.test.ts` file exists, run it with `node` from the repo root. Also run the strict type-check from CLAUDE.md on the reviewed files, and report the results.

Reply with a short summary in this format:

**Verdict:** one line (e.g. "Looks good", "Minor issues", "Has bugs")

**Bugs**
- `file.ts:line`: issue → fix

**TypeScript**
- `file.ts:line`: issue → fix

**Error handling**
- `file.ts:line`: issue → fix

**Suggestions**
- short, concrete improvement

**Checks run:** test and tsc results, or "not run" and the reason.

Write "None" for an empty section. Keep the whole review under about 25 lines.
