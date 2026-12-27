import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Chat } from "@/components/chat";
import { company, tel } from "@/lib/company";
export const metadata: Metadata = { title: "Assistant" };
export default function Assistant() {
  return (
    <>
      <div className="bar dark"><Header /></div>
      <h1 className="sr">Amacha assistant</h1>
      <div className="assistant-page">
        <aside className="aside">
          <h2 style={{ fontSize: 30 }}>Ask before you borrow</h2>
          <p style={{ color: "var(--ink-2)" }}>The assistant can work out instalments, show which documents to bring, find a branch and open the right application form.</p>
          <p style={{ color: "var(--ink-2)" }}>It cannot approve a loan or see your account. For that, speak to our staff.</p>
          <a className="btn2 num" href={tel(company.marketingPhone)}>Call {company.marketingPhone}</a>
        </aside>
        <Chat />
      </div>
    </>
  );
}
