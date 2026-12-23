import { z } from "zod";

export type FieldType = "text" | "textarea" | "image" | "url" | "number" | "date" | "boolean";

export interface Field {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  /** Empty input is stored as NULL (column is nullable). */
  nullable?: boolean;
  max?: number;
  rows?: number;
  hint?: string;
  placeholder?: string;
}

export interface EntityConfig {
  key: string;
  table: string;
  singular: string;
  plural: string;
  /** Column shown as the item's name in lists, and used to build its web address. */
  titleField: string;
  hasSlug: boolean;
  intro: string;
  fields: Field[];
}

const order: Field = { name: "sort_order", label: "Display order", type: "number", hint: "Lower numbers appear first. Leave as 100 to put it last." };
const BODY_HINT = "Leave a blank line between paragraphs. Start a line with ## for a heading, or with - for a bullet point.";

export const entities: Record<string, EntityConfig> = {
  services: {
    key: "services", table: "services", singular: "service", plural: "Services", titleField: "title", hasSlug: true,
    intro: "The medical services shown on the website.",
    fields: [
      { name: "title", label: "Service name", type: "text", required: true },
      { name: "summary", label: "Short description", type: "textarea", required: true, rows: 3, max: 300, hint: "One or two sentences. Shown in lists." },
      { name: "body", label: "Full description", type: "textarea", rows: 9, hint: BODY_HINT },
      { name: "image_url", label: "Photo", type: "image", nullable: true },
      { name: "image_alt", label: "Photo description", type: "text", nullable: true, hint: "Describe the photo for people who cannot see it." },
      { name: "featured", label: "Show on the home page", type: "boolean" },
      order,
    ],
  },
  departments: {
    key: "departments", table: "departments", singular: "department", plural: "Departments", titleField: "name", hasSlug: true,
    intro: "The hospital's departments.",
    fields: [
      { name: "name", label: "Department name", type: "text", required: true },
      { name: "summary", label: "Short description", type: "textarea", required: true, rows: 3, max: 300 },
      { name: "body", label: "More detail", type: "textarea", rows: 8, hint: BODY_HINT },
      { name: "image_url", label: "Photo", type: "image", nullable: true },
      { name: "image_alt", label: "Photo description", type: "text", nullable: true },
      order,
    ],
  },
  doctors: {
    key: "doctors", table: "doctors", singular: "doctor profile", plural: "Doctors", titleField: "name", hasSlug: true,
    intro: "Doctor and clinician profiles for the Our Medical Team page.",
    fields: [
      { name: "name", label: "Full name", type: "text", required: true },
      { name: "role", label: "Role or speciality", type: "text", required: true },
      { name: "department", label: "Department", type: "text", nullable: true },
      { name: "bio", label: "Short biography", type: "textarea", rows: 6, max: 1200 },
      { name: "photo_url", label: "Portrait", type: "image", nullable: true, hint: "Leave empty to show the person's initials." },
      { name: "featured", label: "Show on the home page", type: "boolean" },
      order,
    ],
  },
  articles: {
    key: "articles", table: "articles", singular: "article", plural: "Health articles", titleField: "title", hasSlug: true,
    intro: "Articles for the Health Insights page.",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "excerpt", label: "Summary", type: "textarea", required: true, rows: 3, max: 300, hint: "Shown in lists and when the article is shared." },
      { name: "body", label: "Article text", type: "textarea", rows: 16, hint: BODY_HINT },
      { name: "category", label: "Category", type: "text", nullable: true, max: 40, placeholder: "For example: Wellbeing" },
      { name: "cover_url", label: "Cover photo", type: "image", nullable: true },
      { name: "cover_alt", label: "Cover photo description", type: "text", nullable: true },
      { name: "published_at", label: "Publication date", type: "date", nullable: true, hint: "Leave empty to use today's date when you publish." },
    ],
  },
  announcements: {
    key: "announcements", table: "announcements", singular: "announcement", plural: "Announcements", titleField: "title", hasSlug: false,
    intro: "Short notices on the home page, such as outreach days or changes to opening hours.",
    fields: [
      { name: "title", label: "Headline", type: "text", required: true },
      { name: "message", label: "Message", type: "textarea", required: true, rows: 4, max: 500 },
      { name: "link_url", label: "Link", type: "url", nullable: true, hint: "Optional. A page such as /contact, or a full web address." },
      { name: "image_url", label: "Photo", type: "image", nullable: true },
      { name: "starts_on", label: "Show from", type: "date", nullable: true, hint: "Optional. Leave empty to show straight away." },
      { name: "ends_on", label: "Show until", type: "date", nullable: true, hint: "Optional. The notice hides itself after this date." },
    ],
  },
};

