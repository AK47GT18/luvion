import { LUVION_CONTACT, MOTORCYCLE_SPECS, RIDE_PRICING } from "./constants";

const vercelUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: LUVION_CONTACT.company,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    description:
      "Electric mobility, 100% electric motorcycle ownership, Kabaza management, and Vroom ride services in Lilongwe, Malawi.",
    telephone: "+265888261503",
    sameAs: [LUVION_CONTACT.facebookUrl, LUVION_CONTACT.instagramUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: LUVION_CONTACT.address,
      addressLocality: "Lilongwe",
      addressRegion: "Central Region",
      addressCountry: "MW",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: LUVION_CONTACT.company,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
    name: LUVION_CONTACT.company,
    url: SITE_URL,
    image: `${SITE_URL}/images/taili-hero-hd.jpg`,
    telephone: "+265888261503",
    address: {
      "@type": "PostalAddress",
      streetAddress: LUVION_CONTACT.address,
      addressLocality: "Lilongwe",
      addressRegion: "Central Region",
      addressCountry: "MW",
    },
    areaServed: {
      "@type": "City",
      name: "Lilongwe",
    },
    sameAs: [LUVION_CONTACT.facebookUrl, LUVION_CONTACT.instagramUrl],
  };
}

export function productTailiJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Taili 72V Electric Motorcycle",
    brand: {
      "@type": "Brand",
      name: "Luvion",
    },
    description:
      "100% electric motorcycle offered by Luvion Group in Lilongwe, Malawi — 72V brushless hub motor, up to 80 km/h top speed, up to 120 km range per charge, 6–7 hour overnight charge, with protective helmet, raincoat, and charger included.",
    image: [
      `${SITE_URL}/images/taili-cutout.png`,
      `${SITE_URL}/images/taili-hero.jpg`,
      `${SITE_URL}/images/taili-silver.jpg`,
    ],
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/motorcycle`,
      priceCurrency: "MWK",
      price: "4500000",
      seller: { "@id": `${SITE_URL}/#organization` },
    },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Powertrain", value: MOTORCYCLE_SPECS.powertrain },
      { "@type": "PropertyValue", name: "Top Speed", value: `${MOTORCYCLE_SPECS.topSpeed} ${MOTORCYCLE_SPECS.topSpeedUnit}` },
      { "@type": "PropertyValue", name: "Range", value: `Up to ${MOTORCYCLE_SPECS.range} ${MOTORCYCLE_SPECS.rangeUnit}` },
      { "@type": "PropertyValue", name: "Charging Time", value: MOTORCYCLE_SPECS.chargeTime },
    ],
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: {
      "@type": "City",
      name: RIDE_PRICING.serviceArea,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
