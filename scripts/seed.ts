/**
 * Loads the sample content into Supabase so the CMS has something to edit.
 * Safe to re-run: existing rows (matched by slug) are never overwritten.
 *
 *   npm run seed
 */
import { createClient } from "@supabase/supabase-js";
import {
  sampleAnnouncements, sampleArticles, sampleDepartments, sampleDoctors, sampleServices, sampleSettings,
} from "../src/lib/sample-content";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}
const supabase = createClient(url, key, { auth: { persistSession: false } });

const withoutId = <T extends { id: string }>(rows: T[]) => rows.map(({ id: _id, ...rest }) => rest);

async function seedTable(table: string, rows: object[]) {
  const { error } = await supabase.from(table).upsert(rows, { onConflict: "slug", ignoreDuplicates: true });
  if (error) throw new Error(`${table}: ${error.message}`);
  console.log(`✓ ${table}: ${rows.length} sample rows checked`);
}

async function main() {
  await seedTable("services", withoutId(sampleServices));
  await seedTable("departments", withoutId(sampleDepartments));
  await seedTable("doctors", withoutId(sampleDoctors));
  await seedTable("articles", withoutId(sampleArticles));

  const { count } = await supabase.from("announcements").select("id", { count: "exact", head: true });
  if (!count) {
    const { error } = await supabase.from("announcements").insert(withoutId(sampleAnnouncements));
    if (error) throw new Error(`announcements: ${error.message}`);
    console.log("✓ announcements: sample rows added");
  } else {
    console.log("• announcements: already has content, skipped");
  }

  const { data: current } = await supabase.from("site_settings").select("hero_title").eq("id", 1).maybeSingle();
  if (!current?.hero_title) {
    const { error } = await supabase.from("site_settings").upsert({ id: 1, ...sampleSettings });
    if (error) throw new Error(`site_settings: ${error.message}`);
    console.log("✓ site_settings: sample text added");
  } else {
    console.log("• site_settings: already filled in, skipped");
  }
}

main().catch((e) => { console.error(e.message ?? e); process.exit(1); });