export const settingsFields: Field[] = [
  { name: "hospital_name", label: "Hospital name", type: "text", required: true },
  { name: "tagline", label: "Tagline", type: "text", max: 120 },
  { name: "hero_title", label: "Home page headline", type: "text", max: 140 },
  { name: "hero_text", label: "Home page opening text", type: "textarea", rows: 3, max: 300 },
  { name: "hero_image_url", label: "Home page photo", type: "image", nullable: true },
  { name: "intro_title", label: "Introduction headline", type: "text", max: 140 },
  { name: "intro_text", label: "Introduction text", type: "textarea", rows: 5, max: 800 },
  { name: "about_text", label: "About us page text", type: "textarea", rows: 12, hint: BODY_HINT },
  { name: "phone", label: "Phone number", type: "text", max: 40 },
  { name: "emergency_phone", label: "Urgent cases phone number", type: "text", max: 40 },
  { name: "email", label: "Email address", type: "text", max: 120 },
  { name: "address", label: "Address", type: "text", max: 200 },
  { name: "opening_hours", label: "Opening hours", type: "textarea", rows: 4, max: 400, hint: "Each line is shown on its own line." },
  { name: "map_url", label: "Map link", type: "url", nullable: true, hint: "A Google Maps link to the hospital." },
  { name: "facebook_url", label: "Facebook page", type: "url", nullable: true },
];

/* ---------- validation ---------- */

function schemaFor(f: Field): z.ZodTypeAny {
  const label = f.label;
  switch (f.type) {
    case "boolean":
      return z.boolean();
    case "number":
      return z.coerce.number({ invalid_type_error: `${label} must be a number.` })
        .int(`${label} must be a whole number.`).min(0, `${label} cannot be negative.`).max(100000, `${label} is too large.`);
    case "date":
      return z.string().regex(/^\d{4}-\d{2}-\d{2}$/, `${label} must be a valid date.`);
    case "image":
    case "url":
      return z.string().max(800, `${label} is too long.`)
        .refine((v) => /^(\/(?!\/)|https:\/\/)/.test(v), `${label} must start with / or https://.`);
    default:
      return z.string().max(f.max ?? (f.type === "textarea" ? 10000 : 200), `${label} is too long (maximum ${f.max ?? (f.type === "textarea" ? 10000 : 200)} characters).`);
  }
}

export function parseForm(fields: Field[], fd: FormData) {
  const data: Record<string, unknown> = {};
  const errors: Record<string, string> = {};

  for (const f of fields) {
    const raw = fd.get(f.name);
    if (f.type === "boolean") { data[f.name] = raw === "on"; continue; }

    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value) {
      if (f.required) errors[f.name] = `${f.label} is required.`;
      else data[f.name] = f.type === "number" ? 100 : f.nullable ? null : "";
      continue;
    }
    const parsed = schemaFor(f).safeParse(value);
    if (parsed.success) data[f.name] = parsed.data;
    else errors[f.name] = parsed.error.issues[0]?.message ?? `${f.label} is not valid.`;
  }
  return { data, errors };
}
