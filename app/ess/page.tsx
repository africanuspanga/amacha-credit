import type { Metadata } from "next";
import Image from "next/image";
import { Cta, PageHead } from "@/components/ui";
import { company, essSteps, tel } from "@/lib/company";
export const metadata: Metadata = { title: "Borrow through ESS" };
export default function Ess() {
  return (
    <>
      <PageHead title="Borrow from the government ESS portal" intro="If you work for the Government of Tanzania, you can choose Amacha Credit in e-Mkopo and send your request online.">
        <div className="row"><a className="btn2 primary" href={company.ess} target="_blank" rel="noopener noreferrer">Open the ESS portal</a><a className="btn2 num" href={tel(company.marketingPhone)}>Get help on {company.marketingPhone}</a></div>
      </PageHead>
      <section className="section wrap two">
        <div className="sticky" style={{ display: "grid", gap: 24 }}>
          <h2>Five steps, start to finish</h2>
          <Image src="/img/team/maureen-mlula.webp" alt="Maureen Mlula" width={640} height={800} sizes="260px" style={{ width: 240, borderRadius: 18 }} />
          <p style={{ color: "var(--ink-2)" }}>Maureen Mlula leads our ESS team. If a step doesn’t work, call and we will go through it with you.</p>
        </div>
        <div>
          <ol className="steps">{essSteps.map(([t, d]) => <li key={t}><b style={{ fontSize: 20 }}>{t}</b><span style={{ fontSize: 17 }}>{d}</span></li>)}</ol>
          <p className="fine" style={{ marginTop: 24 }}>The amount, term and interest you see in the ESS catalogue are the ones that apply to a loan requested there. Never share your ESS password with anyone, including our staff.</p>
        </div>
      </section>
      <Cta title="Prefer to talk it through? Start here instead" href="/apply?loan=mipango" />
    </>
  );
}
