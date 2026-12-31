import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, WordReveal } from "@/components/Reveal";
import { BlueCircleAction, EditorialLink } from "@/components/RollButton";
import { ContactForm } from "@/components/ContactForm";
import { ContactFaq } from "@/components/ContactFaq";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, localBusinessJsonLd } from "@/lib/seo";
import { LUVION_CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Luvion | Lilongwe, Malawi",
  description:
    "Contact Luvion about electric motorcycles, ownership, Kabaza management, and Vroom rides. Visit our Area 33 showroom in Lilongwe or message +265 888 26 15 03.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-[#F5FAFF] pt-24 text-ink">
      <JsonLd
        data={[
          localBusinessJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      {/* 1. Editorial Intro Header */}
      <section className="mx-auto max-w-[1280px] px-4 pt-6 pb-8 md:px-8">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs font-medium tracking-[0.2px] text-accent">
              &bull; Get in Touch
            </p>
            <h1 className="font-heading text-[32px] font-semibold leading-[38px] tracking-[-0.5px] text-ink lg:text-[64px] lg:leading-[70px] lg:tracking-[-1.5px]">
              <WordReveal text="Let's Talk About Your Ride" baseDelay={40} stepDelay={65} />
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-[15px] leading-[24px] text-[#3E484F]">
              Looking to buy an electric motorcycle for MK4,500,000, place bikes
              into Kabaza Management, or book a city ride in Lilongwe? Tell us
              what you need and our Area 33 team will take it from there.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Contact Us Form Section (1-to-1 with Template) */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 md:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Section Title + Bare 2x2 Metadata */}
          <Reveal className="flex flex-col justify-between gap-16 lg:col-span-5">
            <div>
              <h2 className="font-heading text-[28px] font-semibold leading-[34px] tracking-[-0.4px] text-ink lg:text-[48px] lg:leading-[54px] lg:tracking-[-1px]">
                Contact Us
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-6 pt-8 lg:pt-28">
              <div>
                <p className="text-xs font-medium tracking-[0.2px] text-[#3E484F]">
                  WhatsApp &amp; Phone
                </p>
                <a
                  href={LUVION_CONTACT.phoneHref}
                  className="mt-1 block text-[15px] leading-[24px] text-ink tabular-nums hover:text-accent"
                >
                  {LUVION_CONTACT.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.2px] text-[#3E484F]">
                  Social Media
                </p>
                <a
                  href={LUVION_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-[15px] leading-[24px] text-ink hover:text-accent"
                >
                  {LUVION_CONTACT.socialHandle}
                </a>
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.2px] text-[#3E484F]">
                  Location
                </p>
                <p className="mt-1 text-[15px] leading-[24px] text-ink">
                  {LUVION_CONTACT.address}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.2px] text-[#3E484F]">
                  City
                </p>
                <p className="mt-1 text-[15px] leading-[24px] text-ink">
                  {LUVION_CONTACT.city}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Underline Form */}
          <Reveal delay={80} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {/* 3. FAQ Section (1-to-1 with Template) */}
      <section id="faq" className="mx-auto max-w-[1280px] px-4 py-20 md:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="font-heading text-[28px] font-semibold leading-[34px] tracking-[-0.4px] text-ink lg:text-[48px] lg:leading-[54px] lg:tracking-[-1px]">
              FAQ
            </h2>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-8">
            <ContactFaq />
          </Reveal>
        </div>
      </section>

      {/* 4. Full-Bleed Google Map Section */}
      <section className="w-full bg-[#EFF4F9]">
        <iframe
          title="Luvion Group — Area 33, near Kamuzu Central Hospital Roundabout, Lilongwe"
          src="https://maps.google.com/maps?q=Kamuzu+Central+Hospital+Roundabout,+Area+33,+Lilongwe,+Malawi&t=&z=15&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="460"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[360px] w-full border-0 md:h-[460px]"
        />
      </section>

      {/* 5. Bright-Blue Editorial CTA Band (Matching the Rest of the Site) */}
      <section className="w-full bg-primary text-white">
        <Reveal variant="rise">
          <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-10 px-5 py-20 md:flex-row md:items-end md:px-10 md:py-24">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-lilac">
                {LUVION_CONTACT.slogan} &bull; {LUVION_CONTACT.city}
              </p>
              <h2 className="type-h2 text-white">
                Let&apos;s build a cleaner Lilongwe fleet.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-7">
              <BlueCircleAction
                href="/motorcycle"
                label="Explore Taili"
                tone="light"
              />
              <EditorialLink
                href={LUVION_CONTACT.whatsappBase}
                label={`WhatsApp ${LUVION_CONTACT.phoneDisplay}`}
                tone="light"
                external
              />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
