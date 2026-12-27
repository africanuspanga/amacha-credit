"use client";
import { useEffect, useState } from "react";

function status() {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Dar_es_Salaam", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const v = (t: string) => p.find((x) => x.type === t)!.value;
  const day = v("weekday"), h = +v("hour") + +v("minute") / 60;
  const close = day === "Sun" ? 0 : day === "Sat" ? 14 : 17;
  if (h >= 8 && h < close) return { open: true, text: `Branches are open until ${close}:00` };
  const today = close > 0 && h < 8;
  const next = today ? "today" : day === "Sat" || (day === "Sun") ? "on Monday" : "tomorrow";
  return { open: false, text: `Closed now. Open ${next} at 8:00` };
}
export function OpenNow() {
  const [s, set] = useState<ReturnType<typeof status> | null>(null);
  useEffect(() => { set(status()); const t = setInterval(() => set(status()), 60_000); return () => clearInterval(t); }, []);
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 26 }}>
      {s && <><i style={{ width: 8, height: 8, borderRadius: 4, background: s.open ? "#4cc38a" : "#eb632b" }} aria-hidden />{s.text}</>}
    </span>
  );
}
