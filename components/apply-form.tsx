"use client";
import { useRef, useState } from "react";
import { branches, company, phone, tel } from "@/lib/company";
import { getLoan, loans, type LoanSlug } from "@/lib/loans";
import { repayment, tzs } from "@/lib/calc";
import { Ticks } from "./ticks";

const steps = ["Loan", "About you", "Documents", "Review"];

export function ApplyForm({ loan: l0, amount: a0, months: m0 }: { loan?: string; amount?: number; months?: number }) {
  const [step, setStep] = useState(0);
  const [slug, setSlug] = useState<LoanSlug>(getLoan(l0 ?? "")?.slug ?? "salary");
  const loan = getLoan(slug)!;
  const [amount, setAmount] = useState(String(a0 || loan.example));
  const [months, setMonths] = useState(m0 && m0 >= 1 && m0 <= 60 ? m0 : 12);
  const [f, setF] = useState({ first: "", last: "", phone: "", email: "", branch: "", work: "", reason: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const n = Number(amount.replace(/\D/g, "")) || 0;
  const r = repayment(n, months);
  const branch = branches.find((b) => b.slug === f.branch);
  const business = slug === "corporate";
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  const go = (to: number) => { setErr({}); setStep(to); top.current?.scrollIntoView({ block: "start" }); };
  const next = () => {
    const e: Record<string, string> = {};
    if (step === 0 && (n < loan.min || n > loan.max)) e.amount = `Enter between ${tzs(loan.min)} and ${tzs(loan.max)}`;
    if (step === 1) {
      if (!f.first.trim()) e.first = "Enter your first name";
      if (!f.last.trim()) e.last = "Enter your last name";
      if (!/^(\+?255|0)[67]\d{8}$/.test(f.phone.replace(/[\s-]/g, ""))) e.phone = "Enter a Tanzanian mobile number, like 0712 345 678";
      if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Check the email address";
      if (!f.branch) e.branch = "Choose a branch";
    }
    if (Object.keys(e).length) { setErr(e); return; }
    if (step === 3) { setDone(true); top.current?.scrollIntoView({ block: "start" }); } else go(step + 1);
  };
  const field = (k: keyof typeof f, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="f"><label htmlFor={k}>{label}</label><input id={k} value={f[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? k + "-e" : undefined} {...props} />{err[k] && <p className="err" id={k + "-e"}>{err[k]}</p>}</div>
  );

  if (done) return (
    <div ref={top} style={{ maxWidth: 680, display: "grid", gap: 24 }}>
      <h2>Your application is ready, {f.first}</h2>
      <p className="lede">In the finished website this goes straight to the {branch?.name} branch, and you get an SMS with a reference number.</p>
      <p className="note">This is a design preview. Nothing you typed was sent or saved.</p>
      <div className="row">{branch && <a className="btn2 primary num" href={tel(branch.phones[0])}>Call {branch.name} on {phone(branch.phones[0])}</a>}<button className="btn2" onClick={() => { setDone(false); go(0); }}>Start again</button></div>
    </div>
  );

  return (
    <div ref={top}>
      <ol className="progress">{steps.map((s, i) => <li key={s} data-s={i < step ? "done" : i === step ? "now" : ""} aria-current={i === step ? "step" : undefined}>{s}</li>)}</ol>
      <div className="apply">
        <form className="form" noValidate onSubmit={(e) => { e.preventDefault(); next(); }}>
          {step === 0 && <>
            <h2>What do you need?</h2>
            <fieldset className="f"><legend className="sr">Loan type</legend><div className="opts">
              {loans.map((x) => <label key={x.slug} className="opt"><input type="radio" name="loan" checked={x.slug === slug} onChange={() => { setSlug(x.slug); setAmount(String(x.example)); setErr({}); }} /><b>{x.name}</b><span>{x.who}</span></label>)}
            </div></fieldset>
            <div className="pair">
              <div className="f"><label htmlFor="amount">Amount in TZS</label><input id="amount" className="num" inputMode="numeric" value={n ? n.toLocaleString("en-US") : ""} onChange={(e) => setAmount(e.target.value)} aria-invalid={!!err.amount} aria-describedby={err.amount ? "amount-e" : undefined} />{err.amount && <p className="err" id="amount-e">{err.amount}</p>}</div>
              <div className="f"><label htmlFor="months">Repay over</label><select id="months" value={months} onChange={(e) => setMonths(+e.target.value)}>{[...new Set([...Array.from({ length: 11 }, (_, i) => i + 2), months])].sort((a, b) => a - b).map((m) => <option key={m} value={m}>{m} months</option>)}</select></div>
            </div>
          </>}
          {step === 1 && <>
            <h2>About you</h2>
            <div className="pair">{field("first", "First name", { autoComplete: "given-name" })}{field("last", "Last name", { autoComplete: "family-name" })}</div>
            <div className="pair">{field("phone", "Mobile number", { type: "tel", autoComplete: "tel", placeholder: "0712 345 678" })}{field("email", "Email, if you have one", { type: "email", autoComplete: "email" })}</div>
            <div className="f"><label htmlFor="branch">Branch you want to use</label><select id="branch" value={f.branch} onChange={set("branch")} aria-invalid={!!err.branch}><option value="">Choose a branch</option>{[...branches].sort((a, b) => a.name.localeCompare(b.name)).map((b) => <option key={b.slug} value={b.slug}>{b.name}, {b.region}</option>)}</select>{err.branch && <p className="err">{err.branch}</p>}</div>
            <div className="pair">{field("work", business ? "Business name" : slug === "pensioner" ? "Pension provider" : "Employer")}
              <div className="f"><label htmlFor="reason">What is the loan for?</label><select id="reason" value={f.reason} onChange={set("reason")}><option value="">Prefer not to say</option>{["Business expansion", "School fees", "Emergency", "Other"].map((x) => <option key={x}>{x}</option>)}</select></div></div>
          </>}
          {step === 2 && <><h2>Get these ready</h2><p className="lede">You bring them to the branch, so there is nothing to upload now. Tick what you already have.</p><Ticks key={slug} items={loan.documents} /></>}
          {step === 3 && <><h2>Check the details</h2><div className="summary"><dl style={{ border: 0, padding: 0 }}>
            {[["Name", `${f.first} ${f.last}`], ["Mobile", f.phone], ["Email", f.email || "Not given"], ["Branch", branch?.name ?? ""], [business ? "Business" : "Work", f.work || "Not given"], ["Purpose", f.reason || "Not given"], ["Loan", loan.name], ["Amount", tzs(n)], ["Term", `${months} months`]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl></div></>}
          <div className="row" style={{ marginTop: 12 }}>
            {step > 0 && <button type="button" className="btn2" onClick={() => go(step - 1)}>Back</button>}
            <button className="btn2 primary">{step === 3 ? "Finish" : "Continue"}</button>
          </div>
        </form>
        <aside className="summary sticky num">
          <h3>{loan.name}</h3>
          <div><span className="fine">Monthly instalment, estimate</span><div className="big">{n >= loan.min && n <= loan.max ? tzs(r.monthly) : "TZS –"}</div></div>
          <dl><div><dt>Amount</dt><dd>{tzs(n)}</dd></div><div><dt>Term</dt><dd>{months} months</dd></div><div><dt>Rate</dt><dd>3.5% a month, reducing</dd></div></dl>
          <p className="fine">Rather talk to someone? Call <a className="link" href={tel(company.marketingPhone)}>{company.marketingPhone}</a></p>
        </aside>
      </div>
    </div>
  );
}
