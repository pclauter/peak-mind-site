import type { Metadata } from "next";
import Link from "next/link";
import { Hero, Section, Split, ImgBox, Card, CTABand, Steps, PricingCards, FAQ, JsonLd, faqSchema, BOOKING } from "./components/ui";

export const metadata: Metadata = {
  title: "Psychiatric Care in Austin, TX | Peak Mind Psychiatry",
  description:
    "Comprehensive psychiatric evaluations, medication management, and personalized mental health care for children, adults, professionals, and athletes in Austin, TX — with secure telehealth across Texas.",
  alternates: { canonical: "/" },
};

const services = [
  {
    title: "Child & Adolescent",
    href: "/child-adolescent",
    body: "Evaluations and evidence-based care for ADHD, anxiety, autism, depression, emotional regulation, and behavioral challenges in kids and teens.",
    icon: (
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 5a3 3 0 100 6 3 3 0 000-6z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" fill="none" />
    ),
  },
  {
    title: "Adults in Tech & Engineering",
    href: "/adults",
    body: "Comprehensive adult ADHD evaluations and thoughtful medication management for engineers, developers, founders, and high-performing professionals.",
    icon: (
      <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 6l-2 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    ),
  },
  {
    title: "Athletes & Performance",
    href: "/athletes",
    body: "Performance-focused psychiatric care for runners, cyclists, triathletes, and athletes navigating ADHD, anxiety, burnout, sleep, and fueling.",
    icon: (
      <path d="M12 4a3 3 0 110 6 3 3 0 010-6zM5 21l3-6 4-2m0 0l1-4 4 1m-5 3l3 3 4-1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    ),
  },
];

const steps = [
  { title: "Book online in minutes", body: "No referral required. Choose a time that works for you and complete intake paperwork securely online before your visit." },
  { title: "A real 90-minute evaluation", body: "Your first visit is a comprehensive evaluation — history, development, sleep, work or school, and everything shaping your symptoms." },
  { title: "A plan that fits your life", body: "Clear diagnosis, clear reasoning, and an individualized treatment plan — with unhurried follow-ups in person or via telehealth." },
];

const faqs = [
  { q: "Do I need a referral?", a: "No referral is required. You can schedule your comprehensive psychiatric evaluation directly online." },
  { q: "How soon can I be seen?", a: "Most new patients can be seen within one to two weeks." },
  { q: "Do you take insurance?", a: "Peak Mind is in-network with Aetna, Cigna, and Carelon through Headway. For other plans, private pay fees apply and detailed superbills are provided for out-of-network reimbursement." },
  { q: "Do you offer telehealth?", a: "Yes. In-person appointments are available in Central Austin, and secure telehealth appointments are available throughout Texas." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <Hero
        eyebrow="Comprehensive Psychiatric Care · Austin, TX"
        title="Thoughtful Psychiatric Care in Austin for Kids, Professionals, and Athletes"
        image="/images/home/hero.avif"
        imageAlt="Comprehensive psychiatric evaluation and personalized mental health care in Austin"
        cta={
          <>
            <a className="btn" href={BOOKING} target="_blank" rel="noopener">Book an appointment</a>
            <Link className="btn-outline" href="/about">Meet Peter</Link>
          </>
        }
        chips={[
          "Board-certified PMHNP",
          "90-minute evaluations",
          "In-network with Aetna, Cigna & Carelon",
          "Telehealth across Texas",
        ]}
      >
        <p>
          Peak Mind Psychiatry provides comprehensive psychiatric evaluations, medication management, and personalized
          mental health care in Austin, Texas, with secure telehealth available across Texas.
        </p>
      </Hero>

      <Section>
        <Split>
          <div>
            <p className="eyebrow">The Whole Picture</p>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl">Thoughtful care starts with understanding the whole picture</h2>
            <p className="mb-4">
              We help children, adolescents, adults, professionals, and athletes better understand what&rsquo;s affecting focus,
              mood, anxiety, behavior, performance, and daily life—so treatment can be clear, thoughtful, and individualized.
            </p>
            <p className="mb-4">
              Mental health symptoms rarely have a single cause. Difficulty focusing could be ADHD, anxiety, poor sleep,
              burnout, autism, depression—or several of these happening together.
            </p>
            <p>
              Rather than rushing toward medication, every comprehensive evaluation is designed to understand how biological,
              psychological, developmental, and environmental factors work together.
            </p>
          </div>
          <ImgBox src="/images/home/whole-picture.jpg" imgAlt="Family-centered psychiatric care for children, adolescents, adults, and athletes in Austin" />
        </Split>
      </Section>

      <Section soft center eyebrow="Our Services" title="Specialized mental health care for every stage of life">
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <Card key={s.href}>
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brandgreen to-brandblue text-white">
                <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden>{s.icon}</svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">{s.title}</h3>
              <p className="mb-4 text-muted">{s.body}</p>
              <Link href={s.href} className="font-bold text-brandgreen-dark hover:underline">Learn more →</Link>
            </Card>
          ))}
        </div>
      </Section>

      <Section center eyebrow="Getting Started" title="How it works" lede="From first click to a clear plan — a simple, transparent process.">
        <Steps items={steps} />
      </Section>

      <Section soft>
        <Split reverse>
          <div>
            <p className="eyebrow">Systems Thinking</p>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl">Systems thinking meets personalized mental health care</h2>
            <p className="mb-4">
              Before becoming a Psychiatric Mental Health Nurse Practitioner, Peter Clauter worked as a mechanical engineer.
              That systems-based mindset continues to shape every evaluation.
            </p>
            <p className="mb-5">
              Rather than making assumptions, Peter carefully examines the many factors influencing attention, mood, behavior,
              performance, and emotional wellbeing before recommending treatment.
            </p>
            <Link className="btn-outline" href="/about">Learn more about Peter</Link>
          </div>
          <ImgBox src="/images/home/peter.avif" imgAlt="Peter Clauter, PMHNP-BC, founder of Peak Mind Psychiatry in Austin, Texas" caption="Peter Clauter, PMHNP-BC · Founder" />
        </Split>
      </Section>

      <Section center eyebrow="Transparent Pricing" title="Clear, transparent fees" lede="No surprises. You'll always know exactly what a visit costs before you book.">
        <PricingCards />
      </Section>

      <Section soft eyebrow="Common Questions" title="Frequently asked questions">
        <FAQ items={faqs} />
      </Section>

      <CTABand title="Ready to find answers?" label="Schedule a Consultation">
        Whether you&apos;re looking for support for your child, yourself, or your athletic performance, Peak Mind Psychiatry
        provides thoughtful evaluations and personalized treatment designed to help you move forward with clarity.
      </CTABand>
    </>
  );
}
