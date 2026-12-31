"use client";

import { WhatsAppForm, type FormFieldConfig } from "./WhatsAppForm";
import { MOTORCYCLE_SPECS } from "@/lib/constants";

const FIELDS: FormFieldConfig[] = [
  {
    name: "name",
    label: "Full name",
    type: "text",
    required: true,
    autoComplete: "name",
  },
  {
    name: "phone",
    label: "Phone / WhatsApp number",
    type: "tel",
    required: true,
    autoComplete: "tel",
    inputMode: "tel",
  },
  {
    name: "location",
    label: "Area in Lilongwe (or city)",
    type: "text",
    required: true,
  },
  {
    name: "purpose",
    label: "How do you plan to use the bike?",
    type: "select",
    required: true,
    options: [
      "Personal commuting",
      "Business / delivery",
      "Kabaza Management",
      "Viewing & test ride at Area 33",
    ],
  },
  {
    name: "notes",
    label: "Questions or preferred viewing time (optional)",
    type: "textarea",
    required: false,
  },
];

export function MotorcycleOrderForm() {
  return (
    <WhatsAppForm
      formId="motorcycle-enquiry"
      heading="Enquire or reserve your bike"
      subheading={`Price: ${MOTORCYCLE_SPECS.priceDisplay} (includes helmet, raincoat, and charger). Opens WhatsApp pre-filled.`}
      fields={FIELDS}
      submitLabel="Send enquiry on WhatsApp"
      buildMessage={(v) =>
        [
          "Hello Luvion Group, I am interested in the Electric Motorcycle (MK4,500,000).",
          `Name: ${v.name}`,
          `Phone: ${v.phone}`,
          `Area: ${v.location}`,
          `Purpose: ${v.purpose}`,
          v.notes ? `Notes: ${v.notes}` : "",
        ]
          .filter(Boolean)
          .join("\n")
      }
    />
  );
}
