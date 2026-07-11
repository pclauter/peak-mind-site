import type { Metadata } from "next";
import { Hero, Section, Split, ImgBox, Card, CTABand } from "../components/ui";

export const metadata: Metadata = {
  title: "Consulting for Psychiatric Practices",
  description:
    "Consulting for psychiatric nurse practitioners and mental health organizations: practice building, workflow automation, PMHNP residency program development, and speaking engagements — led by Peter Clauter, PMHNP-BC.",
};

const offerings = [
  {
    key: "01",
    title: "Practice Building",
    body: "Whether you're a psychiatric nurse practitioner going out on your own or a clinician starting from scratch, I help you design and launch a practice that runs cleanly from day one — entity and workflow setup, EHR and intake selection, a hybrid in-person/telehealth model, and the operational systems that keep it sustainable as you grow.",
  },
  {
    key: "02",
    title: "Automation Services",
    body: "Documentation, intake, scheduling, and care coordination eat hours that should go to patients. With a background in mechanical engineering, I map your practice as a system and automate the repetitive parts — note templates and clinical workflows, intake and referral pipelines, reminders, and secure integrations between your EHR, booking, and communication tools — so the practice scales without adding overhead.",
  },
  {
    key: "03",
    title: "PMHNP Residency Programs",
    body: "New psychiatric nurse practitioners graduate ready to learn but rarely ready to practice independently. I help organizations design structured post-graduate residency and training programs for PMHNPs — curriculum, supervision and precepting models, competency milestones, case-based learning, and the operational scaffolding to run a cohort well.",
  },
  {
    key: "04",
    title: "Speaking & Guest Lectures",
    body: "I guest lecture and speak on child and adolescent psychiatry, ADHD, systems-based clinical reasoning, practice automation, and the future of NP-led psychiatric care. Available for graduate nursing programs, conferences, clinical teams, and organizations.",
  },
];

export default function Consulting() {
  return (
    <>
      <Hero
        eyebrow="Consulting"
        title="Helping Build the Next Generation of Psychiatric Practices"
        cta={<a className="btn" href="/contact">Start a conversation</a>}
      >
        <p>
          Beyond clinical care, I work with psychiatric nurse practitioners and mental health organizations to build, automate,
          and teach. The same systems-based thinking I bring to patient care—map the whole system, then improve one part at a
          time—applies just as well to launching a practice, streamlining its operations, and training the clinicians who come next.
        </p>
      </Hero>

      <Section>
        <Split reverse>
          <div>
            <p className="eyebrow">Why Work With Me</p>
            <h2 className="mb-4 text-3xl font-bold text-navy">A clinician who thinks like an engineer</h2>
            <p className="mb-4">
              Before psychiatry, I spent years as a mechanical engineer solving complex systems problems. I built Peak Mind as
              a hybrid practice from the ground up—choosing the tools, designing the workflows, and automating the parts that
              don&apos;t need a human.
            </p>
            <p>
              That combination—hands-on clinical practice plus an engineer&apos;s eye for process—is what I bring to every
              engagement. I&apos;m not a consultant who has never run a practice; I&apos;m a practitioner sharing what actually works.
            </p>
          </div>
          <ImgBox src="/images/home/peter.avif" imgAlt="Peter Clauter, PMHNP-BC" />
        </Split>
      </Section>

      <Section soft>
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow">What I Offer</p>
          <h2 className="text-3xl font-bold text-navy">Consulting services</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {offerings.map((o) => (
            <Card key={o.key}>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brandgreen to-brandblue text-sm font-extrabold text-white">
                {o.key}
              </div>
              <h3 className="mb-2 text-xl font-bold text-navy">{o.title}</h3>
              <p className="text-muted">{o.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Who I Work With</p>
          <h2 className="mb-4 text-3xl font-bold text-navy">Built for clinicians and organizations</h2>
          <p>
            Psychiatric nurse practitioners launching or scaling a practice, group practices and clinics looking to automate
            operations, health systems and training programs building PMHNP residencies, and graduate programs, conferences, and
            teams seeking a speaker.
          </p>
        </div>
      </Section>

      <CTABand title="Let’s build something" label="Start a conversation">
        Whether you&apos;re launching a practice, automating an existing one, standing up a PMHNP residency, or booking a speaker,
        I&apos;d be glad to talk through what you&apos;re building.
      </CTABand>
    </>
  );
}
