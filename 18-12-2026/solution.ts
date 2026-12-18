export type StreamEvent = {
  type: string;
  index?: number;
  message?: {
    id?: string;
    content?: unknown[];
    usage?: {
      input_tokens?: number;
      output_tokens?: number;
    };
  };
  content_block?: {
    type: string;
    id?: string;
    name?: string;
    text?: string;
    input?: Record<string, unknown>;
  };
  delta?: {
    type?: string;
    text?: string;
    partial_json?: string;
    stop_reason?: string | null;
    stop_sequence?: string | null;
  };
  usage?: {
    output_tokens?: number;
  };
  error?: {
    type?: string;
    message?: string;
  };
};

export type ToolCall = {
  id: string;
  name: string;
  input: Record<string, unknown>;
};

export type StreamResult = {
  text: string;
  tool_calls: ToolCall[];
  stop_reason: string | null;
  output_tokens: number;
};

export type ApiClient<TRequest = unknown, TResponse = unknown> = {
  create: (request: TRequest) => Promise<TResponse> | TResponse;
};

export type ApiError = {
  status?: number;
  statusCode?: number;
  retry_after?: number;
  message?: string;
};

export function processStream(events: StreamEvent[]): StreamResult {
  let text = "";
  const tool_calls: ToolCall[] = [];
  let stop_reason: string | null = null;
  let output_tokens = 0;

  const activeTools: Record<number, { id: string; name: string; chunks: string[] }> = {};

  for (const event of events) {
    if (event.type === "ping") {
      continue;
    }

    if (event.type === "error") {
      const errorType = event.error?.type ?? "unknown_error";
      throw new Error(`Stream error: ${errorType}`);
    }

    if (event.type === "message_start") {
      if (event.message?.usage?.output_tokens !== undefined) {
        output_tokens = event.message.usage.output_tokens;
      }
      continue;
    }

    if (event.type === "content_block_start" && event.index !== undefined) {
      if (event.content_block?.type === "tool_use") {
        activeTools[event.index] = {
          id: event.content_block.id ?? "",
          name: event.content_block.name ?? "",
          chunks: [],
        };
      }
      continue;
    }

    if (event.type === "content_block_delta") {
      if (event.delta?.type === "text_delta" && event.delta.text) {
        text += event.delta.text;
      } else if (
        event.delta?.type === "input_json_delta" &&
        event.index !== undefined &&
        activeTools[event.index]
      ) {
        activeTools[event.index].chunks.push(event.delta.partial_json ?? "");
      }
      continue;
    }

    if (event.type === "content_block_stop" && event.index !== undefined) {
      const tool = activeTools[event.index];
      if (tool) {
        const rawJson = tool.chunks.join("");
        const input = rawJson ? (JSON.parse(rawJson) as Record<string, unknown>) : {};
        tool_calls.push({
          id: tool.id,
          name: tool.name,
          input,
        });
        delete activeTools[event.index];
      }
      continue;
    }

    if (event.type === "message_delta") {
      if (event.delta?.stop_reason !== undefined) {
        stop_reason = event.delta.stop_reason;
      }
      if (event.usage?.output_tokens !== undefined) {
        output_tokens = event.usage.output_tokens;
      }
    }
  }

  return { text, tool_calls, stop_reason, output_tokens };
}

const RETRYABLE_STATUSES = new Set([429, 500, 529]);

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function callWithRetry<TRequest, TResponse>(
  client: ApiClient<TRequest, TResponse>,
  request: TRequest,
  maxRetries = 3
): Promise<TResponse> {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await client.create(request);
    } catch (err) {
      const apiError = err as ApiError;
      const status = apiError?.status ?? apiError?.statusCode;

      if (attempt === maxRetries || status === undefined || !RETRYABLE_STATUSES.has(status)) {
        throw err;
      }

      const delayMs =
        typeof apiError.retry_after === "number"
          ? apiError.retry_after * 1000
          : 100 * 2 ** attempt + Math.random() * 50;

      await sleep(delayMs);
    }
  }

  throw new Error("Unreachable");
}
