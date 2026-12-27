"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function Btn({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="btn"><span>{children}</span><span aria-hidden><ArrowUpRight size={18} strokeWidth={1.75} /></span></Link>;
}
