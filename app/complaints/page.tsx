import type { Metadata } from "next";
import { PageHead } from "@/components/ui";
import { company, tel } from "@/lib/company";
export const metadata: Metadata = { title: "Make a complaint" };
export default function Complaints() {
  return (
    <>
      <PageHead title="If something went wrong, tell us" intro="Complaints are free, and the process is overseen by the Bank of Tanzania.">
        <div className="row"><a className="btn2 primary num" href={tel(company.marketingPhone)}>Call {company.marketingPhone}</a><a className="btn2" href={`mailto:${company.complaintsEmail}`}>{company.complaintsEmail}</a></div>
      </PageHead>
      <section className="section wrap two">
        <div className="sticky"><h2>What happens, and when</h2><p style={{ marginTop: 20, color: "var(--ink-2)" }}>The issue must be about a product or service from Amacha Credit, be less than two years old and not already be in court.</p><p style={{ marginTop: 16 }}><a className="link" href="https://amachacredit.co.tz/wp-content/uploads/2025/01/MWONGOZO-mwongozo.pdf" target="_blank" rel="noopener noreferrer">Download the full guide in Kiswahili (PDF)</a></p></div>
        <ol className="steps">
          <li><b style={{ fontSize: 20 }}>Start with your branch</b><span>Call, visit or write. An officer records the complaint and explains your rights. You should have an answer within 14 working days.</span></li>
          <li><b style={{ fontSize: 20 }}>Take it to head office</b><span>Not satisfied? Send your complaint form to {company.complaintsEmail}, then call. Head office resolves it within 7 working days.</span></li>
          <li><b style={{ fontSize: 20 }}>Go to the Bank of Tanzania</b><span>If you are still not satisfied, or have no reply after 14 working days, write to the Bank of Tanzania, P.O. Box 2939, 11884 Dar es Salaam.</span></li>
        </ol>
      </section>
    </>
  );
}
