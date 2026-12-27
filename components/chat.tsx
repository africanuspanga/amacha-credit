"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { ArrowUp, Check, Maximize2, RotateCcw, Square, X } from "lucide-react";
import type { Card, ChatEvent, ChatMessage } from "@/lib/chat-types";
import { branches, company, phone, tel } from "@/lib/company";
import { getLoan } from "@/lib/loans";
import { tzs } from "@/lib/calc";

type Ctx = { messages: ChatMessage[]; busy: boolean; open: boolean; setOpen: (o: boolean) => void; send: (t: string) => void; stop: () => void; reset: () => void };
const ChatCtx = createContext<Ctx | null>(null);
export const useChat = () => useContext(ChatCtx)!;

const KEY = "amacha-chat";
const OFFLINE = "The connection dropped. Try again, or call 0621 389 393.";

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const abort = useRef<AbortController | null>(null);
  const latest = useRef(messages);
  latest.current = messages;

  useEffect(() => { try { const s = sessionStorage.getItem(KEY); if (s) setMessages(JSON.parse(s)); } catch { /* private mode */ } }, []);
  useEffect(() => { if (!busy) try { sessionStorage.setItem(KEY, JSON.stringify(messages)); } catch { /* private mode */ } }, [messages, busy]);

  const send = useCallback(async (raw: string) => {
    const text = raw.trim();
    if (!text || abort.current) return;
    const ctl = new AbortController();
    abort.current = ctl;
    const history = [...latest.current.filter((m) => !m.error), { role: "user" as const, text }];
    setMessages([...history, { role: "assistant", text: "", cards: [] }]);
    setBusy(true);
    const patch = (f: (m: ChatMessage) => ChatMessage) => { if (!ctl.signal.aborted) setMessages((all) => [...all.slice(0, -1), f(all[all.length - 1])]); };
    try {
      const res = await fetch("/api/chat", { method: "POST", signal: ctl.signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history.map(({ role, text }) => ({ role, text })) }) });
      if (!res.ok || !res.body) {
        const e = await res.json().catch(() => null);
        patch((m) => ({ ...m, text: e?.error ?? OFFLINE, error: true }));
        return;
      }
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      let buf = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += value;
        const lines = buf.split("\n");
        buf = lines.pop()!;
        for (const l of lines) {
          if (!l) continue;
          const e = JSON.parse(l) as ChatEvent;
          if (e.t === "text") patch((m) => ({ ...m, text: m.text + e.v }));
          else if (e.t === "card") patch((m) => ({ ...m, cards: [...(m.cards ?? []), e.v] }));
          else patch((m) => ({ ...m, text: m.text || e.v, error: true }));
        }
      }
    } catch {
      patch((m) => ({ ...m, text: m.text || OFFLINE, error: true }));
    } finally {
      if (abort.current === ctl) { abort.current = null; setBusy(false); }
    }
  }, []);

  const stop = useCallback(() => {
    abort.current?.abort(); abort.current = null; setBusy(false);
    setMessages((all) => { const l = all.at(-1); return l?.role === "assistant" && !l.text && !l.cards?.length ? all.slice(0, -1) : all; });
  }, []);
  const reset = useCallback(() => { abort.current?.abort(); abort.current = null; setBusy(false); setMessages([]); }, []);
  return <ChatCtx.Provider value={{ messages, busy, open, setOpen, send, stop, reset }}>{children}</ChatCtx.Provider>;
}

const LogoPlate = () => <span className="logo-plate"><Image src="/img/logo-dark.webp" alt="" width={535} height={369} sizes="80px" loading="eager" /></span>;

