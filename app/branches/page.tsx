import type { Metadata } from "next";
import Link from "next/link";
import { Cta, PageHead } from "@/components/ui";
import { BranchFinder } from "@/components/branch-finder";
import { branches, phone, tel } from "@/lib/company";
export const metadata: Metadata = { title: "Branches" };
export default function Branches() {
  const regions = [...new Set(branches.map((b) => b.region))].sort();
  return (
    <>
      <PageHead title={`${branches.length} branches across Tanzania`} intro="Open Monday to Friday 8:00 to 17:00 and Saturday 8:00 to 14:00." />
      <section className="section wrap"><BranchFinder initial="dodoma" /></section>
      <section className="wrap" style={{ paddingBottom: "clamp(72px,9vw,128px)" }}>
        <h2 style={{ marginBottom: 32 }}>By region</h2>
        {regions.map((r) => <div className="region" key={r}><h3>{r}</h3><ul>{branches.filter((b) => b.region === r).map((b) => (
          <li key={b.slug}><b><Link className="link" href={`/branches/${b.slug}`}>{b.name}</Link></b>{b.address.join(", ") || "Call for directions"}<br /><a className="num" href={tel(b.phones[0])}>{phone(b.phones[0])}</a></li>
        ))}</ul></div>)}
      </section>
      <Cta />
    </>
  );
}
