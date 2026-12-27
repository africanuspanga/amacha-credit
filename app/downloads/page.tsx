import type { Metadata } from "next";
import { Download } from "lucide-react";
import { PageHead } from "@/components/ui";
export const metadata: Metadata = { title: "Downloads" };
const U = "https://amachacredit.co.tz/wp-content/uploads/";
const files = [["Company profile", "22 pages, English", "2025/11/FINAL-COMPANY-PROFILE.pdf"], ["Complaints guide", "6 pages, Kiswahili", "2025/01/MWONGOZO-mwongozo.pdf"], ["Now on ESS", "Flyer, Kiswahili", "2025/01/Sasa-Tunapatikana-ESS.pdf"], ["Serve yourself on ESS", "Flyer, Kiswahili", "2025/01/Jihudumie.pdf"], ["Borrow up to TZS 250,000,000", "Flyer, Kiswahili", "2025/01/MKOPO-PAKA-250M.pdf"]];
export default function Downloads() {
  return (
    <>
      <PageHead title="Downloads" />
      <section className="section wrap"><div className="others">{files.map(([t, d, f]) => <a key={f} href={U + f} target="_blank" rel="noopener noreferrer"><h3>{t}</h3><p>{d}</p><p>PDF</p><span className="circ" aria-hidden><Download size={18} strokeWidth={1.75} /></span></a>)}</div></section>
    </>
  );
}
