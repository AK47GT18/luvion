import type { Metadata } from "next";
import Link from "next/link";
import { WordReveal } from "@/components/Reveal";
import { LUVION_CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Luvion Group in Lilongwe, Malawi — how your enquiry and ride booking details are handled.",
};

const SECTIONS = [
  {
    title: "1. Information You Provide",
    body: "When you fill out a motorcycle enquiry, Kabaza Management form, ride booking form, or contact form on this website, you provide details such as your name, phone number, email address (optional), pickup/dropoff locations, or message.",
  },
  {
    title: "2. How Forms Work",
    body: `This website does not silently store your form submissions in a third-party marketing database. Instead, submitting a form formats your entered details into a pre-filled WhatsApp message directed to ${LUVION_CONTACT.company} (${LUVION_CONTACT.phoneDisplay}) so you can review and send it directly.`,
  },
  {
    title: "3. How We Use Your Details",
    body: "Information you send to us via WhatsApp, phone, or in person at our Area 33 showroom is used solely to respond to your enquiry, schedule motorcycle viewings, coordinate Kabaza Management agreements, or dispatch electric rides in Lilongwe.",
  },
  {
    title: "4. Third-Party Services",
    body: "Opening WhatsApp links or viewing our embedded Google Map for Area 33 connects you to WhatsApp (Meta) or Google Maps under their respective privacy policies. We do not sell or rent your personal contact information to third parties.",
  },
  {
    title: "5. Contact & Updates",
    body: `If you have questions about your privacy or would like us to update or remove details you shared with our team, contact us at ${LUVION_CONTACT.address} or via phone/WhatsApp at ${LUVION_CONTACT.phoneDisplay}.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-white pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-[900px] px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Legal &bull; {LUVION_CONTACT.company}
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          <WordReveal text="Privacy Policy" baseDelay={30} stepDelay={60} />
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
            href="/terms"
            className="text-sm font-semibold text-accent hover:underline"
          >
            Read Terms &amp; Conditions &rarr;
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
