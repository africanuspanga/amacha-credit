"use client";
import { useId, useState } from "react";
import { loans, type LoanSlug } from "@/lib/loans";
import { repayment, short, tzs } from "@/lib/calc";
import { Btn } from "./btn-client";

const nice = (n: number) => { const s = n >= 1e7 ? 5e5 : n >= 1e6 ? 1e5 : 1e4; return Math.round(n / s) * s; };

export function Calculator({ initial = "mipango", lock }: { initial?: LoanSlug; lock?: boolean }) {
  const id = useId();
  const [slug, setSlug] = useState<LoanSlug>(initial);
  const loan = loans.find((l) => l.slug === slug)!;
  const [amount, setAmount] = useState(loan.example);
  const [months, setMonths] = useState(12);
  const [draft, setDraft] = useState<string | null>(null);
  const [on, setOn] = useState(0);
  const r = repayment(amount, months);
  const sel = Math.min(on, months - 1);
  const pos = (Math.log(amount / loan.min) / Math.log(loan.max / loan.min)) * 100;
  const clamp = (n: number) => Math.min(loan.max, Math.max(loan.min, n));
  const commit = () => { if (draft !== null) { const n = Number(draft.replace(/\D/g, "")); if (n) setAmount(clamp(n)); setDraft(null); } };

  return (
    <div className="calc on-light">
      {!lock && (
        <div className="tabs" role="group" aria-label="Loan type">
          {loans.map((l) => <button key={l.slug} aria-pressed={l.slug === slug} onClick={() => { setSlug(l.slug); setAmount(l.example); setDraft(null); }}>{l.name.replace(" Loan", "")}</button>)}
        </div>
      )}
      <div>
        <div className="field-top">
          <label htmlFor={id + "a"}>I want to borrow</label>
          <span className="amount">TZS <input id={id + "a"} className="num" inputMode="numeric" value={draft ?? amount.toLocaleString("en-US")} onFocus={() => setDraft(String(amount))} onChange={(e) => setDraft(e.target.value)} onBlur={commit} onKeyDown={(e) => e.key === "Enter" && commit()} /></span>
        </div>
        <input type="range" aria-label="Loan amount" aria-valuetext={tzs(amount)} min={0} max={100} step={0.5} value={pos} style={{ "--p": pos + "%" } as React.CSSProperties}
          onChange={(e) => setAmount(clamp(nice(loan.min * Math.pow(loan.max / loan.min, +e.target.value / 100))))} />
        <div className="ends num"><span>{short(loan.min)}</span><span>{short(loan.max)}</span></div>
      </div>
      <div>
        <div className="field-top"><label htmlFor={id + "m"}>And repay over</label><b className="num" style={{ fontWeight: 500 }}>{months} months</b></div>
        <input id={id + "m"} type="range" min={2} max={12} value={months} style={{ "--p": ((months - 2) / 10) * 100 + "%" } as React.CSSProperties} onChange={(e) => setMonths(+e.target.value)} />
        <div className="ends num"><span>2 months</span><span>12 months</span></div>
      </div>
      <div className="result">
        <div className="result-top">
          <div aria-live="polite"><small>Monthly instalment</small><span className="big num">{tzs(r.monthly)}</span></div>
          <dl className="num"><div><dt>Interest</dt><dd>{tzs(r.interest)}</dd></div><div><dt>Total to repay</dt><dd>{tzs(r.total)}</dd></div></dl>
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
          <span><i style={{ background: "var(--orange)" }} />Interest {tzs(r.schedule[sel].interest)}</span>
          <span><i style={{ background: "var(--blue)" }} />Off your loan {tzs(r.schedule[sel].principal)}</span>
        </div>
      </div>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <p className="fine" style={{ maxWidth: "26em" }}>An estimate at 3.5% per month on the reducing balance. Your branch confirms the final offer.</p>
        <Btn href={`/apply?loan=${slug}&amount=${amount}&months=${months}`}>Apply with this</Btn>
      </div>
    </div>
  );
}
