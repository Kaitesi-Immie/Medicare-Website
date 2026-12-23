/**
 * Placeholder content. It is used in two ways:
 *  1. `npm run seed` writes it into Supabase so the CMS has something to edit.
 *  2. Without Supabase keys, the public site renders it as a preview.
 *
 * Everything here is INVENTED (is_sample = true): the people, contact details,
 * hours and hospital story are fictional. Phone numbers use the unassigned 000
 * prefix and the email uses the reserved .example domain, so neither can reach
 * a real person. The hospital's
 * administrator replaces it from the CMS; saving an entry clears its sample flag
 * unless "Still sample content" is left ticked.
 */
import type { Announcement, Article, Department, Doctor, Service, SiteSettings } from "./types";

const S = { status: "published" as const, is_sample: true };

export const sampleSettings: SiteSettings = {
  hospital_name: "Medicare Hospital Mpigi",
  tagline: "Care for Mpigi and the communities around it",
  hero_title: "Dependable hospital care, close to home in Mpigi.",
  hero_text:
    "Outpatient consultations, surgery, dental care, laboratory tests and imaging, together on one welcoming campus.",
  hero_image_url: "/images/hero-walkway.jpg",
  intro_title: "A hospital that treats every visit with the same care.",
  intro_text:
    "Medicare Hospital Mpigi serves patients and families with a broad range of services under one roof. Our teams work together so you spend less time finding your way and more time getting the care you came for.",
  about_text: "Medicare Hospital Mpigi began as a small clinic with a simple aim: nobody in Mpigi should have to travel to the city for everyday hospital care.\n\nAs more families came through the gate, the clinic grew around its courtyard. Consultation rooms were joined by a laboratory, then a dental clinic, imaging, a theatre and wards. The mango tree in the middle stayed, and patients still wait in its shade.\n\n## What patients can expect\n\n- A friendly welcome at reception and clear directions to the right room\n- Staff who explain what happens next, in Luganda or English\n- Costs discussed with you before treatment begins\n- Most tests done on the same campus, so there is less travelling between places\n\n## Beyond the hospital gate\n\nOur outreach team takes screening and health advice to schools, markets and trading centres around the district. If your community would like a visit, contact us.",
  phone: "+256 000 214 300",
  emergency_phone: "+256 000 214 911",
  email: "info@medicarempigi.example",
  address: "Plot 14, Hospital Road, Mpigi Town, Uganda",
  opening_hours: "Monday to Saturday, 8am to 8pm\nSunday, 9am to 2pm\nUrgent cases, day and night",
  map_url: null,
  facebook_url: null,
  is_sample: true,
};

