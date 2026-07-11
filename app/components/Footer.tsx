import Link from "next/link";
import Image from "next/image";

const BOOKING = "https://intakeq.com/booking/cmoama";

export default function Footer() {
  return (
    <footer className="bg-navy-dark py-14 text-[15px] text-[#b9c7d4]">
      <div className="wrap">
        <div className="grid gap-9 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Image src="/logo.png" alt="Peak Mind Psychiatry" width={200} height={58} className="mb-4 h-10 w-auto brightness-0 invert" />
            <p className="mb-4">
              Comprehensive psychiatric evaluations, medication management, and personalized mental health care for children,
              adolescents, adults, professionals, and athletes in Austin, Texas. In-person appointments in Central Austin and
              secure telehealth throughout Texas.
            </p>
            <p>1801 West Koenig Lane, Austin, TX 78756</p>
          </div>
          <div>
            <h4 className="mb-4 font-semibold text-white">Services</h4>
            <ul className="space-y-2">
              <li><Link href="/child-adolescent" className="text-[#cfe3d6] hover:underline">Child &amp; Adolescent</Link></li>
              <li><Link href="/adults" className="text-[#cfe3d6] hover:underline">Adults &amp; Professionals</Link></li>
              <li><Link href="/athletes" className="text-[#cfe3d6] hover:underline">Athletes &amp; Performance</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-semibold text-white">Quicklinks</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-[#cfe3d6] hover:underline">Home</Link></li>
              <li><Link href="/about" className="text-[#cfe3d6] hover:underline">About</Link></li>
              <li><Link href="/consulting" className="text-[#cfe3d6] hover:underline">Consulting</Link></li>
              <li><Link href="/contact" className="text-[#cfe3d6] hover:underline">Contact</Link></li>
              <li><a href={BOOKING} target="_blank" rel="noopener" className="text-[#cfe3d6] hover:underline">Book an appointment</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-9 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-5 text-sm text-[#8ea3b4]">
          <span>© 2026 Peak Mind Psychiatry. All rights reserved.</span>
          <span>Serving Central, North, South &amp; West Austin, Bee Cave, Lakeway, Cedar Park, Round Rock, Georgetown &amp; throughout Texas via telehealth.</span>
        </div>
      </div>
    </footer>
  );
}
