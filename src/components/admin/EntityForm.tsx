"use client";

import { useActionState } from "react";
import { saveEntity, saveSettings, type FormState } from "@/app/admin/actions";
import type { Field } from "@/lib/admin-config";
import { ImageField } from "./ImageField";

type Values = Record<string, string | number | boolean | null | undefined>;

function dateValue(v: unknown) {
  return typeof v === "string" ? v.slice(0, 10) : "";
}

export function EntityForm({ mode, entityKey, id, fields, values, singular }: {
  mode: "entity" | "settings";
  entityKey?: string;
  id?: string | null;
  fields: Field[];
  values: Values;
  singular?: string;
}) {
  const action = mode === "settings" ? saveSettings : saveEntity.bind(null, entityKey!, id ?? null);
  const [state, formAction, pending] = useActionState<FormState, FormData>(action as never, {});
  const err = (n: string) => state.fieldErrors?.[n];

  return (
    <form action={formAction} className="max-w-3xl space-y-7" noValidate>
      {state.error && (
        <div role="alert" className="border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800">{state.error}</div>
      )}

      {fields.map((f) => {
        const v = values[f.name];
        const e = err(f.name);
        const describedBy = [f.hint ? `${f.name}-hint` : "", e ? `${f.name}-err` : ""].filter(Boolean).join(" ") || undefined;
        const common = { id: f.name, name: f.name, "aria-describedby": describedBy, "aria-invalid": e ? true : undefined };

        if (f.type === "image") {
          return <ImageField key={f.name} name={f.name} label={f.label} defaultValue={(v as string) ?? ""} hint={f.hint} error={e} />;
        }
        if (f.type === "boolean") {
          return (
            <div key={f.name}>
              <label className="flex items-center gap-3 text-[0.95rem]">
                <input type="checkbox" name={f.name} defaultChecked={Boolean(v)} className="h-5 w-5 accent-indigo" />
                {f.label}
              </label>
            </div>
          );
        }
        return (
          <div key={f.name}>
            <label htmlFor={f.name} className="label">{f.label}{f.required && <span className="text-red-700"> *</span>}</label>
            {f.type === "textarea" ? (
              <textarea {...common} rows={f.rows ?? 4} defaultValue={(v as string) ?? ""} placeholder={f.placeholder} className="field" />
            ) : f.type === "number" ? (
              <input {...common} type="number" min={0} defaultValue={(v as number) ?? 100} className="field max-w-[10rem]" />
            ) : f.type === "date" ? (
              <input {...common} type="date" defaultValue={dateValue(v)} className="field max-w-[14rem]" />
            ) : (
              <input {...common} type="text" defaultValue={(v as string) ?? ""} placeholder={f.placeholder} className="field" />
            )}
            {f.hint && <p id={`${f.name}-hint`} className="hint">{f.hint}</p>}
            {e && <p id={`${f.name}-err`} className="mt-1 text-sm font-medium text-red-700">{e}</p>}
          </div>
        );
      })}

      <div className="border-t border-ink/15 pt-6">
        <label className="flex items-start gap-3 text-[0.95rem]">
          <input type="checkbox" name="is_sample" defaultChecked={Boolean(values.is_sample)} className="mt-0.5 h-5 w-5 accent-indigo" />
          <span>
            Still sample content
            <span className="hint block">Untick this once the details are verified. The &ldquo;Sample&rdquo; label then disappears from the website.</span>
          </span>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {mode === "settings" ? (
          <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">{pending ? "Saving…" : "Save changes"}</button>
        ) : (
          <>
            <button type="submit" name="intent" value="publish" disabled={pending} className="btn btn-primary disabled:opacity-60">{pending ? "Saving…" : "Publish"}</button>
            <button type="submit" name="intent" value="draft" disabled={pending} className="btn btn-ghost disabled:opacity-60">Save as draft</button>
            <p className="text-sm text-ink/70">Drafts are never shown on the website{singular ? `. Publish this ${singular} when it is ready.` : "."}</p>
          </>
        )}
      </div>
    </form>
  );
}
