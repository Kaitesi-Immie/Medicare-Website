import Link from "next/link";
import { entities } from "@/lib/admin-config";
import { createClient } from "@/lib/supabase/server";

export default async function Dashboard() {
  const supabase = await createClient();
  const results = await Promise.all(
    Object.values(entities).map(async (e) => {
      const { data } = await supabase.from(e.table).select("status,is_sample");
      const rows = data ?? [];
      return {
        e,
        published: rows.filter((r) => r.status === "published").length,
        drafts: rows.filter((r) => r.status === "draft").length,
        samples: rows.filter((r) => r.is_sample).length,
      };
    }),
  );
  const { data: settings } = await supabase.from("site_settings").select("is_sample").eq("id", 1).maybeSingle();
  const totalSamples = results.reduce((n, r) => n + r.samples, settings?.is_sample ? 1 : 0);

  return (
    <div className="max-w-4xl">
      <h1 className="text-4xl text-indigo">Dashboard</h1>
      <p className="mt-2 text-ink/70">Changes you publish appear on the website within moments.</p>

      {totalSamples > 0 && (
        <p className="mt-8 border-l-4 border-sun bg-white px-4 py-3">
          {totalSamples} {totalSamples === 1 ? "item is" : "items are"} still sample content. Open each one, replace the details, then untick &ldquo;Still sample content&rdquo;.
        </p>
      )}

      <ul className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
        {results.map(({ e, published, drafts, samples }) => (
          <li key={e.key} className="flex flex-wrap items-center justify-between gap-4 py-5">
            <div>
              <h2 className="text-2xl text-ink">{e.plural}</h2>
              <p className="text-sm text-ink/70">
                {published} published · {drafts} {drafts === 1 ? "draft" : "drafts"}{samples > 0 && ` · ${samples} sample`}
              </p>
            </div>
            <div className="flex gap-3">
              <Link href={`/admin/${e.key}`} className="btn btn-ghost !py-2">Manage</Link>
              <Link href={`/admin/${e.key}/new`} className="btn btn-primary !py-2">Add new</Link>
            </div>
          </li>
        ))}
        <li className="flex flex-wrap items-center justify-between gap-4 py-5">
          <div>
            <h2 className="text-2xl text-ink">Site settings</h2>
            <p className="text-sm text-ink/70">Contact details, opening hours, home page and About page text.</p>
          </div>
          <Link href="/admin/settings" className="btn btn-ghost !py-2">Edit</Link>
        </li>
      </ul>
    </div>
  );
}
