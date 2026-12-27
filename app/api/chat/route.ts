import { detectLanguage, runTool, systemPrompt, tools } from "@/lib/assistant";
import type { ChatEvent } from "@/lib/chat-types";

export const maxDuration = 60;

const MODELS = ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "qwen/qwen3.8-27b"];
const URL_ = "https://api.groq.com/openai/v1/chat/completions";
const FALLBACK = {
  English: "I can’t answer right now. Please call 0621 389 393, Monday to Friday 8:00 to 17:00 or Saturday 8:00 to 14:00.",
  Swahili: "Samahani, siwezi kujibu kwa sasa. Tafadhali piga 0621 389 393, Jumatatu hadi Ijumaa saa 2:00 asubuhi hadi 11:00 jioni, au Jumamosi saa 2:00 asubuhi hadi 8:00 mchana.",
};

type ToolCall = { id: string; type: "function"; function: { name: string; arguments: string } };
type Msg = { role: string; content: string | null; tool_calls?: ToolCall[]; tool_call_id?: string };

// Per-instance limit. Enough for a demo; use a shared store in production.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 15;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function open(messages: Msg[], allowTools: boolean, signal: AbortSignal) {
  // Pass 1 tries each model in turn. If all are over quota, wait for the first to free up and try once more.
  for (let pass = 0; pass < 2; pass++) {
    let wait = Infinity;
    for (const model of MODELS) {
      try {
        const res = await fetch(URL_, {
          method: "POST",
          signal,
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
          body: JSON.stringify({
            model, messages, stream: true, temperature: 0.3, max_completion_tokens: 900,
            ...(model.startsWith("openai/") ? { reasoning_effort: "low", include_reasoning: false } : { reasoning_effort: "none" }),
            tools, tool_choice: allowTools ? "auto" : "none",
          }),
        });
        if (res.ok && res.body) return res.body;
        if (res.status === 429) wait = Math.min(wait, Number(res.headers.get("retry-after")) || Infinity);
        console.error("chat model failed", model, res.status, (await res.text()).slice(0, 200));
      } catch (e) {
        if (signal.aborted) throw e;
        console.error("chat model unreachable", model, e);
      }
    }
    if (pass || wait > 15) return null;
    await sleep(wait * 1000 + 250);
  }
  return null;
}

async function* deltas(body: ReadableStream<Uint8Array<ArrayBuffer>>) {
  const reader = body.pipeThrough(new TextDecoderStream()).getReader();
  let buf = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return;
    buf += value;
    const lines = buf.split("\n");
    buf = lines.pop()!;
    for (const line of lines) {
      if (!line.startsWith("data: ") || line.includes("[DONE]")) continue;
      const json = JSON.parse(line.slice(6));
      if (json.error) throw new Error(json.error.message);
      const d = json.choices?.[0]?.delta;
      if (d) yield d;
    }
  }
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (limited(ip)) return Response.json({ error: "Too many messages. Please wait a minute." }, { status: 429 });

  let input: unknown;
  try { input = (await req.json())?.messages; } catch { /* handled below */ }
  if (!Array.isArray(input)) return Response.json({ error: "Bad request" }, { status: 400 });

  const history: Msg[] = input
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.text === "string" && m.text.trim())
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.text.slice(0, 1200) }));
  if (history.at(-1)?.role !== "user") return Response.json({ error: "Bad request" }, { status: 400 });

  const language = detectLanguage(history.filter((m) => m.role === "user").map((m) => m.content!));
  const messages: Msg[] = [{ role: "system", content: systemPrompt(language) }, ...history];
  const enc = new TextEncoder();

  const stream = new ReadableStream({
    async start(ctrl) {
      const send = (e: ChatEvent) => ctrl.enqueue(enc.encode(JSON.stringify(e) + "\n"));
      let spoke = false, retried = false;
      try {
        for (let round = 0; round < 4; round++) {
          const body = await open(messages, round < 3, req.signal);
          if (!body) break;
          let text = "";
          const calls: ToolCall[] = [];
          try {
          for await (const d of deltas(body)) {
            if (d.content) { text += d.content; spoke = true; send({ t: "text", v: d.content }); }
            for (const c of d.tool_calls ?? []) {
              const slot = (calls[c.index] ??= { id: c.id, type: "function", function: { name: "", arguments: "" } });
              if (c.id) slot.id = c.id;
              slot.function.name += c.function?.name ?? "";
              slot.function.arguments += c.function?.arguments ?? "";
            }
          }
          } catch (e) {
            // The provider can reject a malformed tool call mid-stream. Try the turn once more if nothing was shown.
            if (req.signal.aborted || text || retried) throw e;
            retried = true;
            console.error("chat round retried", e instanceof Error ? e.message : e);
            continue;
          }
          const made = calls.filter(Boolean);
          if (!made.length) break;
          messages.push({ role: "assistant", content: text || null, tool_calls: made });
          for (const c of made) {
            let out: ReturnType<typeof runTool>;
            try { out = runTool(c.function.name, JSON.parse(c.function.arguments || "{}")); }
            catch { out = { result: "The tool input was invalid." }; }
            if (out.card) send({ t: "card", v: out.card });
            messages.push({ role: "tool", tool_call_id: c.id, content: `${out.result}\n\n(Reply in ${language}.)` });
          }
          if (text) send({ t: "text", v: "\n\n" });
        }
        if (!spoke) send({ t: "error", v: FALLBACK[language] });
      } catch (e) {
        if (!req.signal.aborted) { console.error("chat stream failed", e); send({ t: "error", v: FALLBACK[language] }); }
      } finally {
        try { ctrl.close(); } catch { /* client left */ }
      }
    },
  });

  return new Response(stream, { headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" } });
}
