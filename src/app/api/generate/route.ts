type GenerateRequest = {
  idea?: unknown;
  contentType?: unknown;
  tone?: unknown;
  language?: unknown;
};

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "OPENAI_API_KEY is not configured on the server." }, { status: 500 });
  }

  let body: GenerateRequest;
  try {
    body = (await request.json()) as GenerateRequest;
  } catch {
    return Response.json({ error: "The request body must be valid JSON." }, { status: 400 });
  }
  if (typeof body.idea !== "string" || !body.idea.trim()) {
    return Response.json({ error: "Please describe your idea first." }, { status: 400 });
  }

  const contentType = typeof body.contentType === "string" ? body.contentType : "Blog Post";
  const tone = typeof body.tone === "string" ? body.tone : "Professional";
  const language = typeof body.language === "string" ? body.language : "English";
  const instructions = "Create a polished " + contentType + ". Use a " + tone.toLowerCase() + " tone. Write in " + language + ". Format the answer with clear Markdown headings and lists when useful. Return only the finished content.";

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        instructions,
        input: body.idea.trim(),
        max_output_tokens: 2500,
      }),
      cache: "no-store",
    });

    const data = (await upstream.json()) as {
      error?: { message?: string };
      output?: Array<{ content?: Array<{ type?: string; text?: string }> }>;
    };
    if (!upstream.ok) {
      return Response.json({ error: data.error?.message || "Content generation failed." }, { status: 502 });
    }

    const text = data.output
      ?.flatMap((item) => item.content ?? [])
      .filter((item) => item.type === "output_text")
      .map((item) => item.text ?? "")
      .join("")
      .trim();
    if (!text) return Response.json({ error: "The AI returned an empty response." }, { status: 502 });

    return Response.json({ text });
  } catch (error) {
    console.error("OpenAI request failed:", error);
    return Response.json({ error: "Could not reach the AI service. Please try again." }, { status: 502 });
  }
}
