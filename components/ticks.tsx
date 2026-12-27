"use client";
import { useState } from "react";
export function Ticks({ items }: { items: string[] }) {
  const [n, set] = useState<string[]>([]);
  return (
    <div>
      <div className="ticks">
        {items.map((d) => <label key={d}><input type="checkbox" checked={n.includes(d)} onChange={() => set(n.includes(d) ? n.filter((x) => x !== d) : [...n, d])} /><span>{d}</span></label>)}
      </div>
      <p className="fine" style={{ marginTop: 16 }} aria-live="polite">{n.length === items.length ? "You have everything. Bring it to any branch." : `${n.length} of ${items.length} ready`}</p>
    </div>
  );
}
