import type { Metadata } from "next";
import { Hero, Section, Split, ImgBox, Checks, CTABand } from "../components/ui";

export const metadata: Metadata = {
  title: "About Peter Clauter, PMHNP-BC",
  description:
    "Meet Peter Clauter, PMHNP-BC — founder of Peak Mind Psychiatry in Austin, TX. A former mechanical engineer turned board-certified psychiatric nurse practitioner with a systems-based approach to mental health care.",
  alternates: { canonical: "/about" },
};

const credentials = [
  "Board-Certified Psychiatric-Mental Health Nurse Practitioner (PMHNP-BC)",
  "Master of Science in Nursing, The University of Texas at Austin",
  "Degree in Mechanical Engineering",
  "Years of experience in community psychiatry with kids and teens",
];

export default function About() {
  return (
    <>
      <Hero
        eyebrow="About Your Provider"
        title="Meet Peter Clauter, PMHNP-BC"
        chips={["Board-certified", "UT Austin graduate", "Engineer turned clinician"]}
      >
        <p>
          Psychiatric-Mental Health Nurse Practitioner and founder of Peak Mind Psychiatry — bringing an engineer&apos;s
          systems thinking to personalized mental health care in Austin.
        </p>
      </Hero>

      <Section>
        <Split reverse>
          <div>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Peter Clauter</h2>
            <h3 className="mb-4 mt-1 text-xl font-semibold text-brandgreen-dark">Psychiatric-Mental Health Nurse Practitioner</h3>
            <p className="mb-4">
              I&apos;m Peter Clauter, PMHNP-BC. I earned my Master of Science in Nursing from The University of Texas at Austin,
              and before that, a degree in mechanical engineering. I spent years working with kids and teens in community
              psychiatry before opening Peak Mind, and I still believe the best psychiatric care happens when the prescriber
              knows the kid, knows the family, and picks up the phone when the therapist calls.
            </p>
            <p>Outside of work I cook, travel, and dance West Coast Swing badly enough to keep it humble.</p>
          </div>
          <ImgBox src="/images/home/peter.avif" imgAlt="Peter Clauter, PMHNP-BC" />
        </Split>
      </Section>

      <Section soft eyebrow="Credentials" title="Training & background">
        <Checks items={credentials} />
      </Section>

      <Section eyebrow="Our Approach" title="A comprehensive approach to mental health">
        <div className="grid gap-8 md:grid-cols-2">
          <p>
            At Peak Mind Psychiatry, treatment goes beyond symptom checklists. Children and adolescents are constantly
            developing, and emotional, behavioral, and cognitive symptoms must be understood in the context of that
            development. That&rsquo;s why every evaluation looks at the broader systems influencing mental health.
          </p>
          <p>
            The engineering background isn&apos;t a gimmick — it&apos;s a method. Understand the system before changing it,
            adjust one variable at a time, and be willing to say &ldquo;I don&apos;t know yet — let&apos;s gather more
            information.&rdquo; That&apos;s how evaluations, diagnoses, and medication decisions are made here.
          </p>
        </div>
      </Section>

      <CTABand title="Start with clarity" label="Schedule a consultation">
        Finding the right psychiatric care can feel overwhelming. Through comprehensive evaluations and individualized treatment
        plans, we create a path forward with clarity, compassion, and clinical precision.
      </CTABand>
    </>
  );
}
