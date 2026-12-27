"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { getLoan, type LoanSlug } from "@/lib/loans";
import { branches } from "@/lib/company";
import { repayment, tzs } from "@/lib/calc";

type Promo = { href: string; tone: "white" | "night" | "peach" | "blue"; label: string; title: string; small: string; big: string; art: React.ReactNode };

const photo = (src: string, focus: string) => <Image src={src} alt="" fill loading="eager" sizes="(max-width:900px) 420px, 300px" style={{ objectFit: "cover", objectPosition: focus }} />;
const loan = (slug: LoanSlug, tone: Promo["tone"], title: string, focus: string): Promo => {
  const l = getLoan(slug)!;
  return { href: `/loans/${slug}`, tone, label: l.swahili, title, small: `${l.name}, up to`, big: tzs(l.max), art: photo(l.image, focus) };
};
const sample = repayment(1_000_000, 12);

const promos: Promo[] = [
  loan("salary", "white", "School fees are due before payday", "58% 20%"),
  loan("corporate", "night", "Use your title deed, keep the property", "50% 15%"),
  loan("mipango", "peach", "Teachers and nurses, this one is yours", "78% 40%"),
  { href: "/ess", tone: "blue", label: "Kwa watumishi wa umma", title: "Find us inside e-Mkopo", small: "Government employees", big: "Apply in ESS", art: <Image className="cutout" src="/img/cut/maureen-mlula.webp" alt="" width={567} height={777} loading="eager" sizes="300px" /> },
  loan("pensioner", "white", "Retired from work, not from plans", "52% 25%"),
  { href: "/calculator", tone: "night", label: "Kikokotoo cha mkopo", title: `Borrow ${tzs(1_000_000)} for 12 months`, small: "Pay each month", big: tzs(sample.monthly),
    art: <div className="promo-bars">{sample.schedule.map((s) => <span key={s.month}><i style={{ flexGrow: s.interest }} /><i style={{ flexGrow: s.principal }} /></span>)}</div> },
  { href: "/branches", tone: "peach", label: "Matawi yetu", title: "From Arusha to Mtwara, come and sit with us", small: "Across Tanzania", big: `${branches.length} branches`, art: photo("/img/head-office.webp", "70% 50%") },
];

const Card = ({ p, copy }: { p: Promo; copy?: boolean }) => (
  <Link href={p.href} className={`promo ${p.tone}`} tabIndex={copy ? -1 : undefined}>
    <div className="promo-in">
      <div className="promo-copy">
        <span className="promo-label">{p.label}</span>
        <h2>{p.title}</h2>
        <p className="num"><span>{p.small}</span><b>{p.big}</b></p>
      </div>
      <div className="promo-art">{p.art}</div>
      <span className="circ" aria-hidden><ArrowUpRight size={18} strokeWidth={1.75} /></span>
    </div>
  </Link>
);

/** Scrolls up beside the headline on desktop. Below it on phones and tablets, as a row you can swipe. */
export function Promos() {
  const [paused, setPaused] = useState(false);
  const view = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = view.current;
    if (!el || paused || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const narrow = matchMedia("(max-width:900px)");
    let seen = false;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.6 });
    io.observe(el);
    const t = setInterval(() => {
      if (!narrow.matches || !seen) return;
      const cards = [...el.querySelectorAll<HTMLElement>(".promo-set:first-child .promo")];
      const step = cards[1].offsetLeft - cards[0].offsetLeft;
      const next = Math.round(el.scrollLeft / step) + 1;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      el.scrollTo({ left: end ? 0 : next * step, behavior: "smooth" });
    }, 4500);
    // Once someone swipes, the row is theirs.
    const hold = () => setPaused(true);
    el.addEventListener("touchstart", hold, { passive: true });
    return () => { clearInterval(t); io.disconnect(); el.removeEventListener("touchstart", hold); };
  }, [paused]);

  return (
    <section className="promos" aria-label="What we offer" data-paused={paused}>
      <div className="promo-view" ref={view} onBlur={() => { if (view.current) view.current.scrollTop = 0; }}>
        <div className="promo-track">
          <div className="promo-set">{promos.map((p) => <Card key={p.href} p={p} />)}</div>
          <div className="promo-set" aria-hidden inert>{promos.map((p) => <Card key={p.href} p={p} copy />)}</div>
        </div>
      </div>
      <button className="promo-pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Play the offers" : "Pause the offers"}>{paused ? <Play size={16} strokeWidth={2} /> : <Pause size={16} strokeWidth={2} />}</button>
    </section>
  );
}
