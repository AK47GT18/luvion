import type { Metadata } from "next";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { ClipReveal, Reveal, WordReveal } from "@/components/Reveal";
import { BlueCircleAction, EditorialLink } from "@/components/RollButton";
import { CountUp } from "@/components/CountUp";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, productTailiJsonLd } from "@/lib/seo";
import { LUVION_CONTACT, MOTORCYCLE_SPECS, buildWhatsAppUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Taili Electric Motorcycle in Malawi",
  description:
    "Explore the Taili electric motorcycle by Luvion in Lilongwe, Malawi. Discover its 72V features, specifications, 6–7 hour overnight charging, and MK4,500,000 ownership package.",
  alternates: { canonical: "/motorcycle" },
};

const GALLERY_VIEWS = [
  { src: "/images/taili-hero.jpg", label: "Taili Electric Motorcycle — Front & Road Profile" },
  { src: "/images/taili-silver.jpg", label: "Taili Electric Motorcycle — Urban Commute" },
  { src: "/images/taili-leopard.jpg", label: "Taili Electric Motorcycle — Side Silhouette" },
  { src: "/images/taili-orca.jpg", label: "Taili Electric Motorcycle — Utility Floorboard" },
];

function KitIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3a8 8 0 0 0-8 8v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3a8 8 0 0 0-8-8Z" />
        <path d="M9 17v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2" />
        <path d="M14 11h6" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
        <path d="M8 19v2M12 17v4M16 19v2" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22v-5" />
      <path d="M9 8V2" />
      <path d="M15 8V2" />
      <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
    </svg>
  );
}

