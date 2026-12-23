import { deleteMedia } from "@/app/admin/actions";
import { CopyButton } from "@/components/admin/CopyButton";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { createClient } from "@/lib/supabase/server";

export default async function MediaPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const supabase = await createClient();
  const { data: files, error } = await supabase.storage.from("media").list("", { limit: 200, sortBy: { column: "created_at", order: "desc" } });
  const items = (files ?? []).filter((f) => f.name && f.id).map((f) => ({
    name: f.name,
    url: supabase.storage.from("media").getPublicUrl(f.name).data.publicUrl,
  }));

  return (
    <div className="max-w-5xl">
      <h1 className="text-4xl text-indigo">Images</h1>
      <p className="mt-2 max-w-2xl text-ink/70">
        Upload photos here, or directly while editing a service, doctor or article. Large photos are reduced automatically before upload.
      </p>
      <div className="mt-6"><MediaUploader /></div>
      {sp.deleted && <p role="status" className="mt-6 border-l-4 border-sky bg-white px-4 py-3 text-sm">Image deleted. Any page still using it will show an empty space until you choose another photo.</p>}
      {sp.failed && <p role="alert" className="mt-6 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800">That image could not be deleted. Please try again.</p>}
      {error && <p role="alert" className="mt-6 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800">The image library could not be loaded.</p>}
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.length === 0 && !error && <li className="text-ink/70">No images uploaded yet.</li>}
        {items.map((i) => (
          <li key={i.name}>
            <div className="aspect-[4/3] overflow-hidden bg-sky-pale">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={i.url} alt="" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <p className="mt-2 truncate text-sm text-ink/70" title={i.name}>{i.name}</p>
            <div className="mt-1 flex items-center gap-4">
              <CopyButton text={i.url} />
              <form action={deleteMedia}>
                <input type="hidden" name="name" value={i.name} />
                <DeleteButton label="Delete" confirmText="Delete this image? This cannot be undone." />
              </form>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
