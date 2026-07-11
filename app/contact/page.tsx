import type { Metadata } from "next";
import { Hero, Section, Card, CTABand, BOOKING } from "../components/ui";

export const metadata: Metadata = {
  title: "Contact Peak Mind Psychiatry",
  description:
    "Contact Peak Mind Psychiatry to schedule comprehensive psychiatric evaluations, medication management, and personalized mental health care in Austin and throughout Texas.",
};

export default function Contact() {
  return (
    <>
      <Hero
        eyebrow="Contact"
        title="Contact Peak Mind for Psychiatric Care in Austin"
        cta={<a className="btn" href={BOOKING} target="_blank" rel="noopener">Book an appointment</a>}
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
            <h2 className="mb-3 text-2xl font-bold text-navy">Getting started</h2>
            <p className="mb-4">
              No referral is required. Schedule your comprehensive psychiatric evaluation online or contact us to learn more
              about our services.
            </p>
            <a className="btn" href={BOOKING} target="_blank" rel="noopener">Schedule online</a>
          </Card>
          <Card>
            <p className="eyebrow">Office</p>
            <h2 className="mb-3 text-2xl font-bold text-navy">Visit us</h2>
            <p className="mb-2">
              <strong>Peak Mind Psychiatry</strong>
              <br />
              1801 West Koenig Lane
              <br />
              Austin, TX 78756
            </p>
            <p className="text-muted">In-person appointments in Central Austin and secure telehealth throughout Texas.</p>
          </Card>
        </div>
      </Section>

      <CTABand title="Now accepting new patients" label="Schedule a Consultation">
        Whether you&apos;re looking for support for your child, yourself, or your athletic performance, we&apos;re ready to help
        you move forward with clarity.
      </CTABand>
    </>
  );
}
