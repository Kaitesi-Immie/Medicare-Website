"use client";

import { useRef, useState } from "react";
import { uploadImage } from "@/app/admin/actions";
import { prepareImage } from "./image-utils";

export function ImageField({ name, label, defaultValue, hint, error }: {
  name: string; label: string; defaultValue: string | null; hint?: string; error?: string;
}) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const input = useRef<HTMLInputElement>(null);

  async function onFile(file: File | undefined) {
    if (!file) return;
    setBusy(true); setMessage("Uploading…");
    const fd = new FormData();
    try {
      fd.set("file", await prepareImage(file));
      const res = await uploadImage(fd);
      if (res.url) { setUrl(res.url); setMessage("Photo uploaded. Save to keep it."); }
      else setMessage(res.error ?? "The photo could not be uploaded. Please try again.");
    } catch {
      setMessage("The photo could not be uploaded. Check your connection and try again.");
    }
    setBusy(false);
    if (input.current) input.current.value = "";
  }

  return (
    <div>
      <span className="label" id={`${name}-label`}>{label}</span>
      <input type="hidden" name={name} value={url} />
      <div className="flex flex-wrap items-start gap-4">
        <div className="flex h-28 w-40 items-center justify-center overflow-hidden border border-ink/20 bg-sky-pale text-sm text-ink/70">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {url ? <img src={url} alt="Preview of the chosen photo" className="h-full w-full object-cover" /> : "No photo"}
        </div>
        <div className="space-y-2">
          <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="sr-only" id={`${name}-file`}
            aria-labelledby={`${name}-label`} aria-describedby={[hint && `${name}-hint`, error && `${name}-err`].filter(Boolean).join(" ") || undefined} onChange={(e) => onFile(e.target.files?.[0])} />
          <label htmlFor={`${name}-file`} className="btn btn-ghost cursor-pointer !py-2">{busy ? "Uploading…" : url ? "Replace photo" : "Upload photo"}</label>
          {url && !busy && <button type="button" onClick={() => setUrl("")} className="ml-2 text-sm text-ink/70 underline underline-offset-4">Remove</button>}
          <p className="text-sm text-ink/70" aria-live="polite">{message}</p>
        </div>
      </div>
      {hint && <p id={`${name}-hint`} className="hint">{hint}</p>}
      {error && <p id={`${name}-err`} className="mt-1 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}
