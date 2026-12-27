import type { Metadata } from "next";
import Image from "next/image";
import { Cta, PageHead } from "@/components/ui";
import { team } from "@/lib/company";
export const metadata: Metadata = { title: "Our team" };
export default function Team() {
  return (
    <>
      <PageHead title="The people behind your loan" intro="Management, finance, lending, ESS and support at Amacha Credit." />
      <section className="section wrap"><ul className="team">{team.map((t) => <li key={t.slug}><Image src={`/img/team/${t.slug}.webp`} alt={t.name} width={640} height={800} sizes="(max-width:720px) 50vw, 310px" /><b>{t.name}</b><span>{t.role}</span></li>)}</ul></section>
      <Cta />
    </>
  );
}
