import Link from "next/link";
import { Hero, Section, Split, ImgBox, Card, CTABand, BOOKING } from "./components/ui";

const services = [
  {
    key: "C",
    title: "Child & Adolescent",
    href: "/child-adolescent",
    body: "Evaluations and evidence-based care for ADHD, anxiety, autism, depression, emotional regulation, and behavioral challenges in kids and teens.",
  },
  {
    key: "A",
    title: "Adults in Tech & Engineering",
    href: "/adults",
    body: "Comprehensive adult ADHD evaluations and thoughtful medication management for engineers, developers, founders, and high-performing professionals.",
  },
  {
    key: "P",
    title: "Athletes & Performance",
    href: "/athletes",
    body: "Performance-focused psychiatric care for runners, cyclists, triathletes, and athletes navigating ADHD, anxiety, burnout, sleep, and fueling.",
  },
];

export default function Home() {
  return (
    <>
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
            <h2 className="mb-4 text-3xl font-bold text-navy">Thoughtful care starts with understanding the whole picture</h2>
            <p className="mb-4">
              We help children, adolescents, adults, professionals, and athletes better understand what’s affecting focus,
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

      <Section soft>
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow">Our Services</p>
          <h2 className="text-3xl font-bold text-navy">Specialized mental health care for every stage of life</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <Card key={s.key}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brandgreen to-brandblue text-lg font-extrabold text-white">
                {s.key}
              </div>
              <h3 className="mb-2 text-xl font-bold text-navy">{s.title}</h3>
              <p className="mb-3 text-muted">{s.body}</p>
              <Link href={s.href} className="font-bold text-brandgreen-dark hover:underline">Learn more →</Link>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <Split reverse>
          <div>
            <p className="eyebrow">Systems Thinking</p>
            <h2 className="mb-4 text-3xl font-bold text-navy">Systems thinking meets personalized mental health care</h2>
            <p className="mb-4">
              Before becoming a Psychiatric Mental Health Nurse Practitioner, Peter Clauter worked as a mechanical engineer.
              That systems-based mindset continues to shape every evaluation.
            </p>
            <p className="mb-4">
              Rather than making assumptions, Peter carefully examines the many factors influencing attention, mood, behavior,
              performance, and emotional wellbeing before recommending treatment.
            </p>
            <Link className="btn-outline" href="/about">Learn more about Peter</Link>
          </div>
          <ImgBox src="/images/home/peter.avif" imgAlt="Peter Clauter, PMHNP-BC, founder of Peak Mind Psychiatry in Austin, Texas" caption="Peter Clauter, PMHNP-BC · Founder" />
        </Split>
      </Section>

      <Section soft>
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Transparent Pricing</p>
          <h2 className="mb-4 text-3xl font-bold text-navy">Clear, transparent pricing</h2>
          <p>
            We accept insurance through{" "}
            <a href="https://headway.co" target="_blank" rel="noopener" className="text-brandgreen-dark underline">Headway</a>.
            For other plans, private pay fees apply and I provide detailed superbills you can submit for out-of-network
            reimbursement. I accept all major credit cards and HSA/FSA cards.
          </p>
        </div>
      </Section>

      <CTABand title="Ready to find answers?" label="Schedule a Consultation">
        Whether you&apos;re looking for support for your child, yourself, or your athletic performance, Peak Mind Psychiatry
        provides thoughtful evaluations and personalized treatment designed to help you move forward with clarity.
      </CTABand>
    </>
  );
}
