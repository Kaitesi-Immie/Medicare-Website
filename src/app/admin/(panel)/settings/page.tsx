import { EntityForm } from "@/components/admin/EntityForm";
import { settingsFields } from "@/lib/admin-config";
import { createClient } from "@/lib/supabase/server";

export default async function SettingsPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();

  return (
    <div>
      <h1 className="text-4xl text-indigo">Site settings</h1>
      <p className="mt-2 max-w-2xl text-ink/70">Contact details, opening hours and the wording on the home and About pages.</p>
      {sp.saved && <p role="status" className="mt-6 max-w-3xl border-l-4 border-sky bg-white px-4 py-3 text-sm">Saved. The website has been updated.</p>}
      <div className="mt-8">
        <EntityForm mode="settings" fields={settingsFields} values={data ?? { is_sample: false }} />
      </div>
    </div>
  );
}
