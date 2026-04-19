import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { Section } from "@/components/Section";
import { facilities } from "@/lib/facilities";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Facilities",
  description: `Explore the ${facilities.length} facilities at ${brand.name}: strength floor, cardio theatre, swim lanes, recovery spa and more.`,
};

export default function FacilitiesPage() {
  return (
    <SiteShell>
      <section className="border-b border-iron-100 bg-iron-900 py-20 text-white">
        <div className="container-wide">
          <p className="chip-brand">Facilities</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold uppercase leading-tight sm:text-6xl">
            24,000 sq ft to train. Every single day.
          </h1>
          <p className="mt-5 max-w-2xl text-iron-300">
            {brand.name} is a single flagship club in {brand.city}. Here are the
            twelve spaces that make it the only gym you&apos;ll need.
          </p>
        </div>
      </section>

      <Section>
        <div className="space-y-16">
          {facilities.map((f, idx) => (
            <div
              key={f.slug}
              id={f.slug}
              className="grid gap-10 lg:grid-cols-2 lg:items-center"
            >
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-iron-100 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={f.imageUrl}
                  alt={f.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="chip-brand mb-3 inline-flex">
                  <f.icon className="h-3.5 w-3.5" /> {f.tagline}
                </span>
                <h2 className="font-display text-3xl font-semibold uppercase tracking-tight text-iron-900 sm:text-4xl">
                  {f.name}
                </h2>
                <p className="mt-4 text-iron-600">{f.description}</p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {f.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-sm text-iron-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-iron-50 py-16">
        <div className="container-wide flex flex-col items-center gap-6 text-center">
          <h2 className="font-display text-3xl uppercase tracking-tight text-iron-900 sm:text-4xl">
            Come see it for yourself.
          </h2>
          <p className="max-w-2xl text-iron-600">
            Book a free tour with one of our coaches — we&apos;ll walk every
            floor with you and answer every question.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/trial" className="btn-primary">
              Book a tour <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/membership" className="btn-secondary">
              See plans
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
