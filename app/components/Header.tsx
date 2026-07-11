"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

const BOOKING = "https://intakeq.com/booking/cmoama";

const services = [
  { href: "/child-adolescent", label: "Child & Adolescent" },
  { href: "/adults", label: "Adults in Tech & Engineering" },
  { href: "/athletes", label: "Athletes & Performance" },
];

const links = [
  { href: "/about", label: "About" },
  { href: "/consulting", label: "Consulting" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const cls = (href: string) =>
    `font-semibold transition hover:text-brandgreen ${pathname === href ? "text-brandgreen-dark" : "text-navy"}`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      {/* Utility bar */}
      <div className="hidden bg-navy-dark text-[13px] text-white/85 md:block">
        <div className="wrap flex items-center justify-between py-1.5">
          <span>1801 West Koenig Lane, Austin, TX 78756 · In-person &amp; telehealth across Texas</span>
          <span className="font-semibold text-white">
            Now accepting new patients · In-network with Aetna, Cigna &amp; Carelon via Headway
          </span>
        </div>
      </div>

      <nav aria-label="Main" className="wrap flex items-center justify-between gap-4 py-3">
        <Link href="/" className="shrink-0" aria-label="Peak Mind Psychiatry — Home">
          <Image src="/logo.png" alt="Peak Mind Psychiatry" width={220} height={64} className="h-11 w-auto" priority />
        </Link>

        <button
          className="rounded-lg p-2 text-navy md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            )}
          </svg>
        </button>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-7 md:flex">
          <li><Link href="/" className={cls("/")}>Home</Link></li>
          <li className="group relative">
            <button className="inline-flex cursor-default items-center gap-1 font-semibold text-navy transition group-hover:text-brandgreen" aria-haspopup="true">
              Services
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-4 opacity-0 transition duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="w-72 rounded-2xl border border-line bg-white p-2 shadow-lift">
                {services.map((s) => (
                  <Link key={s.href} href={s.href} className="block rounded-xl px-4 py-3 font-semibold text-navy hover:bg-soft hover:text-brandgreen-dark">
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>
          </li>
          {links.map((l) => (
            <li key={l.href}><Link href={l.href} className={cls(l.href)}>{l.label}</Link></li>
          ))}
          <li>
            <a className="btn !px-6 !py-2.5" href={BOOKING} target="_blank" rel="noopener">Book an appointment</a>
          </li>
        </ul>
      </nav>

      {/* Mobile panel */}
      {open && (
        <div className="border-t border-line bg-white px-6 pb-6 pt-3 md:hidden">
          <ul className="flex flex-col gap-1">
            <li><Link onClick={() => setOpen(false)} href="/" className="block rounded-xl px-3 py-2.5 font-semibold text-navy hover:bg-soft">Home</Link></li>
            <li className="mt-2 px-3 text-xs font-bold uppercase tracking-widest text-muted">Services</li>
            {services.map((s) => (
              <li key={s.href}>
                <Link onClick={() => setOpen(false)} href={s.href} className="block rounded-xl px-3 py-2.5 font-semibold text-navy hover:bg-soft">{s.label}</Link>
              </li>
            ))}
            <li className="mt-1 border-t border-line pt-2" />
            {links.map((l) => (
              <li key={l.href}>
                <Link onClick={() => setOpen(false)} href={l.href} className="block rounded-xl px-3 py-2.5 font-semibold text-navy hover:bg-soft">{l.label}</Link>
              </li>
            ))}
            <li className="mt-3">
              <a className="btn w-full" href={BOOKING} target="_blank" rel="noopener">Book an appointment</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
