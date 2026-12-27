import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/header";
import { Btn, Cta } from "@/components/ui";
import { Calculator } from "@/components/calculator";
import { Ticks } from "@/components/ticks";
import { getLoan, loans } from "@/lib/loans";
import { short } from "@/lib/calc";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => loans.map((l) => ({ slug: l.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const l = getLoan((await params).slug); return { title: l?.name, description: l?.summary }; }

export default async function LoanPage({ params }: P) {
  const l = getLoan((await params).slug);
  if (!l) notFound();
  return (
    <>
      <div className="panel dark">
        <Header />
        <div className="loan-hero">
          <div className="copy">
            <p className="kicker">{l.name}, {l.swahili}</p>
            <h1>{l.headline}</h1>
            <p className="lede">{l.summary}</p>
            <div className="row"><Btn href={`/apply?loan=${l.slug}`}>Apply for this loan</Btn><Link className="btn2" href="#documents">What to bring</Link></div>
          </div>
          <figure><Image src={l.image} alt={l.alt} width={1600} height={918} sizes="(max-width:720px) 100vw, 680px" quality={88} preload style={{ objectPosition: l.focus }} /></figure>
        </div>
      </div>
      <div className="wrap"><dl className="facts num">
        <div><dt>You can borrow</dt><dd>TZS {short(l.min)} to {short(l.max)}</dd></div>
        <div><dt>Interest</dt><dd>3.5% a month, reducing</dd></div>
        <div><dt>Processed in</dt><dd>24 hours</dd></div>
        <div><dt>Repayment</dt><dd>{l.repay}</dd></div>
      </dl></div>

      <section className="section wrap two">
        <div className="sticky" style={{ display: "grid", gap: 24 }}>
          <h2>Who it is for</h2>
          {l.body.map((b) => <p key={b} style={{ color: "var(--ink-2)" }}>{b}</p>)}
          <ul className="uses" aria-label="Common uses">{l.uses.map((u) => <li key={u}>{u}</li>)}</ul>
        </div>
        <div className="points">{l.points.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>

      <section className="wrap calc-sec">
        <div className="head"><h2>What you would repay</h2><p className="lede">Set the amount and the term. The bars show how each instalment splits between interest and your loan.</p></div>
        <Calculator initial={l.slug} lock />
      </section>

      <section className="section wrap two" id="documents">
        <div className="head"><h2>What to bring</h2><p className="lede">Tick things off as you find them. Application forms are free at every branch.</p><Link className="link" style={{ justifySelf: "start" }} href="/branches">Find your branch</Link></div>
        <Ticks items={l.documents} />
      </section>

      <section className="wrap" style={{ paddingBottom: "clamp(72px,9vw,128px)" }}>
        <h2 style={{ marginBottom: 32 }}>Not quite right?</h2>
        <div className="others">{loans.filter((x) => x.slug !== l.slug).map((x) => (
          <Link key={x.slug} href={`/loans/${x.slug}`}><h3>{x.name}</h3><p>{x.who}</p><p className="num">TZS {short(x.min)} to {short(x.max)}</p><span className="circ" aria-hidden><ArrowUpRight size={18} strokeWidth={1.75} /></span></Link>
        ))}</div>
      </section>
      <Cta href={`/apply?loan=${l.slug}`} />
    </>
  );
}
