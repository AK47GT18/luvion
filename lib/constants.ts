export const LUVION_CONTACT = {
  company: "Luvion Group",
  slogan: "Move Up Now",
  city: "Lilongwe, Malawi",
  address: "Area 33, near Kamuzu Central Hospital Roundabout (opposite KUHeS side)",
  phoneDisplay: "+265 888 26 15 03",
  phoneHref: "tel:+265888261503",
  whatsappBase: "https://wa.me/265888261503",
  socialHandle: "@theluviongroup",
  facebookUrl: "https://www.facebook.com/theluviongroup",
  instagramUrl: "https://www.instagram.com/theluviongroup",
} as const;

export const MOTORCYCLE_SPECS = {
  priceDisplay: "MK4,500,000",
  powertrain: "100% Electric",
  topSpeed: 80,
  topSpeedUnit: "km/h",
  range: 120,
  rangeUnit: "km",
  chargeTime: "6–7 hrs",
  chargeLabel: "Overnight Charge",
  technicalSpecs: [
    {
      category: "Powertrain & Battery",
      items: [
        { label: "Architecture", value: "72V High-Efficiency Electric" },
        { label: "Motor", value: "Direct-Drive Brushless Hub Motor" },
        { label: "Top Speed", value: "80 km/h" },
        { label: "Range per Charge", value: "Up to 120 km" },
        { label: "Charging", value: "6–7 Hours Overnight (Standard Socket)" },
      ],
    },
    {
      category: "Safety, Braking & Lighting",
      items: [
        { label: "Braking System", value: "Front & Rear Hydraulic Disc Brakes" },
        { label: "Lighting", value: "High-Intensity LED Headlight & DRLs" },
        { label: "Dashboard", value: "Digital LCD/LED Speed & Battery Display" },
        { label: "Security", value: "Anti-Theft Alarm & Keyless Lock" },
      ],
    },
    {
      category: "Chassis & Utility",
      items: [
        { label: "Frame Design", value: "Open-Frame Utility Step-Through & Flat Floorboard" },
        { label: "Suspension", value: "Hydraulic Front Forks & Reinforced Rear Shocks" },
        { label: "Seating", value: "Extended Dual-Rider Comfort Saddle" },
        { label: "Included Kit", value: "Protective Helmet, Raincoat & Wall Charger" },
      ],
    },
  ],
  includedItems: [
    {
      title: "Protective Helmet",
      detail: "Included with every motorcycle for safe city riding.",
    },
    {
      title: "Weatherproof Raincoat",
      detail: "Built for Malawi's rainy season commutes.",
    },
    {
      title: "Home Wall Charger",
      detail: "Plug into a standard socket for a 6–7 hour overnight charge.",
    },
  ],
} as const;

export const RIDE_PRICING = {
  ratePerKm: 1000,
  rateDisplay: "MK1,000 per km",
  partnerName: "Vroom",
  serviceArea: "Lilongwe",
} as const;

export const KABAZA_STEPS = [
  {
    step: "01",
    title: "Buy Your Electric Bike",
    description:
      "Purchase a Luvion electric motorcycle for MK4,500,000, complete with helmet, raincoat, and charger.",
  },
  {
    step: "02",
    title: "Sign Management Agreement",
    description:
      "Complete a clear management agreement with Luvion Group outlining your ownership and agreed monthly returns.",
  },
  {
    step: "03",
    title: "Rider Assignment & Onboarding",
    description:
      "Luvion handles rider placement and onboarding so your motorcycle is ready for daily service.",
  },
  {
    step: "04",
    title: "Daily Operations & Collections",
    description:
      "Our team oversees daily operations, rider coordination, and collections on your behalf.",
  },
  {
    step: "05",
    title: "Agreed Monthly Returns",
    description:
      "Luvion pays you the agreed monthly returns while keeping operations running smoothly.",
  },
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `${LUVION_CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`;
}
