"use client";
import { useId, useState } from "react";
import { ChevronDown, Share2 } from "lucide-react";
import { loans, type LoanSlug } from "@/lib/loans";
import { borrowable, full, repayment, tzs } from "@/lib/calc";
import { Btn } from "./btn-client";

const nice = (n: number) => { const s = n >= 1e7 ? 5e5 : n >= 1e6 ? 1e5 : 1e4; return Math.round(n / s) * s; };
const quick = [200_000, 500_000, 1_000_000, 2_000_000, 5_000_000, 10_000_000, 50_000_000, 100_000_000, 200_000_000];

function Money({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const commit = () => { if (draft === null) return; const n = Number(draft.replace(/\D/g, "")); if (n) onChange(clamp(n)); setDraft(null); };
  const pos = Math.min(100, Math.max(0, (Math.log(value / min) / Math.log(max / min)) * 100));
  return (
    <div>
      <div className="field-top">
        <label htmlFor={id}>{label}</label>
        <span className="amount">TZS <input id={id} className="num" inputMode="numeric" autoComplete="off" value={draft ?? full(value)} onFocus={(e) => e.target.select()} onChange={(e) => { const n = Number(e.target.value.replace(/\D/g, "")); setDraft(n ? full(n) : ""); }} onBlur={commit} onKeyDown={(e) => e.key === "Enter" && commit()} /></span>
      </div>
      <input type="range" aria-label={label} aria-valuetext={tzs(value)} min={0} max={100} step={0.5} value={pos} style={{ "--p": pos + "%" } as React.CSSProperties}
        onChange={(e) => { setDraft(null); onChange(clamp(nice(min * Math.pow(max / min, +e.target.value / 100)))); }} />
      <div className="ends num"><span>{tzs(min)}</span><span>{tzs(max)}</span></div>
    </div>
  );
}

export function Calculator({ initial = "mipango", lock, detail }: { initial?: LoanSlug; lock?: boolean; detail?: boolean }) {
  const id = useId();
  const [slug, setSlug] = useState<LoanSlug>(initial);
  const loan = loans.find((l) => l.slug === slug)!;
  const [mode, setMode] = useState<"loan" | "pay">("loan");
  const [asked, setAsked] = useState(loan.example);
  const [pay, setPay] = useState(200_000);
  const [months, setMonths] = useState(12);
  const [on, setOn] = useState(0);

  const payMin = Math.ceil(repayment(loan.min, months).monthly / 1000) * 1000;
  const payMax = Math.ceil(repayment(loan.max, months).monthly / 1000) * 1000;
  const payNow = Math.min(payMax, Math.max(payMin, pay));
  const amount = mode === "loan" ? asked : Math.min(loan.max, Math.max(loan.min, Math.floor(borrowable(payNow, months) / 1000) * 1000));
  const r = repayment(amount, months);
  const sel = Math.min(on, months - 1);
  const chips = quick.filter((q) => q >= loan.min && q <= loan.max);
  const shown = chips.length > 5 ? (loan.max > 2e8 ? chips.slice(-5) : chips.slice(1, 6)) : chips;

  const toMode = (m: "loan" | "pay") => {
    if (m === mode) return;
    if (m === "pay") setPay(Math.ceil(r.monthly)); else setAsked(amount);
    setMode(m);
  };
  const share = `Amacha Credit, ${loan.name}\nLoan: ${tzs(amount)}\nTerm: ${months} months\nMonthly instalment: ${tzs(r.monthly)}\nTotal to repay: ${tzs(r.total)}\nAn estimate at 3.5% a month on the reducing balance.`;

  return (
    <div className="calc sun">
      {!lock && (
        <div className="tabs" role="group" aria-label="Loan type">
          {loans.map((l) => <button key={l.slug} aria-pressed={l.slug === slug} onClick={() => { setSlug(l.slug); setAsked(l.example); }}>{l.name.replace(" Loan", "")}</button>)}
        </div>
      )}
      <div className="modes" role="group" aria-label="Start from">
        <button aria-pressed={mode === "loan"} onClick={() => toMode("loan")}>I know how much I need</button>
        <button aria-pressed={mode === "pay"} onClick={() => toMode("pay")}>I know what I can pay</button>
      </div>
      {mode === "loan"
        ? <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr)", gap: 16 }}>
            <Money key="loan" label="I want to borrow" value={asked} min={loan.min} max={loan.max} onChange={setAsked} />
            <div className="chips num" role="group" aria-label="Common amounts">{shown.map((q) => <button key={q} aria-pressed={q === asked} onClick={() => setAsked(q)}>{full(q)}</button>)}</div>
          </div>
        : <Money key="pay" label="Each month I can pay" value={payNow} min={payMin} max={payMax} onChange={setPay} />}
      <div>
        <div className="field-top"><label htmlFor={id + "m"}>And repay over</label><b className="num" style={{ fontWeight: 500 }}>{months} months</b></div>
        <input id={id + "m"} type="range" min={2} max={12} value={months} aria-valuetext={`${months} months`} style={{ "--p": ((months - 2) / 10) * 100 + "%" } as React.CSSProperties} onChange={(e) => setMonths(+e.target.value)} />
        <div className="ends num"><span>2 months</span><span>12 months</span></div>
      </div>
      <div className="result">
        <div className="result-top">
          <div aria-live="polite"><small>{mode === "loan" ? "You pay each month" : "You could borrow"}</small><span className="big num">{tzs(mode === "loan" ? r.monthly : amount)}</span></div>
          <dl className="num">
            {mode === "pay" && <div><dt>Each month</dt><dd>{tzs(r.monthly)}</dd></div>}
            <div><dt>Interest</dt><dd>{tzs(r.interest)}</dd></div><div><dt>Total to repay</dt><dd>{tzs(r.total)}</dd></div>
          </dl>
        </div>
        <div className="bars" onMouseLeave={() => setOn(0)}>
          {r.schedule.map((s, i) => (
            <button key={s.month} data-on={i === sel} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-label={`Month ${s.month}: interest ${tzs(s.interest)}, loan ${tzs(s.principal)}`}>
              <i style={{ height: `${(s.interest / r.monthly) * 96}%` }} /><i style={{ height: `${(s.principal / r.monthly) * 96}%` }} />
            </button>
          ))}
        </div>
        <div className="legend num">
          <span>Month {sel + 1}</span>
          <span><i style={{ background: "var(--blue)" }} />Interest {tzs(r.schedule[sel].interest)}</span>
          <span><i style={{ background: "var(--orange)" }} />Off your loan {tzs(r.schedule[sel].principal)}</span>
        </div>
        <details className="sched" open={detail}>
          <summary>Month by month<ChevronDown size={18} strokeWidth={1.75} aria-hidden /></summary>
          <div className="scroll">
            <table className="num">
              <thead><tr><th scope="col">Month</th><th scope="col">Interest</th><th scope="col">Off your loan</th><th scope="col">Still owed</th></tr></thead>
              <tbody>{r.schedule.map((s) => <tr key={s.month}><th scope="row">{s.month}</th><td>{full(s.interest)}</td><td>{full(s.principal)}</td><td>{full(s.balance)}</td></tr>)}</tbody>
            </table>
          </div>
        </details>
      </div>
      <div className="calc-end">
        <p className="fine">An estimate at 3.5% per month on the reducing balance. Your branch confirms the final offer.</p>
        <div className="row"><Btn href={`/apply?loan=${slug}&amount=${amount}&months=${months}`}>Apply with this</Btn><a className="btn2" href={`https://wa.me/?text=${encodeURIComponent(share)}`} target="_blank" rel="noopener noreferrer"><Share2 size={17} strokeWidth={1.75} aria-hidden />Share on WhatsApp</a></div>
      </div>
    </div>
  );
}
