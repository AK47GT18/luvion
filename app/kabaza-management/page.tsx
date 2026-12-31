import type { Metadata } from "next";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { ClipReveal, Reveal, WordReveal } from "@/components/Reveal";
import { BlueCircleAction, EditorialLink } from "@/components/RollButton";
import { KabazaStepsPinned } from "@/components/KabazaStepsPinned";
import { KabazaEnquiryForm } from "@/components/KabazaEnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { LUVION_CONTACT, MOTORCYCLE_SPECS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Kabaza Motorcycle Management in Malawi",
  description:
    "Discover Luvion's Kabaza management service in Lilongwe, Malawi — how the programme works and how to enquire about participation.",
  alternates: { canonical: "/kabaza-management" },
};

export default function KabazaManagementPage() {
  return (
    <div className="bg-white pt-24 text-ink">
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Kabaza Motorcycle Management",
            description:
              "Managed electric motorcycle operations in Lilongwe, Malawi — rider placement, daily operations, and agreed monthly owner returns.",
            path: "/kabaza-management",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Kabaza Management", path: "/kabaza-management" },
          ]),
        ]}
      />
      {/* 1. Clean Editorial Hero Split (No Boxed Grids) */}
      <section className="mx-auto max-w-[1320px] px-5 pt-6 pb-16 md:px-10 md:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
              &bull; Kabaza Management &bull; {LUVION_CONTACT.city}
            </p>
            <h1 className="type-h1-page mt-4 text-ink">
              <WordReveal
                text="Own the motorcycle."
                baseDelay={30}
                stepDelay={55}
              />{" "}
              <span className="text-primary">
                <WordReveal
                  text="We run the operations."
                  baseDelay={160}
                  stepDelay={55}
                />
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-[1.7] text-ink-muted">
              Buy a Luvion electric motorcycle ({MOTORCYCLE_SPECS.priceDisplay}
              ), sign a management agreement, and Luvion handles the rider,
              daily operations, and collections — paying you agreed monthly
              returns.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-7">
              <BlueCircleAction
                href="#kabaza-enquiry"
                label="Request agreement"
              />
              <EditorialLink href="/motorcycle" label="Explore Taili" />
            </div>

            {/* Unboxed 2-Column Top-Rule Highlights */}
            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="border-t-2 border-primary pt-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  Operations
                </p>
                <p className="mt-1.5 font-sans text-base font-semibold text-ink">
                  Rider &amp; Daily Collections
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  Luvion handles rider placement, daily operations, and
                  collections.
                </p>
              </div>

              <div className="border-t-2 border-primary pt-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  Agreement
                </p>
                <p className="mt-1.5 font-sans text-base font-semibold text-ink">
                  Agreed Monthly Returns
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  Clear management agreement detailing owner terms and payouts.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ClipReveal className="aspect-[4/3] w-full rounded-[10px] bg-soft">
              <PhotoPlaceholder
                src="/images/taili-rhino.jpg"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                label="Kabaza Management — Taili Electric Motorcycle"
                aspectClass="h-full w-full"
                variant="kabaza"
                className="rounded-none"
              />
            </ClipReveal>
          </div>
        </div>
      </section>

      {/* 2. Pure White Editorial Pinned Steps Section */}
      <KabazaStepsPinned />

      {/* 3. Contact-Style Underline Enquiry Section */}
      <section
        id="kabaza-enquiry"
        className="bg-soft/45 py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal variant="left" className="flex flex-col justify-between gap-10 lg:col-span-5">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
                  Get Started
                </p>
                <h2 className="type-h2 mt-2 text-ink">
                  Request the management{" "}
                  <span className="text-primary">agreement details.</span>
                </h2>
                <p className="mt-4 text-sm leading-[1.7] text-ink-muted sm:text-base">
                  Send your details to our Lilongwe team on WhatsApp. We will
                  walk through the management agreement terms and schedule a
                  visit at Area 33 if you would like to inspect the bikes in
                  person.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-6 pt-2">
                <div>
                  <p className="text-xs font-medium text-ink-muted">
                    WhatsApp &amp; Phone
                  </p>
                  <a
                    href={LUVION_CONTACT.phoneHref}
                    className="mt-1 block text-[15px] leading-[24px] text-ink tabular-nums hover:text-primary"
                  >
                    {LUVION_CONTACT.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-medium text-ink-muted">
                    Package Price
                  </p>
                  <p className="mt-1 text-[15px] leading-[24px] text-ink">
                    {MOTORCYCLE_SPECS.priceDisplay}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-ink-muted">
                    Location
                  </p>
                  <p className="mt-1 text-[15px] leading-[24px] text-ink">
                    {LUVION_CONTACT.address}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-ink-muted">City</p>
                  <p className="mt-1 text-[15px] leading-[24px] text-ink">
                    {LUVION_CONTACT.city}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal variant="right" delay={80} className="lg:col-span-7">
              <KabazaEnquiryForm />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
