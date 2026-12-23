export type Status = "draft" | "published";

interface Base {
  id: string;
  status: Status;
  is_sample: boolean;
  updated_at?: string;
}

export interface Service extends Base {
  slug: string;
  title: string;
  summary: string;
  body: string;
  image_url: string | null;
  image_alt: string | null;
  featured: boolean;
  sort_order: number;
}

export interface Department extends Base {
  slug: string;
  name: string;
  summary: string;
  body: string;
  image_url: string | null;
  image_alt: string | null;
  sort_order: number;
}

export interface Doctor extends Base {
  slug: string;
  name: string;
  role: string;
  department: string | null;
  bio: string;
  photo_url: string | null;
  featured: boolean;
  sort_order: number;
}

export interface Article extends Base {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string | null;
  cover_url: string | null;
  cover_alt: string | null;
  published_at: string | null;
}

export interface Announcement extends Base {
  title: string;
  message: string;
  link_url: string | null;
  image_url: string | null;
  starts_on: string | null;
  ends_on: string | null;
}

export interface SiteSettings {
  hospital_name: string;
  tagline: string;
  hero_title: string;
  hero_text: string;
  hero_image_url: string | null;
  intro_title: string;
  intro_text: string;
  about_text: string;
  phone: string;
  emergency_phone: string;
  email: string;
  address: string;
  opening_hours: string;
  map_url: string | null;
  facebook_url: string | null;
  is_sample: boolean;
}
