"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { company, tel } from "@/lib/company";

const links = [["Home", "/"], ["Loans", "/loans"], ["Calculator", "/calculator"], ["ESS", "/ess"], ["Branches", "/branches"], ["About", "/about"], ["Contact", "/contact"]];
const Logo = () => <Link href="/" className="logo"><Image src="/img/logo-dark.webp" alt="Amacha Credit home" width={535} height={369} sizes="80px" loading="eager" /></Link>;

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <header className="site-head">
      <Logo />
      <nav className="nav" aria-label="Main">
        {links.map(([l, h]) => <Link key={h} href={h} aria-current={(h === "/" ? path === "/" : path.startsWith(h)) ? "page" : undefined}>{l}</Link>)}
      </nav>
      <div className="head-cta">
        <a href={tel(company.marketingPhone)} className="num">{company.marketingPhone}</a>
        <Link href="/apply" className="btn2 primary">Apply</Link>
      </div>
      <button className="menu-btn" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}><Menu size={20} strokeWidth={1.75} /></button>
      {open && (
        <div className="menu sun" role="dialog" aria-modal="true" aria-label="Menu">
          <div style={{ display: "flex", alignItems: "center" }}>
            <Logo />
            <button autoFocus className="menu-btn" onClick={() => setOpen(false)} aria-label="Close menu"><X size={20} strokeWidth={1.75} /></button>
          </div>
          <nav aria-label="Mobile">
            {[...links, ["Journal", "/journal"], ["Let’s chat", "/assistant"]].map(([l, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{l}</Link>)}
          </nav>
          <div className="row"><Link href="/apply" className="btn2 primary" onClick={() => setOpen(false)}>Apply for a loan</Link><a className="btn2" href={tel(company.marketingPhone)}>{company.marketingPhone}</a></div>
        </div>
      )}
    </header>
  );
}