function inline(s: string) {
  return s.replace(/(^|[^*])\*([^*\s][^*]*)\*(?!\*)/g, "$1$2").split(/(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]+\))/g).map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**") && p.length > 4) return <strong key={i}>{p.slice(2, -2)}</strong>;
    const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? <a key={i} className="link" href={m[2]}>{m[1]}</a> : p;
  });
}
function Text({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let items: string[] = [], ordered = false;
  const flush = () => {
    if (!items.length) return;
    const li = items.map((x, i) => <li key={i}>{inline(x)}</li>);
    out.push(ordered ? <ol key={out.length}>{li}</ol> : <ul key={out.length}>{li}</ul>);
    items = [];
  };
  for (const line of text.split("\n")) {
    const b = line.match(/^\s*[-*•]\s+(.*)/), n = line.match(/^\s*\d+[.)]\s+(.*)/);
    if (b || n) { if (items.length && ordered !== !!n) flush(); ordered = !!n; items.push((b ?? n)![1]); continue; }
    flush();
    if (line.trim()) out.push(<p key={out.length}>{inline(line.replace(/^#+\s*/, ""))}</p>);
  }
  flush();
  return <div className="txt">{out}</div>;
}

function CardView({ card }: { card: Card }) {
  if (card.type === "repayment") {
    const share = (card.amount / card.total) * 100;
    return (
      <div className="card num">
        <div><small>Monthly instalment, estimate</small><span className="big">{tzs(card.monthly)}</span></div>
        <div className="split-bar" aria-hidden><i style={{ width: `${share}%` }} /><i style={{ flex: 1 }} /></div>
        <dl>
          <div><dt>Loan</dt><dd>{tzs(card.amount)}</dd></div><div><dt>Term</dt><dd>{card.months} months</dd></div>
          <div><dt>Interest at 3.5% a month, reducing</dt><dd>{tzs(card.interest)}</dd></div><div><dt>Total to repay</dt><dd>{tzs(card.total)}</dd></div>
        </dl>
      </div>
    );
  }
  if (card.type === "branches") return (
    <div className="card">
      {card.slugs.map((s, i) => { const b = branches.find((x) => x.slug === s); return b && (
        <div key={s} className={i ? "sep" : undefined}>
          <Link href={`/branches/${s}`} className="link" style={{ fontWeight: 500 }}>{b.name} branch</Link>
          <p style={{ color: "var(--ink-2)", margin: "2px 0 4px" }}>{b.address.join(", ") || "Call the branch for directions"}</p>
          <span className="row num" style={{ gap: 16, fontWeight: 500 }}>{b.phones.map((p) => <a key={p} href={tel(p)}>{phone(p)}</a>)}</span>
        </div>); })}
    </div>
  );
  const loan = getLoan(card.loan);
  if (!loan) return null;
  if (card.type === "documents") return (
    <div className="card"><b style={{ fontWeight: 500 }}>{loan.name}: what to bring</b><ul className="check">{loan.documents.map((d) => <li key={d}><Check size={16} strokeWidth={2} aria-hidden />{d}</li>)}</ul></div>
  );
  const q = new URLSearchParams({ loan: loan.slug, ...(card.amount ? { amount: String(card.amount) } : {}), ...(card.months ? { months: String(card.months) } : {}) });
  return <Link href={`/apply?${q}`} className="btn2 primary" style={{ justifySelf: "start" }}>Open the {loan.name} form</Link>;
}

const starters = {
  en: { hi: "How can we help?", sub: "Ask about loans, repayments, documents or your nearest branch.", ph: "Write your question", wait: "Writing", fine: "Answers are general guidance. Never share your NIDA number, PIN or password here.",
    q: ["What would TZS 5,000,000 cost me over 12 months?", "I’m a teacher. Which loan suits me?", "Where is the Songea branch?", "What documents do I need for a business loan?"] },
  sw: { hi: "Tukusaidie nini?", sub: "Uliza kuhusu mikopo, marejesho, nyaraka au tawi lililo karibu nawe.", ph: "Andika swali lako", wait: "Inaandika", fine: "Majibu ni mwongozo wa jumla. Usitume namba ya NIDA, PIN au nywila hapa.",
    q: ["Nikikopa TZS 5,000,000 kwa miezi 12 nitalipa kiasi gani?", "Mimi ni mwalimu. Mkopo gani unanifaa?", "Tawi la Songea liko wapi?", "Nahitaji nyaraka gani kwa mkopo wa biashara?"] },
};

export function Chat({ onClose }: { onClose?: () => void }) {
  const { messages, busy, send, stop, reset } = useChat();
  const [lang, setLang] = useState<"en" | "sw">("en");
  const [v, setV] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const s = starters[lang];
  useEffect(() => { const el = log.current; if (el && messages.length) el.scrollTop = el.scrollHeight; }, [messages]);
  const submit = () => { if (!busy && v.trim()) { send(v); setV(""); } };
  return (
    <div className="chat">
      <div className="chat-head sun">
        <LogoPlate />
        <div><b>Let’s chat</b><small>Kiswahili and English, automated</small></div>
        <div className="tools">
          {messages.length > 0 && <button className="icon-btn" onClick={reset} aria-label="Start a new chat" title="New chat"><RotateCcw size={18} strokeWidth={1.75} /></button>}
          {onClose && <Link className="icon-btn" href="/assistant" onClick={onClose} aria-label="Open full page" title="Full page"><Maximize2 size={18} strokeWidth={1.75} /></Link>}
          {onClose && <button className="icon-btn" onClick={onClose} aria-label="Close chat"><X size={20} strokeWidth={1.75} /></button>}
        </div>
      </div>
      <div className="chat-stripe" aria-hidden />
      <div className="log" ref={log} role="log" aria-live="polite" aria-busy={busy} tabIndex={0}>
        {!messages.length && (
          <div className="welcome">
            <div className="lang" role="group" aria-label="Language" style={{ justifySelf: "start" }}><button aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button><button aria-pressed={lang === "sw"} onClick={() => setLang("sw")}>Kiswahili</button></div>
            <div><h3>{s.hi}</h3><p style={{ marginTop: 6 }}>{s.sub}</p></div>
            <div className="prompts">{s.q.map((q) => <button key={q} onClick={() => send(q)}>{q}</button>)}</div>
          </div>
        )}
        {messages.map((m, i) => m.role === "user" ? <div key={i} className="msg user">{m.text}</div> : (
          <div key={i} className="msg bot">
            {m.cards?.map((c, j) => <CardView key={j} card={c} />)}
            {m.text ? <Text text={m.text} /> : busy && i === messages.length - 1 && !m.cards?.length ? <span className="typing">{s.wait}…</span> : null}
            {m.error && <a className="btn2" style={{ justifySelf: "start" }} href={tel(company.marketingPhone)}>Call {company.marketingPhone}</a>}
          </div>
        ))}
      </div>
      <div className="composer">
        <form onSubmit={(e) => { e.preventDefault(); submit(); }}>
          <textarea rows={1} value={v} maxLength={1000} placeholder={s.ph} aria-label={s.ph} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); submit(); } }} />
          {busy ? <button type="button" className="send" onClick={stop} aria-label="Stop"><Square size={14} fill="currentColor" /></button> : <button className="send" disabled={!v.trim()} aria-label="Send"><ArrowUp size={20} strokeWidth={2} /></button>}
        </form>
        <p>{s.fine}</p>
      </div>
    </div>
  );
}

