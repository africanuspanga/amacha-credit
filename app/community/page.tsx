import type { Metadata } from "next";
import Image from "next/image";
import { Blocks, PageHead } from "@/components/ui";
import posts from "@/content/journal.json";
export const metadata: Metadata = { title: "Community" };
export default function Community() {
  const p = posts.find((x) => x.slug === "international-womens-day-2024")!;
  return (
    <>
      <PageHead title="Beyond lending" intro="Opportunity should reach everyone, inside our offices and in the towns we serve." />
      <section className="section wrap"><div className="gallery">{["csr-2", "csr-3", "csr-1"].map((i, n) => <Image key={i} src={`/img/${i}.webp`} alt={["Staff gathered outside the office in matching purple dresses", "Staff celebrating with raised arms", "Colleagues cutting a celebration cake"][n]} width={1100} height={1094} sizes="(max-width:720px) 100vw, 420px" />)}</div></section>
      <section className="wrap two" style={{ paddingBottom: "clamp(72px,9vw,128px)" }}><h2>International Women’s Day 2024</h2><Blocks blocks={p.blocks.slice(1)} /></section>
    </>
  );
}
