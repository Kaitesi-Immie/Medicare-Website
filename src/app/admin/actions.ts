"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { entities, parseForm, settingsFields } from "@/lib/admin-config";
import { getUser } from "@/lib/auth";
import { hasSupabase } from "@/lib/supabase/public";
import { createClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/utils";

export interface FormState {
  error?: string;
  fieldErrors?: Record<string, string>;
}

const GENERIC_ERROR = "Something went wrong and your changes were not saved. Please try again.";

function refreshSite() {
  revalidatePath("/", "layout");
}

async function authed() {
  const user = await getUser();
  if (!user) redirect("/admin/login");
  return createClient();
}

/* ---------- sign in / out ---------- */

export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  if (!hasSupabase()) return { error: "The database is not connected yet. Add the Supabase keys to .env.local and restart." };
  const email = String(fd.get("email") ?? "").trim();
  const password = String(fd.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email address and password." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "That email address or password is not correct." };
  redirect("/admin");
}

export async function logout() {
  if (hasSupabase()) await (await createClient()).auth.signOut();
  redirect("/admin/login");
}

/* ---------- content ---------- */

export async function saveEntity(entityKey: string, id: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  const entity = entities[entityKey];
  if (!entity) return { error: "Unknown content type." };
  const supabase = await authed();

  const { data, errors } = parseForm(entity.fields, fd);
  if (Object.keys(errors).length) return { fieldErrors: errors, error: "Please fix the highlighted fields." };

  const status = fd.get("intent") === "publish" ? "published" : "draft";
  const values: Record<string, unknown> = { ...data, status, is_sample: fd.get("is_sample") === "on" };

  if (entityKey === "articles" && status === "published" && !values.published_at) {
    values.published_at = new Date().toISOString();
  }

  let failed: string | null = null;

  if (id) {
    const { error } = await supabase.from(entity.table).update(values).eq("id", id);
    if (error) { console.error("[admin] update", error); failed = GENERIC_ERROR; }
  } else {
    const title = String(data[entity.titleField] ?? "");
    const base = entity.hasSlug ? slugify(title) || `item-${randomBytes(2).toString("hex")}` : null;
    for (let attempt = 0; attempt < 2; attempt++) {
      const row = base ? { ...values, slug: attempt ? `${base}-${randomBytes(2).toString("hex")}` : base } : values;
      const { error } = await supabase.from(entity.table).insert(row);
      if (!error) { failed = null; break; }
      failed = GENERIC_ERROR;
      if (error.code !== "23505") { console.error("[admin] insert", error); break; }
    }
  }

  if (failed) return { error: failed };
  refreshSite();
  redirect(`/admin/${entityKey}?saved=${status}`);
}

export async function deleteEntity(entityKey: string, id: string) {
  const entity = entities[entityKey];
  if (!entity) redirect("/admin");
  const supabase = await authed();
  const { error } = await supabase.from(entity.table).delete().eq("id", id);
  if (error) console.error("[admin] delete", error);
  refreshSite();
  redirect(`/admin/${entityKey}?${error ? "failed=1" : "deleted=1"}`);
}

export async function saveSettings(_prev: FormState, fd: FormData): Promise<FormState> {
  const supabase = await authed();
  const { data, errors } = parseForm(settingsFields, fd);
  if (Object.keys(errors).length) return { fieldErrors: errors, error: "Please fix the highlighted fields." };

  const { error } = await supabase.from("site_settings").upsert({ id: 1, ...data, is_sample: fd.get("is_sample") === "on" });
  if (error) { console.error("[admin] settings", error); return { error: GENERIC_ERROR }; }
  refreshSite();
  redirect("/admin/settings?saved=1");
}

/* ---------- images ---------- */

const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };

export async function uploadImage(fd: FormData): Promise<{ url?: string; error?: string }> {
  const supabase = await authed();
  const file = fd.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose an image to upload." };
  const ext = TYPES[file.type];
  if (!ext) return { error: "Use a JPG, PNG, WebP or AVIF image." };
  if (file.size > 8 * 1024 * 1024) return { error: "That image is larger than 8 MB. Try a smaller one." };

  const stem = slugify(file.name.replace(/\.\w+$/, "")) || "image";
  const path = `${Date.now()}-${randomBytes(3).toString("hex")}-${stem}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file, { contentType: file.type, cacheControl: "31536000" });
  if (error) { console.error("[admin] upload", error); return { error: "The image could not be uploaded. Please try again." }; }

  return { url: supabase.storage.from("media").getPublicUrl(path).data.publicUrl };
}

export async function deleteMedia(fd: FormData) {
  const supabase = await authed();
  const name = String(fd.get("name") ?? "");
  const { error } = await supabase.storage.from("media").remove([name]);
  if (error) console.error("[admin] delete image", error);
  revalidatePath("/admin/media");
  redirect(`/admin/media?${error ? "failed=1" : "deleted=1"}`);
}
