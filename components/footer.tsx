import Link from "next/link";
import Image from "next/image";
import { company, tel } from "@/lib/company";
import { loans } from "@/lib/loans";
import { OpenNow } from "./open-now";

export function Footer() {
  return (
    <footer className="foot sun">
      <div className="wrap">
        <div className="foot-grid">
          <div style={{ display: "grid", gap: 20, alignContent: "start", justifyItems: "start" }}>
            <Image className="foot-logo" src="/img/logo-dark.webp" alt="Amacha Credit" width={535} height={369} sizes="140px" />
            <p style={{ maxWidth: "24em" }}>{company.address.join(", ")}</p>
            <OpenNow />
          </div>
          <div><h4>Loans</h4><ul>
            {loans.map((l) => <li key={l.slug}><Link href={`/loans/${l.slug}`}>{l.name}</Link></li>)}
            <li><Link href="/calculator">Loan calculator</Link></li><li><Link href="/ess">Borrow through ESS</Link></li><li><Link href="/apply">Apply online</Link></li>
          </ul></div>
          <div><h4>Company</h4><ul>
            {[["About us", "/about"], ["Our team", "/about/team"], ["Branches", "/branches"], ["Community", "/community"], ["Careers", "/careers"], ["Journal", "/journal"], ["Downloads", "/downloads"]].map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}
          </ul></div>
          <div><h4>Get help</h4><ul>
            <li><a className="num" href={tel(company.marketingPhone)}>{company.marketingPhone}</a></li>
            <li><a className="num" href={tel(company.receptionPhone)}>{company.receptionPhone}</a></li>
            <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li><Link href="/assistant">Let’s chat</Link></li>
            <li><Link href="/faqs">Questions and answers</Link></li>
            <li><Link href="/complaints">Make a complaint</Link></li>
          </ul></div>
        </div>
        <div className="foot-end">
          <span>© 2026 {company.legal}. Licensed by the Bank of Tanzania, {company.licence}</span>
          <span className="row" style={{ gap: 20 }}>
            {Object.entries(company.social).map(([n, u]) => <a key={n} href={u} target="_blank" rel="noopener noreferrer">{n}</a>)}
            <Link href="/legal/privacy">Privacy</Link><Link href="/legal/terms">Terms</Link><Link href="/legal/dmca">DMCA</Link>
          </span>
          <span style={{ flexBasis: "100%" }}>Design concept prepared for Amacha Credit. This is not the official website, and forms here do not send or store anything</span>
        </div>
      </div>
    </footer>
  );
}
