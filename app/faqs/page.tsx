import type { Metadata } from "next";
import { Faq, PageHead } from "@/components/ui";
import { AskBox } from "@/components/chat";
import { faqs } from "@/lib/company";
export const metadata: Metadata = { title: "Help" };
export default function Faqs() {
  return (
    <>
      <PageHead title="Straight answers about borrowing" />
      <section className="section wrap two"><div className="sticky" style={{ display: "grid", gap: 24 }}><h2>Ask your own question</h2><p className="lede">In Kiswahili or English, at any hour.</p><AskBox /></div><Faq items={faqs} /></section>
    </>
  );
}
