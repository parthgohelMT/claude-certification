type SupportTicket = {
  category: "billing" | "technical" | "account" | "other";
  priority: "low" | "medium" | "high";
  customer: string | null;
  summary: string;
};

type ParseResult =
  | { success: true; data: SupportTicket }
  | { success: false; error: string };

function parseTicket(response: string): ParseResult {
  try {
    const data = JSON.parse(response);

    if (!data || typeof data !== "object") {
      return { success: false, error: "Invalid object" };
    }

    const categories = ["billing", "technical", "account", "other"];
    const priorities = ["low", "medium", "high"];

    if (!categories.includes(data.category)) {
      return { success: false, error: "Invalid category" };
    }

    if (!priorities.includes(data.priority)) {
      return { success: false, error: "Invalid priority" };
    }

    if (data.customer !== null && typeof data.customer !== "string") {
      return { success: false, error: "Invalid customer" };
    }

    if (typeof data.summary !== "string") {
      return { success: false, error: "Invalid summary" };
    }

    return { success: true, data };
  } catch {
    return { success: false, error: "Invalid JSON" };
  }
}

const response = `{
  "category": "billing",
  "priority": "high",
  "customer": null,
  "summary": "Payment deducted twice."
}`;

console.log(parseTicket(response));

const testCases = [
  {
    name: "Invalid JSON",
    input: '{"category": "billing", "priority": }'
  },
  {
    name: "Missing required keys",
    input: '{"category": "billing", "priority": "high"}'
  },
  {
    name: "Wrong data type",
    input: '{"category":"billing","priority":"high","customer":123,"summary":"Payment issue"}'
  },
  {
    name: "Invalid enum",
    input: '{"category":"payment","priority":"urgent","customer":"Rahul","summary":"Payment issue"}'
  },
  {
    name: "Empty response",
    input: ""
  }
];

testCases.forEach((test) => {
  console.log(`Test: ${test.name}`);
  console.log(parseTicket(test.input));
  console.log("--------------------");
});