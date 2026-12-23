"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { uploadImage } from "@/app/admin/actions";
import { prepareImage } from "./image-utils";

export function MediaUploader() {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    const problems: string[] = [];
    let done = 0;
    for (const file of Array.from(files)) {
      setStatus(`Uploading ${done + 1} of ${files.length}…`);
      const fd = new FormData();
      const res = await prepareImage(file).then((f) => { fd.set("file", f); return uploadImage(fd); })
        .catch(() => ({ error: "could not be uploaded. Check your connection." }));
      if (res.error) problems.push(`${file.name}: ${res.error}`); else done++;
    }
    setBusy(false);
    setStatus(problems.length ? problems.join(" ") : `${done} image${done === 1 ? "" : "s"} uploaded.`);
    if (input.current) input.current.value = "";
    router.refresh();
  }

  return (
    <div>
      <input ref={input} id="media-files" type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif" className="sr-only" onChange={(e) => onFiles(e.target.files)} />
      <label htmlFor="media-files" className="btn btn-primary cursor-pointer">{busy ? "Uploading…" : "Upload images"}</label>
      <p className="mt-3 text-sm text-ink/70" aria-live="polite">{status}</p>
    </div>
  );
}
