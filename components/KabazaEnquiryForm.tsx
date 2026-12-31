"use client";

import { WhatsAppForm, type FormFieldConfig } from "./WhatsAppForm";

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
    name: "city",
    label: "Current city / area",
    type: "text",
    required: true,
  },
  {
    name: "bikes",
    label: "Number of motorcycles interested in",
    type: "select",
    required: true,
    options: ["1 motorcycle", "2–3 motorcycles", "4+ motorcycles", "Just exploring details"],
  },
  {
    name: "notes",
    label: "Questions about the management agreement (optional)",
    type: "textarea",
    required: false,
  },
];

export function KabazaEnquiryForm() {
  return (
    <WhatsAppForm
      formId="kabaza-enquiry"
      heading="Enquire about Kabaza Management"
      subheading="Request the management agreement details and speak with our Lilongwe team on WhatsApp."
      fields={FIELDS}
      submitLabel="Enquire on WhatsApp"
      buildMessage={(v) =>
        [
          "Hello Luvion Group, I would like to enquire about Kabaza Management.",
          `Name: ${v.name}`,
          `Phone: ${v.phone}`,
          `Location: ${v.city}`,
          `Fleet interest: ${v.bikes}`,
          v.notes ? `Questions: ${v.notes}` : "",
        ]
          .filter(Boolean)
          .join("\n")
      }
    />
  );
}
