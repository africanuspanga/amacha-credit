import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cta, PageHead } from "@/components/ui";
import { branches, company, statements, values } from "@/lib/company";
export const metadata: Metadata = { title: "About us" };
const timeline = [
  ["2010", "Registered on 28 May. The first branch opens in Njombe."],
  ["2013", "The Amacha Credit mark is registered as a service mark for lending."],
  ["2016", "Joins the Association of Tanzania Employers."],
  ["2024", "Anthony Maboto is in the first group of professionals certified as microfinance providers by the Bank of Tanzania."],
  ["2025", "Named Best Microfinance for Financial Inclusion in Africa. Loans go live on the ESS portal."],
  ["Today", `${branches.length} branches across the country, with the head office in Mikocheni, Dar es Salaam.`],
];
export default function About() {
  return (
    <>
      <PageHead title="Closing the gap between ambition and achievement" intro="Amacha Credit was founded in 2010 for creative, hard-working people that banks were not serving. That is still who we lend to." />
      <section className="section wrap two">
        <div className="sticky"><h2>How we got here</h2><p className="lede" style={{ marginTop: 20 }}>From one branch in Njombe to one of Tanzania’s leading microfinance institutions.</p></div>
        <ol className="tl">{timeline.map(([y, t]) => <li key={y}><b className="num">{y}</b><span>{t}</span></li>)}</ol>
      </section>
      <section className="wrap">
        <div className="cta dark" style={{ gridTemplateColumns: undefined }}>
          <div className="cta-copy">
            <h2>Anthony Masero Maboto</h2>
            <p className="lede">Founder, Managing Director and CEO. Born in Muhoji village in Mara Region, he founded Amacha Credit and also leads Udzungwa Bottlers.</p>
            <p className="lede">He was named among the Top 100 CEOs in Tanzania in 2025 and honoured at the African Excellence and Personality Awards in Accra.</p>
            <Link className="btn2" href="/about/team">Meet the whole team</Link>
          </div>
          <div className="cta-fig"><Image src="/img/cut/anthony-maboto.webp" alt="Anthony Masero Maboto" width={402} height={730} sizes="360px" /></div>
        </div>
      </section>
      <section className="section wrap">
        <div className="stmts">{statements.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        <h2 style={{ margin: "clamp(56px,7vw,96px) 0 32px" }}>What we hold ourselves to</h2>
        <ul className="vals">{values.map((v) => <li key={v}>{v}</li>)}</ul>
      </section>
      <section className="wrap two" style={{ paddingBottom: "clamp(72px,9vw,128px)" }}>
        <div className="head"><h2>Licensed and accountable</h2><p className="lede">You can check who we are before you borrow.</p></div>
        <dl className="summary" style={{ background: "none", padding: 0 }}><div className="summary"><dl style={{ border: 0, padding: 0 }}>
          {[["Bank of Tanzania licence", company.licence], ["Company registration", `No. ${company.registration}`], ["Industry body", "Tanzania Association of Microfinance Institutions"], ["Employer body", "Association of Tanzania Employers"]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl></div></dl>
      </section>
      <Cta />
    </>
  );
}
