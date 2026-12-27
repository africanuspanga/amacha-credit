import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { Header } from "./header";
import { loans, type Loan } from "@/lib/loans";
import { range } from "@/lib/calc";

export function Btn({ href, children, solid }: { href: string; children: React.ReactNode; solid?: boolean }) {
  return (
    <Link href={href} className={solid ? "btn solid" : "btn"}>
      <span>{children}</span>
      <span aria-hidden><ArrowUpRight size={18} strokeWidth={1.75} /></span>
    </Link>
  );
}

export const Bands = () => <div className="bands" aria-hidden><i /><i /><i /></div>;

export function PageHead({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="panel sun">
      <Header />
      <Bands />
      <div className="page-in">
        <h1>{title}</h1>
        {intro && <p className="lede">{intro}</p>}
        {children}
      </div>
    </div>
  );
}

export function LoanCard({ loan, wide }: { loan: Loan; wide?: boolean }) {
  return (
    <Link href={`/loans/${loan.slug}`} className={wide ? "loan wide" : "loan"}>
      <div className="loan-pic"><Image src={loan.image} alt={loan.alt} width={1600} height={918} sizes="(max-width:720px) 100vw, 720px" style={{ objectPosition: loan.focus }} /></div>
      <div className="loan-body">
        <div><h3>{loan.name}</h3><p>{loan.who}</p></div>
        <div className="loan-foot">
          <span className="num">{range(loan.min, loan.max)}</span>
          <span className="circ" aria-hidden><ArrowUpRight size={18} strokeWidth={1.75} /></span>
        </div>
      </div>
    </Link>
  );
}

export function LoanGrid() {
  return (
    <div className="loans">
      {loans.map((l, i) => <LoanCard key={l.slug} loan={l} wide={i === 0 || i === 3} />)}
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}<Plus size={20} strokeWidth={1.75} aria-hidden /></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Cta({ title = "Tell us what you need. We answer within a day", href = "/apply" }: { title?: string; href?: string }) {
  return (
    <div className="wrap" style={{ paddingBottom: "clamp(56px,7vw,96px)" }}>
      <section className="cta dark">
        <Bands />
        <div className="cta-copy">
          <h2>{title}</h2>
          <p className="lede">Start online in a few minutes, or walk into the branch nearest you.</p>
          <div className="row"><Btn href={href}>Start an application</Btn><Link className="btn2" href="/calculator">Calculate repayments</Link></div>
        </div>
        <div className="cta-fig"><Image src="/img/cut/peter-makire.webp" alt="Amacha Credit staff member in a branded shirt" width={584} height={785} sizes="420px" /></div>
      </section>
    </div>
  );
}

export function Blocks({ blocks }: { blocks: string[][] }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = () => { if (list.length) { out.push(<ul key={"l" + out.length} style={{ display: "grid", gap: 8 }}>{list.map((x, i) => <li key={i}>{x}</li>)}</ul>); list = []; } };
  blocks.forEach(([t, x], i) => {
    if (t === "li") { list.push(x); return; }
    flush();
    out.push(t === "h" ? <h2 key={i}>{x}</h2> : <p key={i}>{x}</p>);
  });
  flush();
  return <div className="prose">{out}</div>;
}
