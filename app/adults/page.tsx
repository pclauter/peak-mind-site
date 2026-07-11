import type { Metadata } from "next";
import Link from "next/link";
import { Hero, Section, Split, ImgBox, Chips, FAQ, CTABand, PricingCards, JsonLd, faqSchema, BOOKING } from "../components/ui";

export const metadata: Metadata = {
  title: "Adult ADHD Evaluations in Austin, TX | Psychiatry for Professionals",
  description:
    "Adult ADHD evaluations and psychiatric care for engineers, developers, and professionals in Austin, TX. Comprehensive 90-minute evaluations, systematic medication management, and telehealth across Texas.",
  alternates: { canonical: "/adults" },
};

const conditions = [
  "Adult ADHD",
  "Anxiety",
  "Burnout",
  "Executive dysfunction",
  "Depression",
  "Sleep difficulties",
];

const faqs = [
  { q: "Can you diagnose ADHD without neuropsychological testing?", a: "Yes. Most adults can be diagnosed through a comprehensive clinical evaluation. If formal neuropsychological testing would improve diagnostic accuracy, I'll discuss that with you and make the appropriate referral." },
  { q: "Do I need an in-person appointment?", a: "Your initial evaluation is typically completed in person at our Austin office. Most follow-up appointments can be completed through secure telehealth anywhere in Texas." },
  { q: "I already have an ADHD diagnosis. Can you manage my medication?", a: "Yes. Your first appointment is still a comprehensive evaluation to confirm your history and ensure your current treatment continues to meet your needs." },
  { q: "How soon can I schedule an appointment?", a: "Most new patients can be seen within one to two weeks." },
];

export default function Adults() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <Hero
        eyebrow="Adults in Tech & Engineering"
        title="Adult ADHD & Mental Health Care for Engineers, Developers & Professionals in Austin, TX"
        image="/images/adults/hero.avif"
        imageAlt="Adult ADHD and mental health care for professionals in Austin"
        cta={<a className="btn" href={BOOKING} target="_blank" rel="noopener">Schedule an appointment</a>}
        chips={["90-minute evaluations", "Evidence over assumptions", "Telehealth follow-ups across Texas"]}
      >
        <p>
          If you&apos;re a developer, engineer, designer, founder, or other high-performing professional whose brain has become
          the bottleneck—whether it&apos;s adult ADHD, anxiety, burnout, or executive dysfunction—I provide comprehensive
          evaluations, thoughtful medication management, and personalized care to help you understand what&apos;s actually
          driving your symptoms and build a treatment plan that works.
        </p>
      </Hero>

      <Section>
        <Split>
          <div>
            <p className="eyebrow">Beyond a Checklist</p>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl">Comprehensive adult ADHD evaluations that go beyond a checklist</h2>
            <p className="mb-4">
              A real adult ADHD evaluation is more than a short video appointment and a prescription. Your initial evaluation
              lasts approximately 90 minutes, giving us time to understand your developmental history, work patterns, executive
              functioning, sleep, anxiety, depression, substance use, and other conditions that can mimic ADHD.
            </p>
            <p>
              The goal isn&apos;t simply to diagnose ADHD—it&apos;s to identify what&apos;s actually happening so treatment is
              accurate, individualized, and built for long-term success.
            </p>
          </div>
          <ImgBox src="/images/adults/handshake.avif" imgAlt="Evidence, clear reasoning, measurable outcomes" />
        </Split>
      </Section>

      <Section soft eyebrow="What We Address" title="Common concerns for high-performing professionals">
        <Chips items={conditions} />
      </Section>

      <Section>
        <Split reverse>
          <div>
            <p className="eyebrow">Ongoing Care</p>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl">Thoughtful medication management for analytical minds</h2>
            <p className="mb-4">
              Medication management should be systematic—not experimental. Every follow-up appointment lasts approximately 25
              minutes, giving you time to ask questions, discuss side effects, and understand the reasoning behind your treatment plan.
            </p>
            <p>
              Peak Mind was built as a hybrid practice from the beginning, with in-person evaluations in Austin and secure
              telehealth follow-ups across Texas—so your care never depends on the latest telehealth trend or changing regulations.
            </p>
          </div>
          <ImgBox src="/images/adults/systems.avif" imgAlt="Systematic medication management" caption="Systematic—not experimental—medication management" />
        </Split>
      </Section>

      <Section soft>
        <Split>
          <div>
            <p className="eyebrow">How I Practice</p>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl">Mental health care built on systems thinking</h2>
            <p className="mb-4">
              Before entering psychiatry, I spent years solving engineering problems. That background shapes how I evaluate
              mental health today. Analytical professionals often want evidence—not assumptions. They want clear reasoning,
              measurable outcomes, and someone willing to say, &quot;I don&apos;t know yet—let&apos;s gather more information.&quot;
            </p>
            <p className="mb-5">The goal isn&apos;t simply to prescribe medication. It&apos;s to understand the system before changing it.</p>
            <Link className="btn-outline" href="/about">Learn more about Peter</Link>
          </div>
          <ImgBox src="/images/home/peter.avif" imgAlt="Peter Clauter, PMHNP-BC" caption="Understand the system before changing it" />
        </Split>
      </Section>

      <Section center eyebrow="Fees & Insurance" title="Clear, transparent pricing">
        <PricingCards />
      </Section>

      <Section soft eyebrow="FAQ" title="Young adults & professionals — FAQ">
        <FAQ items={faqs} />
      </Section>

      <CTABand title="When your brain becomes the bottleneck, it's time to find out why" label="Schedule a Comprehensive Evaluation">
        Whether you&apos;re struggling with adult ADHD, anxiety, burnout, executive dysfunction, depression, or difficulty
        focusing, Peak Mind provides comprehensive evaluations and personalized treatment designed for professionals who rely on
        their minds every day.
      </CTABand>
    </>
  );
}
