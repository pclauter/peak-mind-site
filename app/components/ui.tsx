import { ReactNode } from "react";

export const BOOKING = "https://intakeq.com/booking/cmoama";

export function Hero({
  eyebrow,
  title,
  children,
  cta,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  cta?: ReactNode;
}) {
  return (
    <section className="bg-gradient-to-br from-soft via-[#eaf3ef] to-[#e3eef6] py-20">
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mb-4 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-navy md:text-5xl">
          {title}
        </h1>
        {children && <div className="max-w-2xl text-lg text-muted">{children}</div>}
        {cta && <div className="mt-7 flex flex-wrap gap-3">{cta}</div>}
      </div>
    </section>
  );
}

export function Section({
  children,
  soft,
  className = "",
}: {
  children: ReactNode;
  soft?: boolean;
  className?: string;
}) {
  return (
    <section className={`${soft ? "bg-soft" : ""} py-16 ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function Split({
  children,
  reverse,
}: {
  children: [ReactNode, ReactNode];
  reverse?: boolean;
}) {
  return (
    <div className={`grid items-center gap-11 md:grid-cols-2 ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}>
      {children}
    </div>
  );
}

export function ImgBox({ caption, alt }: { caption: string; alt?: boolean }) {
  return (
    <div className={`imgbox ${alt ? "imgbox-alt" : ""}`}>
      <span className="imgcap">{caption}</span>
    </div>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border border-line bg-white p-7 shadow-card">{children}</div>;
}

export function CTABand({
  title,
  children,
  label,
}: {
  title: string;
  children: ReactNode;
  label: string;
}) {
  return (
    <section className="bg-gradient-to-br from-navy to-navy-light py-16 text-center text-white">
      <div className="wrap">
        <h2 className="mb-4 text-3xl font-bold text-white">{title}</h2>
        <p className="mx-auto mb-7 max-w-2xl text-[#cdd9e6]">{children}</p>
        <a className="btn-light" href={BOOKING} target="_blank" rel="noopener">{label}</a>
      </div>
    </section>
  );
}

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="max-w-3xl">
      {items.map((it, i) => (
        <details key={i} className="faq-item mb-3 rounded-xl border border-line bg-white px-5">
          <summary className="cursor-pointer py-4 font-bold text-navy">{it.q}</summary>
          <p className="pb-4 text-muted">{it.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Checks({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-7 gap-y-2 sm:grid-cols-2">
      {items.map((t, i) => (
        <li key={i} className="relative pl-8 before:absolute before:left-0 before:font-extrabold before:text-brandgreen before:content-['✓']">
          {t}
        </li>
      ))}
    </ul>
  );
}
