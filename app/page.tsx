import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Bands, Btn, Cta, Faq, LoanGrid } from "@/components/ui";
import { Calculator } from "@/components/calculator";
import { BranchFinder } from "@/components/branch-finder";
import { AskBox } from "@/components/chat";
import { branches, company, essSteps, faqs, team } from "@/lib/company";
import { repayment, tzs } from "@/lib/calc";

const lineup = ["leny-adony", "nizar-badru", "getrude-mpanda", "maureen-mlula", "lucia-kityamwi"].map((s) => team.find((t) => t.slug === s)!);
const dims: Record<string, [number, number]> = { "leny-adony": [501, 779], "nizar-badru": [517, 788], "getrude-mpanda": [429, 793], "maureen-mlula": [567, 777], "lucia-kityamwi": [423, 777] };

export default function Home() {
  const offer = repayment(5_000_000, 12);
  return (
    <>
      <div className="panel hero dark">
        <Header />
        <Bands />
        <div className="hero-in">
          <div className="hero-copy">
            <h1 className="rise">Loans up to 250 million, in 24 hours</h1>
            <p className="lede rise d1">For teachers and nurses, retirees and business owners across Tanzania. Interest is 3.5% a month on the reducing balance, so it falls with every instalment.</p>
            <div className="row rise d2"><Btn href="/apply">Apply for a loan</Btn><Link href="#calculator" className="btn2">Work out repayments</Link></div>
          </div>
          <div className="hero-fig">
            <Image className="person" src="/img/cut/theresia-fungo.webp" alt="Theresia Fungo, Loan Manager at Amacha Credit" width={528} height={783} sizes="(max-width:720px) 300px, 480px" quality={88} preload />
            <div className="nametag">Theresia Fungo<span>Loan Manager</span></div>
            <div className="offer num rise d3">
              <span className="t">Mipango Loan</span>
              <div className="big">TZS 5,000,000</div>
              <dl><div><dt>Each month</dt><dd>{tzs(offer.monthly)}</dd></div><div><dt>For</dt><dd>12 months</dd></div></dl>
            </div>
          </div>
        </div>
        <div className="dock num">
          <div><strong>2010</strong><span>Lending since</span></div>
          <div><strong>{branches.length}</strong><span>Branches countrywide</span></div>
          <div><strong>15,000+</strong><span>Borrowers</span></div>
          <div><strong>3.5%</strong><span>A month, reducing</span></div>
          <div className="award"><Image src="/img/award.webp" alt="" width={411} height={406} sizes="80px" /><span><b>Best Microfinance for Financial Inclusion in Africa</b>Africa Banking and Insurance Awards 2025</span></div>
        </div>
      </div>

      <section className="section wrap calc-sec" id="calculator">
        <div className="head on-light">
          <h2>Know the cost before you sign</h2>
          <p className="lede">You pay interest only on what you still owe. Move the sliders and watch the orange part shrink, month after month.</p>
          <p className="lede">Most loans run for up to 12 months. If you need longer, your branch can arrange it.</p>
        </div>
        <Calculator />
      </section>

      <section className="wrap">
        <div className="head split"><h2>Four loans, each made for a different kind of income</h2><p className="lede">A salary, a government post, a pension or a business. Start with how you earn and the right loan follows.</p></div>
        <LoanGrid />
      </section>

      <section className="section wrap">
        <div className="ess on-light">
          <div className="head" style={{ margin: 0 }}>
            <h2>Work for the Government? Apply from the ESS portal</h2>
            <p className="lede">Amacha Credit is listed in e-Mkopo. Sign in with your check number, choose us and send your request without visiting a branch.</p>
            <div className="row"><Btn href="/ess">See the full guide</Btn><a className="btn2" href={company.ess} target="_blank" rel="noopener noreferrer">Open ESS</a></div>
          </div>
          <ol className="steps">{essSteps.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
        </div>
      </section>

      <section className="wrap">
        <div className="head split"><h2>From Arusha to Mtwara, someone is near you</h2><p className="lede">We opened in Njombe in 2010. Today you can sit down with us in {branches.length} branches.</p></div>
        <BranchFinder />
      </section>

      <section className="section wrap">
        <div className="wall dark">
          <Bands />
          <div className="head"><h2>You deal with a person, not a queue number</h2><p className="lede" style={{ color: "rgba(255,255,255,.86)" }}>These are some of the people who handle loans at Amacha Credit, at head office and through ESS.</p><Link className="btn2" style={{ justifySelf: "start" }} href="/about/team">Meet the team</Link></div>
          <div className="lineup">
            {lineup.map((t) => <figure key={t.slug}><Image src={`/img/cut/${t.slug}.webp`} alt={t.name} width={dims[t.slug][0]} height={dims[t.slug][1]} sizes="300px" /><figcaption>{t.name}<span>{t.role}</span></figcaption></figure>)}
          </div>
        </div>
      </section>

      <section className="wrap ask" style={{ paddingBottom: "clamp(72px,9vw,128px)" }}>
        <div className="head" style={{ margin: 0 }}>
          <h2>Uliza kwa Kiswahili, or ask in English</h2>
          <p className="lede">Our assistant works out instalments, lists the documents you need and finds your branch, at any hour.</p>
          <Link href="/assistant" className="link" style={{ justifySelf: "start" }}>Open the full assistant</Link>
        </div>
        <div className="sample"><AskBox /></div>
      </section>

      <section className="wrap two" style={{ paddingBottom: "clamp(72px,9vw,128px)" }}>
        <div className="head sticky"><h2>Questions people ask us</h2><p className="lede">Can’t find yours? Call <a className="link num" href="tel:+255621389393">{company.marketingPhone}</a></p></div>
        <Faq items={faqs.slice(0, 6)} />
      </section>
      <Cta />
    </>
  );
}