export const sampleServices: Service[] = [
  {
    id: "sample-svc-1", slug: "outpatient-care", title: "Outpatient care",
    summary: "Consultations with our clinicians for everyday and ongoing health needs, without an overnight stay.",
    body: "Most visits start here. You register at reception, a nurse takes your basic measurements, and a clinician sees you in a private room. If you need a test or a scan, it can usually be arranged on the same campus.\n\n## Before you come\n\n- Bring any previous medical records\n- List the medicines you currently take\n- Arrive a little early for registration\n\n## Follow-up visits\n\nYour clinician will tell you whether to come back and when. Reception can book the visit before you leave.",
    image_url: "/images/consultation.jpg", image_alt: "A consultation room with a clinician at a desk",
    featured: true, sort_order: 10, ...S,
  },
  {
    id: "sample-svc-2", slug: "emergency-and-ambulance", title: "Emergency and ambulance transfers",
    summary: "Prompt attention for urgent cases, with an ambulance for transfers when a patient needs to move.",
    body: "Come straight to the hospital if someone needs urgent attention. Staff at the entrance will direct you, and the most serious cases are seen first.\n\n## When you call\n\n- Say where the patient is, with a nearby landmark\n- Describe what happened and how the patient is now\n- Keep your phone on so the team can reach you\n\n## Transfers\n\nWhen a patient needs care at another hospital, our ambulance can take them there with their notes.",
    image_url: "/images/ambulance.jpg", image_alt: "A Medicare Hospital Mpigi ambulance parked at the hospital",
    featured: false, sort_order: 20, ...S,
  },
  {
    id: "sample-svc-3", slug: "surgery-and-theatre", title: "Surgery and theatre",
    summary: "A dedicated theatre with the equipment to support planned and urgent procedures.",
    body: "Our theatre supports planned operations and urgent procedures. Before any operation, the surgical team explains what will happen, answers your questions and asks for your consent.\n\n## Preparing for surgery\n\n- Follow the instructions you are given about eating and drinking\n- Tell the team about allergies and all medicines you take\n- Arrange for someone to take you home\n\n## Afterwards\n\nNurses watch over you as you recover, and you leave with written advice and a date for your review.",
    image_url: "/images/theatre.jpg", image_alt: "An operating table in the hospital theatre",
    featured: true, sort_order: 30, ...S,
  },
  {
    id: "sample-svc-4", slug: "dental-care", title: "Dental care",
    summary: "Check-ups and treatment in a bright, well-equipped dental clinic.",
    body: "From a first check-up to a troublesome tooth, the dental team sees adults and children in a bright, modern room.\n\n## What we help with\n\n- Check-ups and cleaning\n- Fillings\n- Tooth removal\n- Advice on caring for children's teeth\n\nCall ahead to book. If you are in pain, tell reception so you can be seen as early as possible.",
    image_url: "/images/dental.jpg", image_alt: "A dental chair and lamp in the dental clinic",
    featured: true, sort_order: 40, ...S,
  },
  {
    id: "sample-svc-5", slug: "laboratory-services", title: "Laboratory services",
    summary: "On-site testing so results reach your clinician quickly.",
    body: "Samples are taken and tested on site, and results go straight to the clinician who asked for them.\n\n## Common tests\n\n- Malaria tests\n- Full blood count\n- Blood sugar\n- Urine tests\n- Pregnancy tests\n\nSome tests need you to avoid food beforehand. Your clinician will tell you if this applies. Results are private and are explained to you in person.",
    image_url: "/images/laboratory.jpg", image_alt: "Laboratory analysers on a bench",
    featured: false, sort_order: 50, ...S,
  },
  {
    id: "sample-svc-6", slug: "x-ray-and-imaging", title: "X-ray and imaging",
    summary: "Diagnostic imaging, including X-ray and ultrasound, to support accurate diagnosis.",
    body: "Imaging helps your clinician see what an examination cannot. We offer X-ray and ultrasound, including scans during pregnancy.\n\n## Your appointment\n\n- Bring your request form and any earlier images\n- Wear loose clothing and leave jewellery at home\n- Tell the staff before an X-ray if you are or might be pregnant\n\nYour images are shared with your clinician, who will go through them with you.",
    image_url: "/images/xray-detail.jpg", image_alt: "The tube head of an X-ray machine",
    featured: true, sort_order: 60, ...S,
  },
  {
    id: "sample-svc-7", slug: "inpatient-care", title: "Inpatient care",
    summary: "Clean, quiet wards for patients who need to stay and be monitored.",
    body: "When you need to stay, our wards offer a clean bed, regular checks by nurses and a daily visit from a clinician.\n\n## What to bring\n\n- Comfortable clothes and slippers\n- Toiletries and a towel\n- Your current medicines\n\n## Visiting hours\n\nFamily and friends are welcome from 12pm to 2pm and from 5pm to 7pm. Please keep to two visitors at a time so that everyone can rest.",
    image_url: "/images/ward.jpg", image_alt: "A hospital ward with beds",
    featured: false, sort_order: 70, ...S,
  },
  {
    id: "sample-svc-8", slug: "community-outreach", title: "Community outreach",
    summary: "Health camps that bring screening and advice to people where they live.",
    body: "Our health camps set up in schools, markets and places of worship, so that people can speak to a clinician close to home.\n\n## At a health camp\n\n- Blood pressure and blood sugar checks\n- General health advice\n- Dental checks\n- Referral to the hospital when more care is needed\n\nTo request a visit, contact us with your location and the dates that suit your community.",
    image_url: "/images/outreach-tent.jpg", image_alt: "A hospital health camp tent with a Medicare Hospital Mpigi banner",
    featured: false, sort_order: 80, ...S,
  },
];

export const sampleDepartments: Department[] = [
  { id: "sample-dep-1", slug: "outpatient", name: "Outpatient",
    summary: "The first point of contact for most visits.",
    body: "Reception staff register you, a nurse checks how urgent your needs are, and a clinician sees you. From here you may be referred to the laboratory, imaging or another department, and someone will show you the way.",
    image_url: "/images/veranda.jpg", image_alt: "Patients waiting on a shaded hospital veranda", sort_order: 10, ...S },
  { id: "sample-dep-2", slug: "dental", name: "Dental",
    summary: "Routine and restorative dental care.",
    body: "The dental team treats adults and children, with an emphasis on prevention. Book by phone, or ask at reception after another appointment.",
    image_url: "/images/dental-unit.jpg", image_alt: "A dental room with a clinician at a computer", sort_order: 20, ...S },
  { id: "sample-dep-3", slug: "laboratory", name: "Laboratory",
    summary: "Diagnostic testing behind every confident decision.",
    body: "Our laboratory staff handle blood, urine and other routine tests on site. Many results are ready the same day, and your clinician will explain what they mean.",
    image_url: "/images/laboratory.jpg", image_alt: "Laboratory analysers", sort_order: 30, ...S },
  { id: "sample-dep-4", slug: "imaging", name: "Imaging",
    summary: "X-ray and ultrasound under one roof.",
    body: "The imaging team carries out X-ray and ultrasound examinations. Bring a request form from your clinician. Staff will explain how to prepare and stay with you throughout.",
    image_url: "/images/xray-room.jpg", image_alt: "A mobile X-ray unit in the imaging room", sort_order: 40, ...S },
  { id: "sample-dep-5", slug: "theatre", name: "Theatre and anaesthesia",
    summary: "Equipped for planned and urgent procedures.",
    body: "Surgeons, anaesthesia staff and theatre nurses work as one team. They meet you before your operation, look after you during it and hand over to the ward when you are ready.",
    image_url: "/images/anaesthesia.jpg", image_alt: "An anaesthesia machine beside an operating table", sort_order: 50, ...S },
  { id: "sample-dep-6", slug: "wards", name: "Wards",
    summary: "Rest and observation for patients who stay with us.",
    body: "Nurses are on the ward day and night. Visiting is from 12pm to 2pm and from 5pm to 7pm, and one family member may stay with a child.",
    image_url: "/images/ward.jpg", image_alt: "Beds in a hospital ward", sort_order: 60, ...S },
];

