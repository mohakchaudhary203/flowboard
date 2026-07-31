const MODEL = "claude-haiku-4-5-20251001"; // fast + cheap, good fit for short copy

const SYSTEM_PROMPT = `You write short, concrete task descriptions for a software team's issue tracker. Given a task title and the column it's in (e.g. Backlog, In Progress, Done), respond with ONLY a JSON object of this exact shape, nothing else — no markdown fences, no commentary:
{"description": "1-3 sentence description: what needs to be done and, where relevant, a hint at acceptance criteria. Concrete and specific, no filler."}`;

export interface DescriptionResult {
  description: string;
  source: "claude" | "local";
}

function localFallback(title: string, columnName: string): DescriptionResult {
  const context = columnName ? ` (${columnName})` : "";
  const description = `${title || "This task"}${context}. Add detail on scope, acceptance criteria, and any dependencies or blockers.`;
  return { description, source: "local" };
}

/**
 * Expands a task title into a short description. Uses the Claude API when
 * ANTHROPIC_API_KEY is set; otherwise (or on failure) falls back to a
 * simple templated description so the app always works.
 */
export async function generateTaskDescription(
  title: string,
  columnName: string
): Promise<DescriptionResult> {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey || !title.trim()) {
    return localFallback(title, columnName);
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 250,
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: "user",
            content: `Title: ${title}\nColumn: ${columnName || "unspecified"}`,
          },
        ],
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      console.error("Claude API error:", res.status, await res.text());
      return localFallback(title, columnName);
    }

    const data = await res.json();
    const textBlock = (data.content || []).find(
      (block: { type: string }) => block.type === "text"
    );
    if (!textBlock?.text) return localFallback(title, columnName);

    const cleaned = textBlock.text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned) as { description?: string };
    if (!parsed.description) return localFallback(title, columnName);

    return { description: parsed.description, source: "claude" };
  } catch (err) {
    console.error("Claude description generation failed, using local fallback:", err);
    return localFallback(title, columnName);
  }
}
