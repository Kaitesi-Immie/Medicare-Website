import Link from "next/link";
import { notFound } from "next/navigation";
import { entities } from "@/lib/admin-config";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import { SampleTag } from "@/components/SampleTag";

type Props = { params: Promise<{ entity: string }>; searchParams: Promise<Record<string, string | undefined>> };

export default async function EntityList({ params, searchParams }: Props) {
  const { entity: key } = await params;
  const sp = await searchParams;
  const entity = entities[key];
  if (!entity) notFound();

  const supabase = await createClient();
  const { data, error } = await supabase
    .from(entity.table).select(`id, status, is_sample, updated_at, ${entity.titleField}`).order("updated_at", { ascending: false });
  const rows = (data ?? []) as unknown as Array<Record<string, string | boolean>>;

  const flash = sp.saved === "published" ? "Published. It is now live on the website."
    : sp.saved === "draft" ? "Saved as a draft. It is not visible on the website yet."
    : sp.deleted ? "Deleted." : sp.failed ? "That could not be deleted. Please try again." : "";

  return (
    <div className="max-w-4xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl text-indigo">{entity.plural}</h1>
          <p className="mt-2 text-ink/70">{entity.intro}</p>
        </div>
        <Link href={`/admin/${key}/new`} className="btn btn-primary">Add {entity.singular}</Link>
      </div>

      {flash && <p role="status" className="mt-6 border-l-4 border-sky bg-white px-4 py-3 text-sm">{flash}</p>}
      {error && <p role="alert" className="mt-6 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800">The list could not be loaded. Check the database connection.</p>}

      <ul className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
        {rows.length === 0 && !error && <li className="py-8 text-ink/70">Nothing here yet. Add your first {entity.singular}.</li>}
        {rows.map((r) => (
          <li key={String(r.id)}>
            <Link href={`/admin/${key}/${r.id}`} className="flex flex-wrap items-center justify-between gap-3 py-4 hover:bg-white">
              <span className="flex flex-wrap items-center gap-3">
                <span className="text-lg font-medium text-ink">{String(r[entity.titleField])}</span>
                <SampleTag show={Boolean(r.is_sample)} />
              </span>
              <span className="flex items-center gap-4 text-sm text-ink/70">
                <span>Updated {formatDate(String(r.updated_at))}</span>
                <span className={r.status === "published" ? "font-medium text-indigo" : ""}>{r.status === "published" ? "Published" : "Draft"}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
