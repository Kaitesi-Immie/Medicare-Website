"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Department } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Photo } from "./Photo";
import { SampleTag } from "./SampleTag";

export function DepartmentExplorer({ departments }: { departments: Department[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent) {
    const last = departments.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="grid gap-8 md:grid-cols-12 md:gap-12">
      <div role="tablist" aria-label="Departments" onKeyDown={onKeyDown}
        className="-mx-5 flex overflow-x-auto px-5 py-1 md:col-span-4 md:mx-0 md:flex-col md:overflow-visible md:p-0">
        {departments.map((d, i) => (
          <button
            key={d.id} type="button" role="tab" id={`dept-tab-${d.slug}`}
            ref={(el) => { tabs.current[i] = el; }}
            aria-selected={i === active} aria-controls={`dept-panel-${d.slug}`} tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "shrink-0 whitespace-nowrap border-l-4 px-5 py-3 text-left font-serif text-2xl transition-colors duration-300 md:whitespace-normal md:py-4 lg:text-3xl",
              i === active ? "border-sun bg-white text-indigo" : "border-transparent text-ink/[0.55] hover:text-indigo",
            )}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="min-w-0 md:col-span-8">
        <div className="relative aspect-[16/10] overflow-hidden bg-sky-pale">
          {departments.map((d, i) => (
            <div key={d.id} aria-hidden={i !== active} className={cn("absolute inset-0 transition-opacity duration-700", i === active ? "opacity-100" : "opacity-0")}>
              <Photo src={d.image_url} alt={d.image_alt ?? d.name} sizes="(min-width: 768px) 66vw, 100vw" />
            </div>
          ))}
        </div>
        {departments.map((d, i) => (
          <div key={d.id} role="tabpanel" id={`dept-panel-${d.slug}`} aria-labelledby={`dept-tab-${d.slug}`} hidden={i !== active}
            className="mt-6 flex flex-wrap items-center justify-between gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <p className="lead">{d.summary}</p>
              <SampleTag show={d.is_sample} />
            </div>
            <Link href={`/departments#${d.slug}`} className="btn btn-ghost">About {d.name}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
