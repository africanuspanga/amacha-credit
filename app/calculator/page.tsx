import type { Metadata } from "next";
import Link from "next/link";
import { Calculator } from "@/components/calculator";
import { Cta, PageHead } from "@/components/ui";
import { full, repayment, tzs } from "@/lib/calc";
export const metadata: Metadata = { title: "Loan calculator", description: "Work out your monthly instalment, the interest and the total before you borrow from Amacha Credit." };

const amounts = [500_000, 1_000_000, 2_000_000, 5_000_000, 10_000_000];
export default function CalculatorPage() {
  const ex = repayment(1_000_000, 12);
  return (
    <>
      <PageHead title="Loan calculator" intro="Start from the amount you need, or from what you can pay each month. Kikokotoo cha mkopo." />
      <section className="section wrap calc-page"><Calculator initial="salary" detail /></section>
      <section className="wrap two" style={{ paddingBottom: "clamp(72px,9vw,128px)" }}>
        <div className="head"><h2>What people often ask about</h2><p className="lede">The monthly instalment for common amounts. Tap one to start an application with it.</p></div>
        <div className="scroll"><table className="rates num">
          <thead><tr><th scope="col">Loan in TZS</th><th scope="col">6 months</th><th scope="col">12 months</th></tr></thead>
          <tbody>{amounts.map((a) => <tr key={a}><th scope="row">{full(a)}</th>{[6, 12].map((m) => <td key={m}><Link className="link" href={`/apply?amount=${a}&months=${m}`}>{full(repayment(a, m).monthly)}</Link></td>)}</tr>)}</tbody>
        </table></div>
      </section>
      <section className="wrap" style={{ paddingBottom: "clamp(72px,9vw,128px)" }}>
        <h2 style={{ marginBottom: 32 }}>How the interest works</h2>
        <div className="stmts num">
          <div><h3>Month 1</h3><p>You owe {tzs(1_000_000)}. Interest at 3.5% is {tzs(ex.schedule[0].interest)}. The rest of your {tzs(ex.monthly)} instalment pays down the loan.</p></div>
          <div><h3>Month 6</h3><p>You owe {tzs(ex.schedule[4].balance)}, so the interest falls to {tzs(ex.schedule[5].interest)}. The instalment stays the same.</p></div>
          <div><h3>Month 12</h3><p>The last interest is {tzs(ex.schedule[11].interest)} and the loan is cleared. You have paid {tzs(ex.total)} in total.</p></div>
        </div>
      </section>
      <Cta />
    </>
  );
}
