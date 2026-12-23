"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn, telHref } from "@/lib/utils";
import { Logo } from "./Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/services", label: "Services" },
  { href: "/departments", label: "Departments" },
  { href: "/team", label: "Our team" },
  { href: "/health-insights", label: "Health insights" },
  { href: "/contact", label: "Contact" },
];

export function Header({ phone }: { phone: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={cn("sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur transition-shadow duration-300", scrolled && "shadow-[0_10px_30px_-18px_rgba(32,38,56,0.45)]")}>
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label="Medicare Hospital Mpigi, home"><Logo /></Link>

        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {links.slice(1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active(l.href) ? "page" : undefined}
              className={cn(
                "relative whitespace-nowrap py-1 text-[0.93rem] transition-colors hover:text-indigo",
                active(l.href) ? "text-indigo after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-sun" : "text-ink/75",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {phone && (
            <a href={telHref(phone)} className="btn btn-primary hidden whitespace-nowrap !py-2.5 sm:inline-flex">Call {phone}</a>
          )}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-ink/20 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {open ? <path d="M3 1l14 12M17 1L3 13" /> : <path d="M1 1h18M1 7h18M1 13h18" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-ink/10 bg-paper lg:hidden">
          <ul className="wrap py-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active(l.href) ? "page" : undefined}
                  className={cn("block border-b border-ink/10 py-3.5 font-serif text-xl", active(l.href) ? "text-indigo" : "text-ink")}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            {phone && (
              <li className="pt-4 pb-2"><a href={telHref(phone)} className="btn btn-primary w-full">Call {phone}</a></li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
