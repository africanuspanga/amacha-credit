import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cta, PageHead } from "@/components/ui";
import posts from "@/content/journal.json";
export const metadata: Metadata = { title: "Journal" };
const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export default function Journal() {
  return (
    <>
      <PageHead title="Guides and news" intro="How borrowing works in Tanzania, and what is happening at Amacha Credit." />
      <section className="section wrap posts">{posts.map((p) => (
        <Link key={p.slug} href={`/journal/${p.slug}`}><Image src={`/img/${p.image}.webp`} alt="" width={1200} height={800} sizes="(max-width:720px) 100vw, 640px" /><div><p className="meta">{p.category}, {fmt(p.date)}</p><h3>{p.title}</h3></div></Link>
      ))}</section>
      <Cta />
    </>
  );
}