export const sampleDoctors: Doctor[] = [
  { id: "sample-doc-1", slug: "grace-namutebi", name: "Dr. Grace Namutebi", role: "General medicine",
    department: "Outpatient", bio: "Grace sees adults and children in the outpatient clinic and has a special interest in long-term conditions such as high blood pressure. She speaks Luganda and English.",
    photo_url: null, featured: true, sort_order: 10, ...S },
  { id: "sample-doc-2", slug: "daniel-ssekitto", name: "Dr. Daniel Ssekitto", role: "Surgery",
    department: "Theatre and anaesthesia", bio: "Daniel leads the theatre team. He is known for drawing a quick sketch to explain each operation, so patients know what to expect. He speaks Luganda, English and Swahili.",
    photo_url: null, featured: true, sort_order: 20, ...S },
  { id: "sample-doc-3", slug: "miriam-akello", name: "Dr. Miriam Akello", role: "Dental care",
    department: "Dental", bio: "Miriam looks after teeth of all ages and enjoys putting nervous children at ease. She also joins school visits with the outreach team. She speaks English, Luo and Luganda.",
    photo_url: null, featured: true, sort_order: 30, ...S },
  { id: "sample-doc-4", slug: "joel-mugerwa", name: "Joel Mugerwa", role: "Radiographer",
    department: "Imaging", bio: "Joel carries out X-ray and ultrasound examinations and talks patients through every step. He speaks Luganda and English.",
    photo_url: null, featured: false, sort_order: 40, ...S },
];

export const sampleArticles: Article[] = [
  { id: "sample-art-1", slug: "what-to-bring-when-you-visit", title: "What to bring when you visit the hospital",
    excerpt: "A short checklist that makes registration quicker and your consultation more useful.",
    body: "This is a sample article. It is general information and not medical advice.\n\nA little preparation makes a visit smoother for you and for the clinician who sees you.\n\n## A simple checklist\n\n- Any previous medical records or test results\n- A list of the medicines you take, including doses\n- A note of your symptoms and when they began\n- Someone to accompany you if you are unwell\n\n## Ask questions\n\nWrite down what you want to ask before you arrive. It is easy to forget once you are in the room.",
    category: "Visiting", cover_url: "/images/reception.jpg", cover_alt: "Visitors at the hospital reception desk",
    published_at: "2026-12-01T08:00:00Z", ...S },
  { id: "sample-art-2", slug: "why-regular-check-ups-matter", title: "Why regular check-ups are worth the time",
    excerpt: "Routine visits help clinicians spot concerns early and help you understand your own health.",
    body: "This is a sample article. It is general information and not medical advice.\n\nA check-up is a conversation as much as an examination. It gives you a chance to raise small worries before they become large ones.\n\n## What a check-up can cover\n\n- A review of your general health and history\n- Basic measurements your clinician considers useful\n- Advice on the next steps, if any are needed\n\nYour clinician will tell you how often a visit makes sense for you.",
    category: "Wellbeing", cover_url: "/images/courtyard-mango.jpg", cover_alt: "The hospital courtyard with a mango tree",
    published_at: "2026-11-20T08:00:00Z", ...S },
  { id: "sample-art-3", slug: "staying-well-in-the-rainy-season", title: "Staying well in the rainy season",
    excerpt: "Everyday habits that help families stay healthy when the weather turns wet.",
    body: "This is a sample article. It is general information and not medical advice.\n\nWet weather changes daily life. A few steady habits go a long way.\n\n## Everyday habits\n\n- Wash hands often with clean water and soap\n- Drink water that has been boiled or treated\n- Sleep under a treated net where mosquitoes are common\n- Seek care early if a child or elderly relative becomes unwell\n\nIf you are worried about symptoms, visit the hospital or call ahead.",
    category: "Seasonal", cover_url: "/images/grounds-path.jpg", cover_alt: "A paved path through the hospital grounds after rain",
    published_at: "2026-11-05T08:00:00Z", ...S },
];

export const sampleAnnouncements: Announcement[] = [
  { id: "sample-ann-1", title: "Free community health camp",
    message: "Join us at the hospital grounds on the last Saturday of the month, 9am to 3pm, for blood pressure checks, dental checks and health advice. Everyone is welcome.",
    link_url: "/contact", image_url: "/images/outreach-tent.jpg", starts_on: null, ends_on: null, ...S },
];
