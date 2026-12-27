import type { Metadata } from "next";
import { PageHead } from "@/components/ui";
import { ApplyForm } from "@/components/apply-form";
export const metadata: Metadata = { title: "Apply" };
export default async function Apply({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const s = (k: string) => (typeof q[k] === "string" ? (q[k] as string) : undefined);
  return (
    <>
      <PageHead title="Apply for a loan" intro="Four short steps. You will see your estimated instalment the whole way through." />
      <section className="section wrap"><ApplyForm key={`${s("loan")}-${s("amount")}-${s("months")}`} loan={s("loan")} amount={Number(s("amount")) || undefined} months={Number(s("months")) || undefined} /></section>
    </>
  );
}
