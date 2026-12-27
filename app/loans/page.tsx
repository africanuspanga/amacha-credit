import type { Metadata } from "next";
import { Cta, LoanGrid, PageHead } from "@/components/ui";
import { Calculator } from "@/components/calculator";
export const metadata: Metadata = { title: "Loans" };
export default function Loans() {
  return (
    <>
      <PageHead title="Choose the loan that fits how you earn" intro="Every loan is charged at 3.5% a month on the reducing balance and processed within 24 hours of a complete application." />
      <section className="section wrap"><LoanGrid /></section>
      <section className="wrap calc-sec" style={{ paddingBottom: "clamp(72px,9vw,128px)" }}><div className="head"><h2>Compare what each would cost</h2><p className="lede">Pick a loan, set the amount and see the instalment, the interest and the total.</p></div><Calculator initial="salary" /></section>
      <Cta />
    </>
  );
}
