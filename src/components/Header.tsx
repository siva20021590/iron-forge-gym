"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/facilities", label: "Facilities" },
  { href: "/classes", label: "Classes" },
  { href: "/schedule", label: "Schedule" },
  { href: "/trainers", label: "Trainers" },
  { href: "/membership", label: "Membership" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-iron-100 bg-background/85 backdrop-blur">
      <div className="container-wide flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-iron-900 text-brand-400">
            <Zap className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg font-semibold uppercase tracking-wide text-iron-900">
            {brand.shortName}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-medium text-iron-700 transition hover:text-brand-600",
                  active && "bg-brand-50 text-brand-700",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/trial"
            className="hidden btn-secondary sm:inline-flex"
          >
            Free trial
          </Link>
          <Link href="/membership" className="btn-primary">
            Join now
          </Link>
          <button
            type="button"
            className="rounded-full p-2 text-iron-700 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-iron-100 bg-background/95 lg:hidden">
          <nav className="container-wide flex flex-col py-3">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium text-iron-700",
                  pathname === item.href && "bg-brand-50 text-brand-700",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/trial"
              onClick={() => setOpen(false)}
              className="btn-secondary mt-3"
            >
              Free trial
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
