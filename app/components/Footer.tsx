import Link from "next/link";
import Image from "next/image";

const BOOKING = "https://intakeq.com/booking/cmoama";

export default function Footer() {
  return (
    <footer className="bg-navy-dark py-16 text-[15px] text-[#b9c7d4]">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Image src="/logo.png" alt="Peak Mind Psychiatry" width={200} height={58} className="mb-5 h-10 w-auto brightness-0 invert" />
            <p className="mb-5">
              Comprehensive psychiatric evaluations, medication management, and personalized mental health care for children,
              adolescents, adults, professionals, and athletes in Austin, Texas.
            </p>
            <address className="not-italic">
              <strong className="text-white">Peak Mind Psychiatry</strong>
              <br />
              1801 West Koenig Lane
              <br />
              Austin, TX 78756
            </address>
          </div>

          <nav aria-label="Services">
            <h4 className="mb-4 font-semibold text-white">Services</h4>
            <ul className="space-y-2.5">
              <li><Link href="/child-adolescent" className="hover:text-white hover:underline">Child &amp; Adolescent</Link></li>
              <li><Link href="/adults" className="hover:text-white hover:underline">Adults &amp; Professionals</Link></li>
              <li><Link href="/athletes" className="hover:text-white hover:underline">Athletes &amp; Performance</Link></li>
              <li><Link href="/consulting" className="hover:text-white hover:underline">Consulting</Link></li>
            </ul>
          </nav>

          <nav aria-label="Practice">
            <h4 className="mb-4 font-semibold text-white">Practice</h4>
            <ul className="space-y-2.5">
              <li><Link href="/" className="hover:text-white hover:underline">Home</Link></li>
              <li><Link href="/about" className="hover:text-white hover:underline">About Peter</Link></li>
              <li><Link href="/contact" className="hover:text-white hover:underline">Contact</Link></li>
              <li><a href={BOOKING} target="_blank" rel="noopener" className="hover:text-white hover:underline">Book an appointment</a></li>
            </ul>
          </nav>

          <div>
            <h4 className="mb-4 font-semibold text-white">Fees &amp; Insurance</h4>
            <ul className="space-y-2.5">
              <li>Initial evaluation (90 min) — <strong className="text-white">$395</strong></li>
              <li>Follow-up (25 min) — <strong className="text-white">$185</strong></li>
              <li>Extended visit (45 min) — <strong className="text-white">$230</strong></li>
              <li className="pt-1 text-sm">In-network with Aetna, Cigna &amp; Carelon via Headway. HSA/FSA accepted.</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-6 text-sm text-[#8ea3b4]">
          <span>© {new Date().getFullYear()} Peak Mind Psychiatry. All rights reserved.</span>
          <span>Serving Central, North, South &amp; West Austin, Bee Cave, Lakeway, Cedar Park, Round Rock, Georgetown &amp; all of Texas via telehealth.</span>
        </div>
      </div>
    </footer>
  );
}
