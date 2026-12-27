import type { Metadata } from "next";
import { Blocks, PageHead } from "@/components/ui";
import { company } from "@/lib/company";
export const metadata: Metadata = { title: "Careers" };
const role = [
  ["p", "The Accountant supports the company’s financial and accounting operations, ensuring accurate records, proper management of transactions and compliance with accounting standards and regulations. The role works closely with the Finance and Administration Manager."],
  ["h", "Responsibilities"], ["li", "Prepare monthly, quarterly and annual financial reports"], ["li", "Maintain accurate accounting records and reconciliations"], ["li", "Process payroll and statutory deductions"], ["li", "Monitor company budgets and cash flow"], ["li", "Prepare tax returns and ensure compliance with statutory requirements"], ["li", "Support internal and external audit activities"],
  ["h", "Qualifications"], ["li", "Bachelor’s degree in accounting, finance or a related field"], ["li", "CPA (T), ACCA or an equivalent professional qualification is an added advantage"], ["li", "At least three years of relevant experience"], ["li", "Strong analytical and computer skills"],
];
export default function Careers() {
  return (
    <>
      <PageHead title="Work with us" intro="Amacha Credit is an equal opportunity employer. New roles are posted here." />
      <section className="section wrap two">
        <div className="sticky" style={{ display: "grid", gap: 20 }}><h2>Accountant</h2><div className="summary"><dl style={{ border: 0, padding: 0 }}><div><dt>Location</dt><dd>Head office, Dar es Salaam</dd></div><div><dt>Type</dt><dd>Contract</dd></div><div><dt>Status</dt><dd>Closed 23 December 2026</dd></div></dl></div><p className="fine">There are no open roles right now. Questions? Write to <a className="link" href={`mailto:${company.email}`}>{company.email}</a></p></div>
        <Blocks blocks={role} />
      </section>
    </>
  );
}
