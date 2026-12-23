import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteEntity } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { EntityForm } from "@/components/admin/EntityForm";
import { entities } from "@/lib/admin-config";
import { createClient } from "@/lib/supabase/server";

type Props = { params: Promise<{ entity: string; id: string }> };

export default async function EntityEdit({ params }: Props) {
  const { entity: key, id } = await params;
  const entity = entities[key];
  if (!entity) notFound();

  const isNew = id === "new";
  let values: Record<string, string | number | boolean | null> = { sort_order: 100, is_sample: false };
  let status = "draft";

  if (!isNew) {
    const supabase = await createClient();
    const { data } = await supabase.from(entity.table).select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    values = data;
    status = String(data.status);
  }

  return (
    <div>
      <Link href={`/admin/${key}`} className="textlink text-sm text-ink/70">Back to {entity.plural.toLowerCase()}</Link>
      <h1 className="mt-4 text-4xl text-indigo">{isNew ? `New ${entity.singular}` : `Edit ${entity.singular}`}</h1>
      {!isNew && <p className="mt-2 text-sm text-ink/70">Currently {status === "published" ? "published" : "a draft"}.</p>}
      <div className="mt-8">
        <EntityForm mode="entity" entityKey={key} id={isNew ? null : id} fields={entity.fields} values={values} singular={entity.singular} />
      </div>
      {!isNew && (
        <form action={deleteEntity.bind(null, key, id)} className="mt-14 max-w-3xl border-t border-ink/15 pt-6">
          <DeleteButton label={`Delete this ${entity.singular}`} confirmText={`Delete this ${entity.singular}? This cannot be undone.`} />
        </form>
      )}
    </div>
  );
}
