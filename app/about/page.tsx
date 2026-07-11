import type { Metadata } from "next";
import { Hero, Section, Split, ImgBox, CTABand } from "../components/ui";

export const metadata: Metadata = {
  title: "About Peter Clauter, PMHNP-BC",
  description:
    "Learn more about Peter Clauter PMHNP-BC, founder of Peak Mind Psychiatry, and his personalized approach to comprehensive psychiatric evaluations, medication management, and mental health care in Austin, Texas.",
};

export default function About() {
  return (
    <>
      <Hero eyebrow="About Your Provider" title="Meet Peter Clauter, PMHNP-BC">
        <p>Psychiatric-Mental Health Nurse Practitioner</p>
      </Hero>

      <Section>
        <Split reverse>
          <div>
            <h2 className="text-3xl font-bold text-navy">Peter Clauter</h2>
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

      <Section soft>
        <p className="eyebrow">Our Approach</p>
        <h2 className="mb-4 text-3xl font-bold text-navy">A comprehensive approach to mental health</h2>
        <p className="max-w-3xl">
          At Peak Mind Psychiatry, treatment goes beyond symptom checklists. Children and adolescents are constantly
          developing, and emotional, behavioral, and cognitive symptoms must be understood in the context of that development.
          That’s why every evaluation looks at the broader systems influencing mental health.
        </p>
      </Section>

      <CTABand title="Start with clarity" label="Schedule a consultation">
        Finding the right psychiatric care can feel overwhelming. Through comprehensive evaluations and individualized treatment
        plans, we create a path forward with clarity, compassion, and clinical precision.
      </CTABand>
    </>
  );
}
