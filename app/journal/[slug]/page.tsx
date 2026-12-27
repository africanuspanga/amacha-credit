import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Blocks, Cta, PageHead } from "@/components/ui";
import posts from "@/content/journal.json";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const s = (await params).slug; return { title: posts.find((p) => p.slug === s)?.title }; }
export default async function Post({ params }: P) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const first = p.blocks.findIndex(([t]) => t !== "h");
  return (
    <>
      <PageHead title={p.title} intro={`${p.category}, ${new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}`} />
      <article className="section wrap"><Blocks blocks={p.blocks.slice(Math.max(0, first))} /></article>
      <Cta />
    </>
  );
}
