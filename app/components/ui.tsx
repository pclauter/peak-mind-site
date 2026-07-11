import { ReactNode } from "react";
import Image from "next/image";

export const BOOKING = "https://intakeq.com/booking/cmoama";
export const SITE = "https://www.peakmindclinic.com";

/* ---------- Structured data ---------- */

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

/* ---------- Layout primitives ---------- */

export function Hero({
  eyebrow,
  title,
  children,
  cta,
  chips,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  cta?: ReactNode;
  chips?: string[];
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-soft via-[#eaf3ef] to-[#e3eef6] py-16 md:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-brandgreen/10 blur-3xl"
      />
      <div className={`wrap relative ${image ? "grid items-center gap-12 md:grid-cols-[1.1fr_1fr]" : ""}`}>
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mb-5 max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight md:text-[3.4rem]">
            {title}
          </h1>
          {children && <div className="max-w-2xl text-lg text-muted">{children}</div>}
          {cta && <div className="mt-8 flex flex-wrap gap-3">{cta}</div>}
          {chips && (
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {chips.map((c) => (
                <li key={c} className="chip">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden className="text-brandgreen">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {c}
                </li>
              ))}
            </ul>
          )}
        </div>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
            <Image
              src={image}
              alt={imageAlt ?? ""}
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        )}
      </div>
    </section>
  );
}

export function Section({
  children,
  soft,
  id,
  eyebrow,
  title,
  lede,
  center,
  className = "",
}: {
  children?: ReactNode;
  soft?: boolean;
  id?: string;
  eyebrow?: string;
  title?: string;
  lede?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <section id={id} className={`${soft ? "bg-soft" : ""} py-16 md:py-20 ${className}`}>
      <div className="wrap">
        {(eyebrow || title) && (
          <div className={`mb-10 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>}
            {lede && <p className="mt-4 text-lg text-muted">{lede}</p>}
          </div>
        )}
        {children}
      </div>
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

export function ImgBox({
  caption,
  alt,
  src,
  imgAlt,
}: {
  caption?: string;
  alt?: boolean;
  src?: string;
  imgAlt?: string;
}) {
  return (
    <div className={`imgbox ${alt && !src ? "imgbox-alt" : ""}`}>
      {src && (
        <Image src={src} alt={imgAlt ?? caption ?? ""} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
      )}
      {caption && (
        <>
          {src && <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />}
          <span className="imgcap z-10">{caption}</span>
        </>
      )}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl border border-line bg-white p-8 shadow-card transition hover:-translate-y-1 hover:shadow-lift ${className}`}>
      {children}
    </div>
  );
}

export function CTABand({
  title,
  children,
  label,
  href = BOOKING,
  external = true,
}: {
  title: string;
  children: ReactNode;
  label: string;
  href?: string;
  external?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-navy-light py-16 text-center md:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -bottom-32 h-96 w-96 rounded-full bg-brandgreen/15 blur-3xl"
      />
      <div className="wrap relative">
        <h2 className="mb-4 text-3xl font-semibold text-white md:text-4xl">{title}</h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-[#cdd9e6]">{children}</p>
        <a className="btn-light" href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
          {label}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="max-w-3xl">
      {items.map((it, i) => (
        <details key={i} className="faq-item mb-3 rounded-2xl border border-line bg-white px-6">
          <summary className="cursor-pointer py-4 font-bold text-navy">{it.q}</summary>
          <p className="pb-5 text-muted">{it.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Checks({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
      {items.map((t, i) => (
        <li key={i} className="relative pl-8 before:absolute before:left-0 before:font-extrabold before:text-brandgreen before:content-['✓']">
          {t}
        </li>
      ))}
    </ul>
  );
}

/* ---------- New building blocks ---------- */

export function Steps({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="grid gap-6 md:grid-cols-3">
      {items.map((s, i) => (
        <li key={i} className="relative rounded-3xl border border-line bg-white p-8 shadow-card">
          <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brandgreen to-brandblue font-display text-lg font-bold text-white">
            {i + 1}
          </span>
          <h3 className="mb-2 text-xl font-semibold">{s.title}</h3>
          <p className="text-muted">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function PricingCards() {
  const fees = [
    { name: "Initial Psychiatric Evaluation", time: "About 90 minutes", price: "$395", note: "A comprehensive first visit covering history, development, sleep, and everything shaping your symptoms." },
    { name: "Medication Follow-Up", time: "About 25 minutes", price: "$185", note: "Unhurried follow-ups with time to ask questions and understand the reasoning behind your plan." },
    { name: "Extended Visit", time: "About 45 minutes", price: "$230", note: "Extended medication and therapy visits when more time is what the situation needs." },
  ];
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-3">
        {fees.map((f) => (
          <div key={f.name} className="flex flex-col rounded-3xl border border-line bg-white p-8 shadow-card">
            <h3 className="text-lg font-semibold">{f.name}</h3>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted">{f.time}</p>
            <p className="mb-4 font-display text-4xl font-semibold text-navy">{f.price}</p>
            <p className="text-sm text-muted">{f.note}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-3xl text-center text-muted">
        In-network with <strong>Aetna, Cigna, and Carelon</strong> through{" "}
        <a href="https://headway.co" target="_blank" rel="noopener" className="font-semibold text-brandgreen-dark underline">Headway</a>.
        For other plans, private pay fees apply and detailed superbills are provided for out-of-network reimbursement.
        All major credit cards and HSA/FSA cards accepted.
      </p>
    </div>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {items.map((c) => (
        <li key={c} className="chip">{c}</li>
      ))}
    </ul>
  );
}
