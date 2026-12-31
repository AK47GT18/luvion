import type { Metadata } from "next";
import Link from "next/link";
import { WordReveal } from "@/components/Reveal";
import {
  LUVION_CONTACT,
  MOTORCYCLE_SPECS,
  RIDE_PRICING,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions for Luvion Group electric motorcycle sales, Kabaza Management, and ride bookings in Lilongwe, Malawi.",
};

const SECTIONS = [
  {
    title: "1. About Luvion Group",
    body: `${LUVION_CONTACT.company} operates from ${LUVION_CONTACT.address}, ${LUVION_CONTACT.city}. By accessing this website or submitting an enquiry via WhatsApp (${LUVION_CONTACT.phoneDisplay}), you agree to these Terms and Conditions.`,
  },
  {
    title: "2. Electric Motorcycle Purchases",
    body: `The Luvion Electric Motorcycle package is listed at ${MOTORCYCLE_SPECS.priceDisplay} and includes one protective helmet, one weatherproof raincoat, and one home wall charger. Availability, inspection scheduling, and payment confirmation are finalized directly with our Area 33 team.`,
  },
  {
    title: "3. Kabaza Management",
    body: "Participation in Kabaza Management requires purchasing a Luvion electric motorcycle and executing a written management agreement with Luvion Group. Under the signed agreement, Luvion handles rider assignment, daily operations, and collections, and pays agreed monthly returns according to the schedule and terms set out in your individual contract.",
  },
  {
    title: "4. Book a Ride (Mobility Partnership with Vroom)",
    body: `City rides in ${RIDE_PRICING.serviceArea} are delivered in mobility partnership with ${RIDE_PRICING.partnerName} at a base rate of ${RIDE_PRICING.rateDisplay}. Estimates generated on the website calculator are indicative based on your entered distance and are confirmed upon booking via WhatsApp.`,
  },
  {
    title: "5. Website Use & Enquiries",
    body: "Submitting a form on this website formats your details into a pre-filled WhatsApp message addressed to Luvion Group. Submitting an enquiry does not create a binding purchase or management contract until confirmed in writing by Luvion Group.",
  },
  {
    title: "6. Contact",
    body: `For questions regarding these terms, visit us at ${LUVION_CONTACT.address} or call/WhatsApp ${LUVION_CONTACT.phoneDisplay}.`,
  },
];

export default function TermsPage() {
  return (
    <div className="bg-white pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-[900px] px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Legal &bull; {LUVION_CONTACT.company}
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          <WordReveal text="Terms & Conditions" baseDelay={30} stepDelay={60} />
        </h1>
        <p className="mt-4 text-sm text-ink-muted">
          Effective 2026 &bull; {LUVION_CONTACT.city}
        </p>

        <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {SECTIONS.map((section) => (
            <section key={section.title} className="py-7">
              <h2 className="font-heading text-lg font-semibold text-ink sm:text-xl">
                {section.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/privacy"
            className="text-sm font-semibold text-accent hover:underline"
          >
            Read Privacy Policy &rarr;
          </Link>
          <Link
            href="/contact"
            className="text-sm font-semibold text-ink hover:underline"
          >
            Contact Luvion Group &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
