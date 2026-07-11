import type { Metadata } from "next";
import { Hero, Section, Card, Steps, CTABand, BOOKING } from "../components/ui";

export const metadata: Metadata = {
  title: "Contact & Location",
  description:
    "Contact Peak Mind Psychiatry to schedule a comprehensive psychiatric evaluation in Austin, TX. In-person visits at 1801 West Koenig Lane and secure telehealth throughout Texas. No referral required.",
  alternates: { canonical: "/contact" },
};

const steps = [
  { title: "Schedule online", body: "Pick a time through our secure booking portal — it takes just a few minutes and no referral is required." },
  { title: "Complete intake", body: "You'll receive secure intake paperwork to complete from home before your first visit." },
  { title: "Attend your evaluation", body: "Meet in person in Central Austin or via secure telehealth, and leave with a clear plan." },
];

export default function Contact() {
  return (
    <>
      <Hero
        eyebrow="Contact"
        title="Contact Peak Mind for Psychiatric Care in Austin"
        cta={<a className="btn" href={BOOKING} target="_blank" rel="noopener">Book an appointment</a>}
        chips={["No referral required", "New patients seen in 1–2 weeks", "In-person & telehealth"]}
      >
        <p>
          Booking is simple—get started online in minutes. We&apos;ll confirm your visit via secure telehealth platform. Now
          accepting new patients in Austin and throughout Texas.
        </p>
      </Hero>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <p className="eyebrow">We&apos;re Here to Help</p>
            <h2 className="mb-3 text-2xl font-semibold">Getting started</h2>
            <p className="mb-5">
              No referral is required. Schedule your comprehensive psychiatric evaluation online or contact us to learn more
              about our services.
            </p>
            <a className="btn" href={BOOKING} target="_blank" rel="noopener">Schedule online</a>
          </Card>
          <Card>
            <p className="eyebrow">Office</p>
            <h2 className="mb-3 text-2xl font-semibold">Visit us</h2>
            <address className="mb-3 not-italic">
              <strong>Peak Mind Psychiatry</strong>
              <br />
              1801 West Koenig Lane
              <br />
              Austin, TX 78756
            </address>
            <p className="mb-4 text-muted">In-person appointments in Central Austin and secure telehealth throughout Texas.</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=1801+West+Koenig+Lane+Austin+TX+78756"
              target="_blank"
              rel="noopener"
              className="font-bold text-brandgreen-dark hover:underline"
            >
              Get directions →
            </a>
          </Card>
        </div>
      </Section>

      <Section soft center eyebrow="What to Expect" title="Three simple steps">
        <Steps items={steps} />
      </Section>

      <CTABand title="Now accepting new patients" label="Schedule a Consultation">
        Whether you&apos;re looking for support for your child, yourself, or your athletic performance, we&apos;re ready to help
        you move forward with clarity.
      </CTABand>
    </>
  );
}
