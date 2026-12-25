export type TicketCategory = "billing" | "technical" | "account" | "other";
export type TicketPriority = "low" | "medium" | "high";

export interface Ticket {
  category: TicketCategory;
  priority: TicketPriority;
  customer: string;
  summary: string;
}

export type ParseTicketResult =
  | { ok: true; ticket: Ticket }
  | { ok: false; errors: string[] };

const VALID_CATEGORIES: readonly TicketCategory[] = [
  "billing",
  "technical",
  "account",
  "other",
];

const VALID_PRIORITIES: readonly TicketPriority[] = ["low", "medium", "high"];
const MAX_SUMMARY_LENGTH = 200;

function stripMarkdownFences(raw: string): string {
  return raw.replace(/```(?:json)?/gi, "").trim();
}

function extractFirstJsonObject(text: string): string | null {
  const start = text.indexOf("{");
  if (start === -1) {
    return null;
  }

  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = start; i < text.length; i++) {
    const ch = text[i];

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
    } else if (ch === "{") {
      depth++;
    } else if (ch === "}") {
      depth--;
      if (depth === 0) {
        return text.slice(start, i + 1);
      }
    }
  }

  return null;
}

export function parse_ticket(raw: string): ParseTicketResult {
  if (typeof raw !== "string") {
    return { ok: false, errors: ["INVALID_JSON"] };
  }

  const cleaned = stripMarkdownFences(raw);
  const jsonText = extractFirstJsonObject(cleaned);

  if (!jsonText) {
    return { ok: false, errors: ["INVALID_JSON"] };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { ok: false, errors: ["INVALID_JSON"] };
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return { ok: false, errors: ["INVALID_JSON"] };
  }

  const data = parsed as Record<string, unknown>;
  const errors: string[] = [];

  const requiredFields = ["category", "priority", "customer", "summary"] as const;
  for (const field of requiredFields) {
    const value = data[field];

    if (value === undefined || value === null) {
      errors.push(`MISSING:${field}`);
      continue;
    }

    if (typeof value !== "string") {
      errors.push(`TYPE:${field}`);
      continue;
    }

    if (
      field === "category" &&
      !VALID_CATEGORIES.includes(value as TicketCategory)
    ) {
      errors.push("ENUM:category");
    } else if (
      field === "priority" &&
      !VALID_PRIORITIES.includes(value as TicketPriority)
    ) {
      errors.push("ENUM:priority");
    } else if (field === "customer" && value.trim().length === 0) {
      errors.push("EMPTY:customer");
    } else if (field === "summary" && value.length > MAX_SUMMARY_LENGTH) {
      errors.push("MAX_LENGTH:summary");
    }
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    ticket: {
      category: data.category as TicketCategory,
      priority: data.priority as TicketPriority,
      customer: data.customer as string,
      summary: data.summary as string,
    },
  };
}