export default function MotorcyclePage() {
  return (
    <div className="bg-white pt-24 text-ink">
      <JsonLd
        data={[
          productTailiJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Taili Electric Motorcycle", path: "/motorcycle" },
          ]),
        ]}
      />

      {/* 1. Clean Editorial Hero Split */}
      <section className="mx-auto max-w-[1320px] px-5 pt-6 pb-14 md:px-10 md:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
              &bull; Taili 72V Electric &bull; {LUVION_CONTACT.city}
            </p>
            <h1 className="type-h1-page mt-4 text-ink">
              <WordReveal
                text="Meet the Taili"
                baseDelay={30}
                stepDelay={55}
              />{" "}
              <span className="text-primary">
                <WordReveal
                  text="Electric Motorcycle."
                  baseDelay={160}
                  stepDelay={55}
                />
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-[1.7] text-ink-muted">
              Quiet 100% electric acceleration, simple 6–7 hour overnight
              charging from a standard wall socket, and every riding essential
              included from day one.
            </p>

            {/* Price & Actions */}
            <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4 border-y border-border-subtle py-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                  Complete Ownership Package
                </span>
                <p className="mt-1 font-sans text-3xl font-semibold tracking-tight text-ink tabular-nums sm:text-4xl">
                  {MOTORCYCLE_SPECS.priceDisplay}
                </p>
              </div>
              <BlueCircleAction href="#enquire-bike" label="Enquire now" />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-6">
              <EditorialLink
                href="/kabaza-management"
                label="Or explore Kabaza Management"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <ClipReveal className="aspect-[4/3] w-full rounded-[10px] bg-soft">
              <PhotoPlaceholder
                src="/images/taili-cutout.png"
                fit="contain"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                label="Luvion Taili Electric Motorcycle"
                aspectClass="h-full w-full"
                variant="motorcycle"
                zoomOnHover
                className="rounded-none bg-transparent"
              />
            </ClipReveal>
          </div>
        </div>
      </section>

      {/* 2. Pure White Borderless Key Stats Strip */}
      <section className="w-full bg-white text-ink">
        <Reveal variant="rise">
          <div className="grid w-full grid-cols-2 gap-10 px-5 py-12 md:grid-cols-4 md:px-12 md:py-16">
            <div className="flex flex-col gap-1.5">
              <span className="font-sans text-5xl font-semibold tracking-tight text-ink tabular-nums md:text-6xl">
                <CountUp end={72} suffix="V" />
              </span>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Brushless Hub Motor
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-sans text-5xl font-semibold tracking-tight text-ink tabular-nums md:text-6xl">
                <CountUp end={MOTORCYCLE_SPECS.topSpeed} suffix=" km/h" />
              </span>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Top Electric Speed*
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-sans text-5xl font-semibold tracking-tight text-ink tabular-nums md:text-6xl">
                <CountUp end={MOTORCYCLE_SPECS.range} suffix=" km" />
              </span>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Range Per Charge*
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-sans text-5xl font-semibold tracking-tight text-ink tabular-nums md:text-6xl">
                <CountUp end={6} suffix="–7 hrs" />
              </span>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Overnight Home Charge*
              </span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Multi-Angle Taili Gallery Strip */}
      <section className="mx-auto max-w-[1320px] px-5 py-12 md:px-10 md:py-16">
        <Reveal variant="left">
          <div className="mb-6 flex items-center justify-between">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
              Gallery &bull; On The Road
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {GALLERY_VIEWS.map((img) => (
              <ClipReveal
                key={img.src}
                className="aspect-[16/10] overflow-hidden rounded-[10px] bg-soft"
              >
                <PhotoPlaceholder
                  src={img.src}
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  label={img.label}
                  aspectClass="h-full w-full"
                  variant="motorcycle"
                  zoomOnHover
                  className="rounded-none"
                />
              </ClipReveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 4. Unboxed Technical Specifications */}
      <section className="bg-soft/45 py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Reveal variant="right">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
                  Technical Specifications
                </p>
                <h2 className="type-h2 mt-2 text-ink">
                  Taili Utility EV{" "}
                  <span className="text-primary">Architecture.</span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                72V brushless hub-motor engineering paired with hydraulic disc
                brakes, LED lighting, and an open-frame flat floorboard built
                for daily Lilongwe commutes and Kabaza service.
              </p>
            </div>

            <div className="grid gap-10 lg:grid-cols-3">
              {MOTORCYCLE_SPECS.technicalSpecs.map((group) => (
                <div key={group.category} className="space-y-4">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    {group.category}
                  </h3>
                  <dl className="divide-y divide-border-subtle border-y border-border-subtle">
                    {group.items.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-baseline justify-between gap-4 py-3.5 text-sm"
                      >
                        <dt className="text-ink-muted">{spec.label}</dt>
                        <dd className="text-right font-semibold text-ink">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Included Gear — Unboxed Editorial Row */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <Reveal variant="scale">
            <div className="max-w-xl">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
                Included With Every Bike
              </span>
              <h2 className="type-h2 mt-3 text-ink">
                Ready to ride out of{" "}
                <span className="text-primary">Area 33.</span>
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
              {MOTORCYCLE_SPECS.includedItems.map((item, idx) => (
                <article
                  key={item.title}
                  className="flex flex-col gap-5 border-t-2 border-primary pt-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-soft text-ink">
                    <KitIcon index={idx} />
                  </span>
                  <div>
                    <h3 className="font-sans text-xl font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.7] text-ink-muted">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Bright-Blue Enquiry CTA Band */}
      <section id="enquire-bike" className="w-full bg-primary text-white">
        <Reveal variant="rise">
          <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-10 px-5 py-20 md:flex-row md:items-end md:px-10 md:py-24">
            <div className="max-w-xl space-y-3">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-lilac">
                Own or Operate &bull; {MOTORCYCLE_SPECS.priceDisplay}
              </p>
              <h2 className="type-h2 text-white">
                Interested in owning the Taili?
              </h2>
              <p className="text-sm leading-[1.7] text-sky-text sm:text-base">
                Every Luvion Electric Motorcycle comes with a protective helmet,
                weatherproof raincoat, and home charger — or ask about Kabaza
                Management from our {LUVION_CONTACT.address} showroom.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-7">
              <BlueCircleAction
                href={buildWhatsAppUrl(
                  `Hello Luvion Group, I am interested in the Taili Electric Motorcycle (${MOTORCYCLE_SPECS.priceDisplay}).`
                )}
                label="Enquire on WhatsApp"
                tone="light"
                external
              />
              <EditorialLink
                href="/contact"
                label="Contact showroom"
                tone="light"
              />
              <EditorialLink
                href="/kabaza-management"
                label="Explore Kabaza Management"
                tone="light"
              />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
