import type { Metadata } from "next";
import Link from "next/link";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { Reveal, WordReveal } from "@/components/Reveal";
import { MotorcycleOrderForm } from "@/components/MotorcycleOrderForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, productTailiJsonLd } from "@/lib/seo";
import { MOTORCYCLE_SPECS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Taili Electric Motorcycle in Malawi",
  description:
    "Explore the Taili electric motorcycle by Luvion in Lilongwe, Malawi. Discover its 72V features, specifications, 6–7 hour overnight charging, and MK4,500,000 ownership package.",
  alternates: { canonical: "/motorcycle" },
};

const SPEC_ITEMS = [
  { index: "01", label: "Powertrain", value: MOTORCYCLE_SPECS.powertrain },
  {
    index: "02",
    label: "Top Speed",
    value: `${MOTORCYCLE_SPECS.topSpeed} ${MOTORCYCLE_SPECS.topSpeedUnit}`,
  },
  {
    index: "03",
    label: "Range per Charge",
    value: `Up to ${MOTORCYCLE_SPECS.range} ${MOTORCYCLE_SPECS.rangeUnit}`,
  },
  {
    index: "04",
    label: "Charging Time",
    value: `${MOTORCYCLE_SPECS.chargeTime} overnight`,
  },
];

const GALLERY_VIEWS = [
  { src: "/images/taili-hero.jpg", label: "Taili Electric Motorcycle — Front & Road Profile" },
  { src: "/images/taili-silver.jpg", label: "Taili Electric Motorcycle — Urban Commute" },
  { src: "/images/taili-leopard.jpg", label: "Taili Electric Motorcycle — Side Silhouette" },
  { src: "/images/taili-orca.jpg", label: "Taili Electric Motorcycle — Utility Floorboard" },
];

function KitIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3a8 8 0 0 0-8 8v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3a8 8 0 0 0-8-8Z" />
        <path d="M9 17v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2" />
        <path d="M14 11h6" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
        <path d="M8 19v2M12 17v4M16 19v2" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22v-5" />
      <path d="M9 8V2" />
      <path d="M15 8V2" />
      <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
    </svg>
  );
}

