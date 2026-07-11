import type { Metadata } from "next";
import Link from "next/link";
import { Hero, Section, Split, ImgBox, Checks, FAQ, CTABand, BOOKING } from "../components/ui";

export const metadata: Metadata = {
  title: "Child & Adolescent Psychiatry in Austin",
  description:
    "Child and adolescent mental health care for ADHD, anxiety, autism, depression, and emotional regulation in Austin, TX, with secure telehealth throughout Texas.",
};

const included = [
  "Comprehensive 90-minute psychiatric evaluations",
  "Personalized treatment plans",
  "Evidence-based medication management",
  "Collaborative care with therapists & pediatricians",
  "Developmentally appropriate treatment",
  "In-person appointments in Austin",
  "Secure telehealth throughout Texas",
  "Insurance accepted through Headway",
];

const faqs = [
  { q: "How do I know if my child needs a psychiatric evaluation?", a: "If your child is experiencing persistent emotional, behavioral, attention, learning, or school-related concerns, a comprehensive psychiatric evaluation can help identify the underlying factors and guide appropriate treatment." },
  { q: "Do you diagnose ADHD?", a: "Yes. We provide comprehensive ADHD evaluations that assess attention, executive functioning, emotional regulation, developmental history, sleep, and learning concerns." },
  { q: "Does every child need medication?", a: "No. Medication is recommended only when clinically appropriate and is considered as one part of a comprehensive treatment plan." },
  { q: "Will you coordinate care with my child's therapist or pediatrician?", a: "Yes. With your permission, we collaborate with therapists, pediatricians, schools, and other healthcare professionals to provide coordinated care." },
  { q: "Do you offer telehealth appointments?", a: "Yes. Secure telehealth appointments are available for families throughout Texas when clinically appropriate." },
];

export default function ChildAdolescent() {
  return (
    <>
      <Hero
        eyebrow="Child & Adolescent"
        title="Child & Adolescent Mental Health Care for ADHD, Anxiety & Autism in Austin, TX"
        image="/images/child/hero.avif"
        imageAlt="Child and adolescent mental health care in Austin"
        cta={<a className="btn" href={BOOKING} target="_blank" rel="noopener">Schedule an appointment</a>}
      >
        <p>
          Comprehensive psychiatric evaluations, medication management, and personalized care for children and adolescents in
          Austin, with secure telehealth throughout Texas. We help kids and teens with ADHD, anxiety, autism, depression,
          emotional regulation, and behavioral challenges through individualized, evidence-based care.
        </p>
      </Hero>

      <Section>
        <Split>
          <div>
            <p className="eyebrow">Understand, Don&apos;t Just Label</p>
            <h2 className="mb-4 text-3xl font-bold text-navy">A child who melts down after school isn’t a diagnosis</h2>
            <p className="mb-4">
              It could be anxiety. Sleep deprivation. ADHD. Autism. School stress. Sensory overload. The goal isn’t to label
              quickly—it’s to understand what’s actually happening.
            </p>
            <p>
              Before becoming a psychiatric nurse practitioner, Peter Clauter worked as a mechanical engineer. That
              systems-based mindset shapes how he practices mental health care today: carefully, thoughtfully, and without rushing.
            </p>
          </div>
          <ImgBox src="/images/child/melt-down.jpg" imgAlt="A child who melts down after school" />
        </Split>
      </Section>

      <Section soft>
        <p className="eyebrow">What&apos;s Included</p>
        <h2 className="mb-6 text-3xl font-bold text-navy">Thoughtful care that puts your child first</h2>
        <Checks items={included} />
      </Section>

      <Section>
        <Split reverse>
          <div>
            <p className="eyebrow">Your Provider</p>
            <h2 className="mb-4 text-3xl font-bold text-navy">Psychiatric care built on systems thinking</h2>
            <p className="mb-4">
              Peter Clauter is a board-certified psychiatric nurse practitioner specializing in child, adolescent, and young
              adult mental health care. He earned his Master of Science in Nursing from The University of Texas at Austin and
              previously worked as a mechanical engineer—a background that shaped his careful, analytical, systems-based approach.
            </p>
            <p className="mb-4">His philosophy is simple: understand deeply, treat carefully, adjust thoughtfully.</p>
            <Link className="btn-outline" href="/about">Learn more about Peter</Link>
          </div>
          <ImgBox src="/images/child/provider.avif" imgAlt="Developmentally appropriate care" caption="Understand deeply. Treat carefully. Adjust thoughtfully." />
        </Split>
      </Section>

      <Section soft>
        <p className="eyebrow">FAQ</p>
        <h2 className="mb-6 text-3xl font-bold text-navy">Child psychiatry — frequently asked questions</h2>
        <FAQ items={faqs} />
      </Section>

      <CTABand title="You don’t need another generic answer. You need clarity." label="Schedule a Consultation">
        Whether your child is struggling with ADHD, anxiety, mood, eating, or something harder to name, we’re here to help figure it out.
      </CTABand>
    </>
  );
}
