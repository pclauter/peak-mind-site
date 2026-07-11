"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const BOOKING = "https://intakeq.com/booking/cmoama";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-wrap items-center justify-between gap-4 px-6 py-3">
        <Link href="/" className="shrink-0">
          <Image src="/logo.png" alt="Peak Mind Psychiatry" width={220} height={64} className="h-11 w-auto" priority />
        </Link>

        <button
          className="text-2xl text-navy md:hidden"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>

        <ul
          className={`${
            open ? "flex" : "hidden"
          } absolute inset-x-4 top-[70px] flex-col gap-4 rounded-2xl border border-line bg-white p-4 shadow-card md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <li><Link href="/" className="font-semibold text-navy hover:text-brandgreen">Home</Link></li>
          <li className="group relative">
            <span className="cursor-default font-semibold text-navy">Services ▾</span>
            <div className="mt-2 flex flex-col gap-1 pl-3 md:absolute md:left-[-14px] md:mt-3 md:hidden md:min-w-[230px] md:rounded-xl md:border md:border-line md:bg-white md:p-2 md:pl-2 md:shadow-card md:group-hover:block">
              <Link href="/child-adolescent" className="rounded-lg px-3 py-2 hover:bg-soft hover:text-brandgreen-dark">Child &amp; Adolescent</Link>
              <Link href="/adults" className="rounded-lg px-3 py-2 hover:bg-soft hover:text-brandgreen-dark">Adults in Tech &amp; Engineering</Link>
              <Link href="/athletes" className="rounded-lg px-3 py-2 hover:bg-soft hover:text-brandgreen-dark">Athletes &amp; Performance</Link>
            </div>
          </li>
          <li><Link href="/about" className="font-semibold text-navy hover:text-brandgreen">About</Link></li>
          <li><Link href="/consulting" className="font-semibold text-navy hover:text-brandgreen">Consulting</Link></li>
          <li><Link href="/contact" className="font-semibold text-navy hover:text-brandgreen">Contact</Link></li>
          <li><a className="btn" href={BOOKING} target="_blank" rel="noopener">Book an appointment</a></li>
        </ul>
      </nav>
    </header>
  );
}
