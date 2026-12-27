"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { branches, phone, tel } from "@/lib/company";

// Projection matches public/img/tz.svg
const W = 684, H = 657, L = 29.2, T = -0.9, K = 60;

export function BranchFinder({ initial = "njombe" }: { initial?: string }) {
  const [q, setQ] = useState("");
  const [slug, setSlug] = useState(initial);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return [...branches].sort((a, b) => a.name.localeCompare(b.name)).filter((b) => !s || [b.name, b.region, ...b.address].some((x) => x.toLowerCase().includes(s)));
  }, [q]);
  const b = branches.find((x) => x.slug === slug)!;
  return (
    <div className="finder">
      <div>
        <label className="search"><Search size={18} strokeWidth={1.75} aria-hidden /><span className="sr">Search branches</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Town or region" /></label>
        <ul className="b-list">
          {list.map((x) => <li key={x.slug}><button aria-pressed={x.slug === slug} onClick={() => setSlug(x.slug)}>{x.name}<span>{x.region}</span></button></li>)}
          {!list.length && <li style={{ padding: "20px 12px", color: "var(--mute)" }}>No branch matches that. Try a region, like Tanga or Ruvuma.</li>}
        </ul>
        <div className="b-card dark" aria-live="polite">
          <h3>{b.name} branch</h3>
          <address>{b.address.length ? b.address.join(", ") : "Call the branch for directions"}</address>
          <div className="row num" style={{ gap: 20 }}>{b.phones.map((p) => <a key={p} href={tel(p)}>{phone(p)}</a>)}<a href={`/branches/${b.slug}`} style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>Branch details</a></div>
        </div>
      </div>
      <div className="map">
        <Image src="/img/tz.svg" alt="Map of Tanzania showing Amacha Credit branches" width={W} height={H} unoptimized />
        {branches.filter((x) => x.slug !== "corporate").map((x) => (
          <button key={x.slug} className="pin" aria-label={`${x.name} branch`} title={x.name} aria-pressed={x.slug === slug || (slug === "corporate" && x.slug === "kinondoni")} onClick={() => setSlug(x.slug)}
            style={{ left: `${(((x.lng - L) * K) / W) * 100}%`, top: `${(((T - x.lat) * K) / H) * 100}%` }} />
        ))}
      </div>
    </div>
  );
}
