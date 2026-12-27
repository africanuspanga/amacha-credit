import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { PageHead } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { OpenNow } from "@/components/open-now";
import { company, tel } from "@/lib/company";
export const metadata: Metadata = { title: "Contact" };
export default function Contact() {
  return (
    <>
      <PageHead title="Talk to us" intro="Call, write or come to head office in Mikocheni.">
        <div className="row"><a className="btn2 primary num" href={tel(company.marketingPhone)}>{company.marketingPhone}</a><a className="btn2" href={`mailto:${company.email}`}>{company.email}</a><a className="btn2" href={company.map} target="_blank" rel="noopener noreferrer"><MapPin size={17} strokeWidth={1.75} aria-hidden />Find us on Google Maps</a></div>
      </PageHead>
      <section className="section wrap two">
        <div style={{ display: "grid", gap: 24 }}>
          <a href={company.map} target="_blank" rel="noopener noreferrer" aria-label="Open Amacha Credit head office in Google Maps"><Image src="/img/head-office.webp" alt="Amacha Credit office with orange and blue entrance frames" width={640} height={450} sizes="480px" style={{ borderRadius: 18, width: "100%" }} /></a>
          <div className="summary num"><OpenNow /><dl>{company.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl><dl><div><dt>Marketing</dt><dd><a href={tel(company.marketingPhone)}>{company.marketingPhone}</a></dd></div><div><dt>Reception</dt><dd><a href={tel(company.receptionPhone)}>{company.receptionPhone}</a></dd></div></dl><p style={{ fontSize: 16, color: "var(--ink-2)" }}>{company.address.join(", ")}</p><a className="btn2 primary" href={company.map} target="_blank" rel="noopener noreferrer"><MapPin size={17} strokeWidth={1.75} aria-hidden />Get directions</a></div>
          <p><Link className="link" href="/branches">Find a branch near you</Link></p>
        </div>
        <div><h2 style={{ marginBottom: 28 }}>Send a message</h2><ContactForm to="customer support" /></div>
      </section>
    </>
  );
}
