import type { SiteSettings } from "@/lib/types";
import { cn, telHref } from "@/lib/utils";

const icons = {
  calendar: "M4 6.5h16v13H4zM4 10.5h16M8.5 4v4M15.5 4v4",
  phone: "M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4z",
  pin: "M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
};

interface Tile { label: string; value: string; href: string; icon: keyof typeof icons; urgent?: boolean }

export function QuickAccess({ s }: { s: SiteSettings }) {
  const hours = s.opening_hours.split("\n")[0]?.trim();
  const tiles = [
    hours && { label: "Plan your visit", value: hours, href: "/contact", icon: "calendar" },
    s.phone && { label: "Call the hospital", value: s.phone, href: telHref(s.phone), icon: "phone" },
    s.emergency_phone && { label: "Urgent cases", value: s.emergency_phone, href: telHref(s.emergency_phone), icon: "phone", urgent: true },
    s.address && { label: "Find us", value: s.address, href: s.map_url || "/contact", icon: "pin" },
  ].filter(Boolean) as Tile[];
  if (!tiles.length) return null;

  return (
    <section aria-label="Quick access" className="wrap relative z-10 -mt-24 md:-mt-28">
      <ul className="grid gap-px bg-ink/10 shadow-[0_24px_60px_-20px_rgba(32,38,56,0.35)] sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
        {tiles.map((t) => (
          <li key={t.label} className="bg-white">
            <a
              href={t.href}
              {...(t.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex h-full items-start gap-4 p-5 transition-colors duration-300 hover:bg-indigo md:p-6"
            >
              <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-indigo transition-colors duration-300 group-hover:bg-white", t.urgent ? "bg-sun" : "bg-indigo-soft")}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[t.icon]} /></svg>
              </span>
              <span>
                <span className="block font-serif text-xl text-indigo transition-colors duration-300 group-hover:text-white">{t.label}</span>
                <span className="mt-1 block text-[0.95rem] text-ink/70 transition-colors duration-300 group-hover:text-white">{t.value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
