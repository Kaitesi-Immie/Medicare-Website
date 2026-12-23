import { createPublicClient, hasSupabase } from "./supabase/public";
import {
  sampleAnnouncements, sampleArticles, sampleDepartments, sampleDoctors, sampleServices, sampleSettings,
} from "./sample-content";
import type { Announcement, Article, Department, Doctor, Service, SiteSettings } from "./types";

/* eslint-disable @typescript-eslint/no-explicit-any */
async function rows<T>(table: string, fallback: T[], build: (q: any) => any): Promise<T[]> {
  if (!hasSupabase()) return fallback; // preview mode: no database configured
  try {
    const { data, error } = await build(createPublicClient().from(table).select("*"));
    if (error) throw error;
    return (data ?? []) as T[];
  } catch (err) {
    console.error(`[cms] could not load ${table}`, err);
    return [];
  }
}

/** Used when the database is unreachable or empty: never shows invented details as if they were real. */
const neutralSettings: SiteSettings = {
  ...sampleSettings, about_text: "", phone: "", emergency_phone: "", email: "", address: "", opening_hours: "", is_sample: false,
};

export async function getSettings(): Promise<SiteSettings> {
  if (!hasSupabase()) return sampleSettings;
  try {
    const { data, error } = await createPublicClient().from("site_settings").select("*").eq("id", 1).maybeSingle();
    if (error) throw error;
    return { ...neutralSettings, ...(data ?? {}) } as SiteSettings;
  } catch (err) {
    console.error("[cms] could not load site_settings", err);
    return neutralSettings;
  }
}

export const getServices = () =>
  rows<Service>("services", sampleServices, (q) => q.order("sort_order").order("title"));
export async function getService(slug: string) {
  return (await getServices()).find((s) => s.slug === slug) ?? null;
}

export const getDepartments = () =>
  rows<Department>("departments", sampleDepartments, (q) => q.order("sort_order").order("name"));

export const getDoctors = () =>
  rows<Doctor>("doctors", sampleDoctors, (q) => q.order("sort_order").order("name"));

export const getArticles = () =>
  rows<Article>("articles", sampleArticles, (q) => q.order("published_at", { ascending: false, nullsFirst: false }));
export async function getArticle(slug: string) {
  return (await getArticles()).find((a) => a.slug === slug) ?? null;
}

export async function getActiveAnnouncements(): Promise<Announcement[]> {
  const all = await rows<Announcement>("announcements", sampleAnnouncements, (q) => q.order("created_at", { ascending: false }));
  const today = new Date().toISOString().slice(0, 10);
  return all.filter((a) => (!a.starts_on || a.starts_on <= today) && (!a.ends_on || a.ends_on >= today));
}
