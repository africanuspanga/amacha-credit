import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Blocks, PageHead } from "@/components/ui";
import legal from "@/content/legal.json";
const titles = { privacy: "Privacy policy", terms: "Terms of use", dmca: "DMCA policy" };
type K = keyof typeof titles;
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(titles).map((slug) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { return { title: titles[(await params).slug as K] }; }
export default async function Legal({ params }: P) {
  const slug = (await params).slug as K;
  if (!titles[slug]) notFound();
  return <><PageHead title={titles[slug]} /><article className="section wrap"><Blocks blocks={legal[slug].slice(1)} /></article></>;
}