export function ChatWidget() {
  const { open, setOpen } = useChat();
  const path = usePathname();
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open, setOpen]);
  // Phones: hold the page still behind the chat, and keep the text box above the on-screen keyboard.
  useEffect(() => {
    const vv = window.visualViewport;
    if (!open || !matchMedia("(max-width:720px), (max-height:500px)").matches) return;
    const root = document.documentElement;
    const fit = () => { if (vv) { root.style.setProperty("--chat-h", `${vv.height}px`); root.style.setProperty("--chat-y", `${vv.offsetTop}px`); } };
    fit();
    vv?.addEventListener("resize", fit);
    vv?.addEventListener("scroll", fit);
    document.body.style.overflow = "hidden";
    return () => {
      vv?.removeEventListener("resize", fit);
      vv?.removeEventListener("scroll", fit);
      document.body.style.overflow = "";
      root.style.removeProperty("--chat-h");
      root.style.removeProperty("--chat-y");
    };
  }, [open, path]);
  if (path === "/assistant") return null;
  return open
    ? <div className="chat-win" role="dialog" aria-label="Amacha assistant"><Chat onClose={() => setOpen(false)} /></div>
    : <button className="fab" onClick={() => setOpen(true)}><LogoPlate />Let’s chat</button>;
}

export function AskBox() {
  const { send, setOpen, busy } = useChat();
  const [v, setV] = useState("");
  const go = (t: string) => { if (!t.trim() || busy) return; setOpen(true); send(t); setV(""); };
  return (
    <div className="ask">
      <form className="ask-form" onSubmit={(e) => { e.preventDefault(); go(v); }}>
        <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Nataka kukopa TZS 2,000,000" aria-label="Ask the assistant" maxLength={1000} />
        <button className="send" disabled={!v.trim() || busy} aria-label="Send"><ArrowUp size={20} strokeWidth={2} /></button>
      </form>
      <div className="prompts">{["Tawi la Njombe liko wapi?", "Can I take longer than 12 months?", "How do I apply in ESS?"].map((q) => <button key={q} onClick={() => go(q)}>{q}</button>)}</div>
    </div>
  );
}
