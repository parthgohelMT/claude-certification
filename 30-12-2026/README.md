# MCP Math Server

## Lab Objective

Build a custom MCP (Model Context Protocol) server with two tools and connect it to Claude Code.

## Technologies Used

- Node.js
- MCP SDK
- Zod
- Claude Code

## Available Tools

| Tool | Description |
|---|---|
| add_numbers | Adds two numbers |
| multiply_numbers | Multiplies two numbers |

## Project Structure

```text
mcp-math-server/
├── server.js
├── package.json
├── package-lock.json
├── README.md
└── screenshots/
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Connect MCP Server to Claude Code

From the Claude certification project directory, run:

```bash
claude mcp add --transport stdio --scope local math-server -- node ./30-12-2026/mcp-math-server/server.js
```

### 3. Verify Server Connection

```bash
claude mcp list
```

Expected status:

```text
math-server: Connected
```

### 4. Start Claude Code

```bash
claude
```

## Testing

### Test 1: Addition

**Prompt:**

Use the math-server MCP tool to add 25 and 35.

**Actual Output:**

The math-server MCP tool add_numbers returned 60 when adding 25 and 35.

**Status:** Passed

### Test 2: Multiplication

**Prompt:**

Use the math-server MCP tool to multiply 12 and 5.

**Actual Output:**

The math-server MCP tool multiply_numbers returned 60 for 12 × 5.

**Status:** Passed

## Learning Outcomes

- Created a custom MCP server using Node.js.
- Defined tools with input validation using Zod.
- Used STDIO transport for communication.
- Connected the MCP server to Claude Code.
- Successfully executed both tools through natural language prompts.

## Lab Status

Completed successfully.