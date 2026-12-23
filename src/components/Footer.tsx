import Link from "next/link";
import type { SiteSettings } from "@/lib/types";
import { telHref } from "@/lib/utils";
import { Logo } from "./Logo";
import { MarkWatermark } from "./MarkWatermark";

export function Footer({ s }: { s: SiteSettings }) {
  return (
    <footer className="relative overflow-hidden bg-ink text-white/80">
      <MarkWatermark white still className="-bottom-28 -right-20 h-[28rem] w-[28rem] opacity-[0.07]" />
      <div className="wrap relative grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo light large />
          {s.tagline && <p className="mt-5 max-w-sm font-serif text-xl text-white">{s.tagline}</p>}
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="mb-4 text-sm font-medium text-white">Explore</p>
          <ul className="space-y-2.5 text-[0.95rem]">
            {[["/about", "About us"], ["/services", "Medical services"], ["/departments", "Departments"], ["/team", "Our medical team"], ["/health-insights", "Health insights"], ["/contact", "Contact us"]].map(([h, l]) => (
              <li key={h}><Link href={h} className="transition-colors hover:text-sky">{l}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="mb-4 text-sm font-medium text-white">Reach us</p>
          <address className="space-y-2.5 text-[0.95rem] not-italic">
            {s.address && <p>{s.address}</p>}
            {s.phone && <p><a href={telHref(s.phone)} className="hover:text-sky">{s.phone}</a></p>}
            {s.email && <p><a href={`mailto:${s.email}`} className="hover:text-sky">{s.email}</a></p>}
            {s.facebook_url && <p><a href={s.facebook_url} target="_blank" rel="noopener noreferrer" className="hover:text-sky">Facebook</a></p>}
            {s.opening_hours && <p className="whitespace-pre-line text-white/65">{s.opening_hours}</p>}
          </address>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-white/55 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {s.hospital_name}</p>
          {s.is_sample && <p>Some details on this site are sample content awaiting the hospital&rsquo;s own.</p>}
        </div>
      </div>
    </footer>
  );
}
