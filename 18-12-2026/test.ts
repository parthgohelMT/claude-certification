import { callWithRetry, processStream, type ApiClient, type StreamEvent } from "./solution.ts";

const events: StreamEvent[] = [
  { type: "message_start", message: { id: "msg_829", content: [], usage: { input_tokens: 40, output_tokens: 1 } } },
  { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
  { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "Looking up the " } },
  { type: "ping" },
  { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "latest status." } },
  { type: "content_block_stop", index: 0 },
  { type: "content_block_start", index: 1, content_block: { type: "tool_use", id: "toolu_41667", name: "get_shipment", input: {} } },
  { type: "content_block_delta", index: 1, delta: { type: "input_json_delta", partial_json: "{\"awb" } },
  { type: "content_block_delta", index: 1, delta: { type: "input_json_delta", partial_json: "\": \"AWB134\"}" } },
  { type: "content_block_stop", index: 1 },
  { type: "message_delta", delta: { stop_reason: "tool_use", stop_sequence: null }, usage: { output_tokens: 47 } },
  { type: "message_stop" },
];

async function testRetry500ThenSuccess(): Promise<void> {
  let attempts = 0;
  const fakeClient: ApiClient<{ prompt: string }, { ok: boolean; attempts: number }> = {
    create() {
      attempts++;
      if (attempts <= 3) {
        throw { status: 500, message: "Internal Server Error" };
      }
      return { ok: true, attempts };
    },
  };

  const result = await callWithRetry(fakeClient, { prompt: "hello" });
  if (attempts !== 4 || !result.ok || result.attempts !== 4) {
    throw new Error(`Expected 4 attempts and success, got attempts=${attempts}`);
  }
  console.log("Test 1 passed: 500 retried 3 times and succeeded on attempt 4", result);
}

async function testNoRetryOn401(): Promise<void> {
  let attempts = 0;
  const fakeClient: ApiClient<{ prompt: string }, unknown> = {
    create() {
      attempts++;
      throw { status: 401, message: "Unauthorized" };
    },
  };

  let caughtStatus: number | undefined;
  try {
    await callWithRetry(fakeClient, { prompt: "hello" });
    throw new Error("Expected callWithRetry to throw on 401");
  } catch (err) {
    caughtStatus = (err as { status?: number }).status;
  }

  if (attempts !== 1 || caughtStatus !== 401) {
    throw new Error(`Expected 1 attempt and status 401, got attempts=${attempts}, status=${caughtStatus}`);
  }
  console.log("Test 2 passed: 401 error thrown immediately after 1 attempt");
}

async function main(): Promise<void> {
  const streamOutput = processStream(events);
  console.log("processStream output:");
  console.log(JSON.stringify(streamOutput, null, 2));

  await testRetry500ThenSuccess();
  await testNoRetryOn401();
}

main();