export default function MotorcyclePage() {
  return (
    <div className="pt-16">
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
      {/* 1. Architectural Hero Split */}
      <section className="border-b border-ink/10 bg-white bg-grid-light py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                01 / Electric Motorcycle
              </span>
              <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl">
                <WordReveal text="Built for Lilongwe roads. Zero fuel." />
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
                Quiet 100% electric acceleration, simple 6–7 hour overnight
                charging, and every riding essential included from day one.
              </p>

              {/* Price Band */}
              <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4 border-y border-ink/12 py-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                    Complete Package Price
                  </span>
                  <p className="mt-1 font-heading text-3xl font-bold tracking-tight text-ink tabular-nums sm:text-4xl">
                    {MOTORCYCLE_SPECS.priceDisplay}
                  </p>
                </div>
                <a
                  href="#enquire-bike"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:bg-primary-hover"
                >
                  <span>Reserve yours</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>

              {/* 2x2 Architectural Spec Grid */}
              <div className="mt-6 grid grid-cols-2 divide-x divide-y divide-ink/10 border border-ink/10 bg-white">
                {SPEC_ITEMS.map((spec) => (
                  <div key={spec.label} className="p-5">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                      {spec.index} &bull; {spec.label}
                    </span>
                    <p className="mt-1.5 font-heading text-lg font-bold text-ink">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Studio Cutout Stage */}
            <div className="lg:col-span-6">
              <div className="group relative overflow-hidden rounded-xl border border-accent/20 bg-ice">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-3 z-10 h-4 w-4 border-l border-t border-accent/40"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-3 z-10 h-4 w-4 border-r border-t border-accent/40"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 z-10 h-4 w-4 border-b border-l border-accent/40"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 z-10 h-4 w-4 border-b border-r border-accent/40"
                />

                <PhotoPlaceholder
                  src="/images/taili-cutout.png"
                  fit="contain"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  label="Luvion Taili Electric Motorcycle"
                  aspectClass="aspect-[4/3]"
                  variant="motorcycle"
                  zoomOnHover
                  className="rounded-none bg-transparent"
                />

                <div className="flex items-center justify-between border-t border-accent/15 bg-white/80 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted backdrop-blur-sm">
                  <span>Taili Utility EV Chassis</span>
                  <span>80 KM/H &bull; 120 KM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Multi-Angle Taili Gallery Strip (Inspired by /about-us Section 1) */}
      <section className="border-b border-ink/10 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="mb-6 flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">
              Gallery &bull; On The Road
            </span>
            <span className="font-mono text-[11px] text-ink-muted">
              04 Views
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {GALLERY_VIEWS.map((img, i) => (
              <Reveal key={img.src} delay={i * 60}>
                <figure className="group relative overflow-hidden rounded-sm border border-ink/10 bg-soft">
                  <PhotoPlaceholder
                    src={img.src}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    label={img.label}
                    aspectClass="aspect-[16/10]"
                    variant="motorcycle"
                    zoomOnHover
                    className="rounded-none"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-xs bg-ink/80 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
                    0{i + 1}
                  </span>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2.5. Researched Taili Technical Specifications */}
      <section className="border-b border-ink/10 bg-[#F5FAFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                  Technical Specifications
                </span>
                <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Taili Utility EV Architecture
                </h2>
              </div>
              <p className="max-w-md text-sm text-ink-muted">
                72V brushless hub-motor engineering paired with hydraulic disc
                brakes, LED lighting, and an open-frame flat floorboard built for
                daily Lilongwe commutes and Kabaza service.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {MOTORCYCLE_SPECS.technicalSpecs.map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl border border-ink/10 bg-white p-6"
                >
                  <h3 className="border-b border-ink/10 pb-3 font-heading text-base font-bold text-ink">
                    {group.category}
                  </h3>
                  <dl className="mt-4 divide-y divide-ink/10">
                    {group.items.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-baseline justify-between gap-4 py-3 text-sm"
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

      {/* 3. Included Gear — Dark Architectural Divider Grid (Inspired by /about-us Sec 5) */}
      <section className="bg-soft px-3 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px] rounded-2xl border border-white/10 bg-ink bg-grid-dark px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-24">
          <Reveal>
            <div className="max-w-xl">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
                Included With Every Bike
              </span>
              <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-white sm:text-4xl">
                Ready to ride out of Area 33.
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
              {MOTORCYCLE_SPECS.includedItems.map((item, idx) => (
                <article
                  key={item.title}
                  className="flex flex-col justify-between gap-12 py-8 md:px-8 md:first:pl-0 md:last:pr-0"
                >
                  <div className="flex items-center justify-between text-primary">
                    <KitIcon index={idx} />
                    <span className="font-mono text-xs text-white/45">
                      0{idx + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Enquiry Form + Kabaza Cross-link */}
      <section id="enquire-bike" className="scroll-mt-20 bg-soft py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="space-y-6 lg:col-span-5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                Own or Operate
              </span>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Reserve your motorcycle or book a viewing in Area 33
              </h2>
              <p className="text-base leading-relaxed text-ink-muted">
                Every Luvion Electric Motorcycle is priced at{" "}
                <strong className="text-ink">
                  {MOTORCYCLE_SPECS.priceDisplay}
                </strong>{" "}
                and comes with a helmet, raincoat, and charger.
              </p>

              <div className="rounded-xl border border-ink/12 bg-white p-6">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                  Managed Option
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-ink">
                  Want Luvion to manage the bike for you?
                </h3>
                <p className="mt-1.5 text-sm text-ink-muted">
                  Explore Kabaza Management where Luvion handles the rider,
                  daily operations, and collections.
                </p>
                <Link
                  href="/kabaza-management"
                  className="group mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent"
                >
                  <span>Explore Kabaza Management</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-7">
              <MotorcycleOrderForm />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
