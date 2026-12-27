import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta, PageHead } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { OpenNow } from "@/components/open-now";
import { branches, company, phone, tel } from "@/lib/company";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => branches.map((b) => ({ slug: b.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const s = (await params).slug; return { title: `${branches.find((b) => b.slug === s)?.name} branch` }; }

export default async function BranchPage({ params }: P) {
  const { slug } = await params;
  const b = branches.find((x) => x.slug === slug);
  if (!b) notFound();
  const near = branches.filter((x) => x.slug !== b.slug && !(x.lat === b.lat && x.lng === b.lng)).map((x) => ({ x, d: (x.lat - b.lat) ** 2 + (x.lng - b.lng) ** 2 })).sort((a, c) => a.d - c.d).slice(0, 3);
  return (
    <>
      <PageHead title={`${b.name} branch`} intro={b.address.join(", ") || "Call the branch for directions."}>
        <div className="row"><a className="btn2 primary num" href={tel(b.phones[0])}>Call {phone(b.phones[0])}</a><a className="btn2" target="_blank" rel="noopener noreferrer" href={b.slug === "corporate" ? company.map : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Amacha Credit ${b.name} Tanzania`)}`}>Open in Google Maps</a></div>
      </PageHead>
      <section className="section wrap two">
        <div style={{ display: "grid", gap: 32 }}>
          <div className="summary num"><OpenNow /><dl>{company.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl><dl>{b.phones.map((p) => <div key={p}><dt>Phone</dt><dd><a href={tel(p)}>{phone(p)}</a></dd></div>)}<div><dt>Email</dt><dd style={{ overflowWrap: "anywhere" }}><a href={`mailto:${b.email}`}>{b.email}</a></dd></div></dl></div>
          <div><h3 style={{ marginBottom: 12 }}>Closest other branches</h3><ul style={{ display: "grid", gap: 8 }}>{near.map(({ x }) => <li key={x.slug}><Link className="link" href={`/branches/${x.slug}`}>{x.name}</Link>, {x.region}</li>)}</ul></div>
        </div>
        <div><h2 style={{ marginBottom: 28 }}>Write to the branch</h2><ContactForm to={`the ${b.name} branch`} /></div>
      </section>
      <Cta />
    </>
  );
}
