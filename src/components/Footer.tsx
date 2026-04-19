import Link from "next/link";
import { Zap } from "lucide-react";
import { brand } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="border-t border-iron-100 bg-iron-900 text-iron-100">
      <div className="container-wide grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-500 text-white">
              <Zap className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <span className="font-display text-xl uppercase tracking-wide text-white">
              {brand.name}
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm text-iron-300">
            {brand.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <Link href="/trial" className="btn-primary">
              Book a free trial
            </Link>
            <Link
              href="/membership"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              See plans
            </Link>
          </div>
        </div>
        <div>
          <h4 className="font-display text-sm uppercase tracking-wider text-brand-300">
            Visit us
          </h4>
          <p className="mt-3 text-sm text-iron-200">{brand.address}</p>
          <p className="mt-1 text-sm text-iron-200">{brand.phone}</p>
          <p className="mt-1 text-sm text-iron-200">{brand.email}</p>
          <ul className="mt-4 flex flex-col gap-1 text-sm">
            <li>
              <Link href="/facilities" className="hover:text-white">
                Facilities
              </Link>
            </li>
            <li>
              <Link href="/classes" className="hover:text-white">
                Classes
              </Link>
            </li>
            <li>
              <Link href="/trainers" className="hover:text-white">
                Trainers
              </Link>
            </li>
            <li>
              <Link href="/schedule" className="hover:text-white">
                Schedule
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm uppercase tracking-wider text-brand-300">
            Hours
          </h4>
          <ul className="mt-3 space-y-1 text-sm text-iron-200">
            {brand.hours.map((h) => (
              <li key={h.days}>
                <span className="font-medium text-white">{h.days}</span>
                <br />
                {h.time}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col justify-between gap-2 py-4 text-xs text-iron-400 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <Link href="/admin/login" className="hover:text-white">
              Staff login
            </Link>
            <a href={brand.instagram} className="hover:text-white">
              Instagram
            </a>
            <a href={brand.youtube} className="hover:text-white">
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
