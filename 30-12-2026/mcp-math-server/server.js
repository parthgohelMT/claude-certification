import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

const server = new McpServer({
  name: "math-server",
  version: "1.0.0"
});

server.registerTool(
  "add_numbers",
  {
    description: "Add two numbers",
    inputSchema: {
      a: z.number(),
      b: z.number()
    }
  },
  async ({ a, b }) => {
    const result = a + b;

    return {
      content: [
        {
          type: "text",
          text: `Sum: ${result}`
        }
      ]
    };
  }
);

server.registerTool(
  "multiply_numbers",
  {
    description: "Multiply two numbers",
    inputSchema: {
      a: z.number(),
      b: z.number()
    }
  },
  async ({ a, b }) => {
    const result = a * b;

    return {
      content: [
        {
          type: "text",
          text: `Product: ${result}`
        }
      ]
    };
  }
);

const transport = new StdioServerTransport();

await server.connect(transport);