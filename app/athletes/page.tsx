import type { Metadata } from "next";
import { Hero, Section, Split, ImgBox, Card, Chips, FAQ, CTABand, PricingCards, JsonLd, faqSchema, BOOKING } from "../components/ui";

export const metadata: Metadata = {
  title: "Athlete Mental Health & Performance Psychiatry in Austin, TX",
  description:
    "Performance-focused psychiatric care for athletes in Austin, TX. Evaluations and medication management for runners, cyclists, and triathletes navigating ADHD, anxiety, burnout, sleep, and fueling — with TUE support.",
  alternates: { canonical: "/athletes" },
};

const conditions = [
  "ADHD & executive function",
  "Performance & pre-race anxiety",
  "Generalized anxiety",
  "Depression & post-race flatness",
  "Mood & sleep disruption",
  "Underfueling & disordered eating",
  "Burnout & overtraining",
];

const faqs = [
  { q: "Do I have to be an elite athlete?", a: "No. This is for people who train and compete seriously at any level, not just professionals. If the mental side of your training and racing matters to you, you're who this is for." },
  { q: "I'm a competitive athlete on a stimulant. Will this affect my eligibility?", a: "It can. Many ADHD stimulants are restricted under anti-doping rules without a Therapeutic Use Exemption. Bring it up at the first visit so we plan around your governing body's rules from the start." },
  { q: "Do you treat eating and fueling issues?", a: "Yes, as part of a team. Underfueling and disordered eating are common and serious in endurance sport. I evaluate and treat the psychiatric side and coordinate with a physician and dietitian, and I'll be direct with you about the level of care a given situation needs." },
  { q: "In person or telehealth?", a: "Both. Intake and certain medications may require in-person visits; most follow-ups can be telehealth anywhere in Texas." },
  { q: "How fast can I get in?", a: "Usually within one to two weeks." },
];

export default function Athletes() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <Hero
        eyebrow="Athletes & Performance"
        title="Athlete Mental Health & Performance Psychiatry in Austin"
        image="/images/athletes/hero.avif"
        imageAlt="Performance-focused mental health care for athletes in Austin"
        cta={<a className="btn" href={BOOKING} target="_blank" rel="noopener">Schedule a Consultation</a>}
        chips={["Provider is a competitive endurance athlete", "TUE & anti-doping aware", "All levels welcome"]}
      >
        <p>
          Whether you&apos;re training for your next race, returning from injury, or balancing competition with work and life,
          Peak Mind provides specialized psychiatric evaluations and medication management for athletes across Texas. Led by
          Peter Clauter, PMHNP-BC—a competitive endurance athlete and board-certified Psychiatric Mental Health Nurse
          Practitioner—care is designed for runners, cyclists, triathletes, swimmers, and athletes navigating ADHD, anxiety,
          burnout, depression, sleep challenges, and performance-related stress.
        </p>
      </Hero>

      <Section>
        <Split>
          <div>
            <p className="eyebrow">Who This Is For</p>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl">Care that understands the demands of your sport</h2>
            <p>
              Whether you&apos;re preparing for your first marathon or competing nationally, psychiatric care should understand
              the demands of your sport. You don&apos;t need to be an elite athlete. If the mental side of training and
              competition matters to you, you&apos;re in the right place.
            </p>
          </div>
          <ImgBox src="/images/athletes/who.avif" imgAlt="Runners, cyclists, triathletes, swimmers and more" />
        </Split>
      </Section>

      <Section soft eyebrow="What We Address" title="The mental side of training and competition">
        <Chips items={conditions} />
      </Section>

      <Section>
        <Split reverse>
          <div>
            <p className="eyebrow">How I Work</p>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl">The mental side of performance, treated like a complex system</h2>
            <p className="mb-4">
              I treat the mental side of performance the way I&apos;d treat any complex system: understand the inputs before
              changing anything. Training load, sleep, fueling, life stress, and underlying psychiatric conditions all interact,
              and an attention or mood complaint in an athlete is rarely just one thing.
            </p>
            <p>
              Evaluations are thorough. I&apos;d rather adjust one variable at a time than stack medications, and I coordinate
              with the people already in your corner—your coach, physician, therapist, and dietitian—when you want me to.
              Medication is a tool, not the plan.
            </p>
          </div>
          <ImgBox src="/images/athletes/how-i-work.avif" imgAlt="The mental side of performance" caption="Understand the inputs before changing anything" />
        </Split>
      </Section>

      <Section soft>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <h3 className="mb-2 text-xl font-semibold">A note on fueling and eating</h3>
            <p className="text-muted">
              Underfueling, RED-S, and disordered eating are common in endurance sport and are genuinely dangerous, not a
              discipline badge. I evaluate this carefully and treat it as part of a team that includes your physician and a
              sports dietitian. If those problems are the primary issue, I will tell you directly and make sure you have the
              right level of care.
            </p>
          </Card>
          <Card>
            <h3 className="mb-2 text-xl font-semibold">Medication &amp; competition eligibility</h3>
            <p className="text-muted">
              If you compete under an anti-doping authority—USADA, WADA, NCAA, or a governing body—some psychiatric medications,
              including common ADHD stimulants, are restricted or banned without a Therapeutic Use Exemption. I&apos;ll talk
              through eligibility up front and support the documentation a TUE requires. Raise this at the first visit so we plan around it.
            </p>
          </Card>
        </div>
      </Section>

      <Section center eyebrow="Fees & Insurance" title="Clear, transparent pricing">
        <PricingCards />
      </Section>

      <Section soft eyebrow="FAQ" title="Athletes — frequently asked questions">
        <FAQ items={faqs} />
      </Section>

      <CTABand title="Performance-focused mental health care for athletes" label="Schedule an evaluation">
        If the mental side of training and competition matters to you, Peak Mind provides specialized evaluations and
        personalized treatment built around your sport.
      </CTABand>
    </>
  );
}
