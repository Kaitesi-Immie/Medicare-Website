"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/admin/actions";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/departments", label: "Departments" },
  { href: "/admin/doctors", label: "Doctors" },
  { href: "/admin/articles", label: "Health articles" },
  { href: "/admin/announcements", label: "Announcements" },
  { href: "/admin/media", label: "Images" },
  { href: "/admin/settings", label: "Site settings" },
];

export function AdminNav() {
  const pathname = usePathname();
  const active = (h: string) => (h === "/admin" ? pathname === "/admin" : pathname.startsWith(h));
  return (
    <nav aria-label="Admin" className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
      {items.map((i) => (
        <Link key={i.href} href={i.href} aria-current={active(i.href) ? "page" : undefined}
          className={cn("whitespace-nowrap rounded-sm px-3 py-2 text-[0.95rem] transition-colors",
            active(i.href) ? "bg-white text-indigo shadow-[inset_3px_0_0_#FEF100]" : "text-white/80 hover:bg-white/10 hover:text-white")}>
          {i.label}
        </Link>
      ))}
      <div className="flex shrink-0 gap-1 md:mt-6 md:block md:border-t md:border-white/15 md:pt-4">
        <a href="/" target="_blank" rel="noopener noreferrer" className="block whitespace-nowrap rounded-sm px-3 py-2 text-[0.95rem] text-white/80 hover:bg-white/10 hover:text-white">View website</a>
        <form action={logout}><button className="w-full whitespace-nowrap rounded-sm px-3 py-2 text-left text-[0.95rem] text-white/80 hover:bg-white/10 hover:text-white">Sign out</button></form>
      </div>
    </nav>
  );
}
