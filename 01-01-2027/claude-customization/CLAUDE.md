# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Context

This folder (`01-01-2027/claude-customization/`) is one day's task inside the `claude-certification` repo, which holds daily/weekly Claude Certification practice tasks, one folder per date (`DD-MM-YYYY/`). Each dated folder is self-contained. There is no shared build system, root `package.json`, or shared dependencies. Don't change sibling date folders unless asked.

The folder was empty when this file was written. Update the sections below once the task's code exists.

## Conventions used by sibling tasks

- **Language:** TypeScript run directly with Node's native type stripping (no build step, no `ts-node`). Imports use explicit `.ts` extensions (`import { x } from "./file.ts"`).
- **Tests:** plain runnable scripts named `<name>.test.ts`, not a test framework. Run one from the repo root:
  ```powershell
  node "01-01-2027/claude-customization/<name>.test.ts"
  ```
- **Optional strict type-check** (same flags as earlier tasks):
  ```powershell
  tsc --noEmit --target es2022 --module nodenext --moduleResolution nodenext --allowImportingTsExtensions --strict <files...>
  ```
- **Node packages:** a task that needs dependencies (e.g. the MCP server in `30-12-2026/`) gets its own `package.json` with `"type": "module"` inside the dated folder.
- **Per-task README.md** usually contains: a description, tools or inputs, validation rules, error codes, "How to Run" (paths relative to the repo root), and the given test cases with their outputs in order. Some tasks also record results in `test-results.md`.
- **Commits:** messages follow the pattern `DD-MM-YYYY - Practical task`.

## Working rules for this lab

- **Scope:** Only create or modify files inside `01-01-2027/claude-customization/`. Never edit sibling date folders, the repo root `README.md`, or `LICENSE`.
- **Self-contained tasks:** Each task must run on its own. Don't import from other date folders, and don't rely on global installs beyond Node and `tsc`.
- **Simple, clean code:** Prefer small, single-purpose functions and clear names over clever abstractions. Don't add dependencies, layers, or configuration the task doesn't need.
- **TypeScript practices:** Code must pass the strict type-check above. Use explicit types for exported functions and data shapes, and prefer `unknown` plus narrowing over `any`. Use `const`/`readonly` where values don't change, and handle errors explicitly instead of swallowing them.
- **Comments:** Explain *why* (intent, edge cases, non-obvious rules), not *what* the code already says. Keep comments short and current.
- **Verify before done:** Before calling a task complete, run its `.test.ts` script and the strict `tsc --noEmit` check, and confirm the output matches the expected results. If anything fails or wasn't run, say so.
- **Responses:** Keep explanations short: what changed, how to run it, and the result.

## Environment

Windows, with PowerShell as the primary shell. The repo path contains spaces, so always quote paths.
