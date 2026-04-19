import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Dumbbell,
  Flame,
  HeartPulse,
  Waves,
} from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { Section } from "@/components/Section";
import { brand } from "@/lib/brand";
import { prisma } from "@/lib/prisma";
import { facilities } from "@/lib/facilities";
import { formatInr, splitPipe } from "@/lib/utils";

export const revalidate = 60;

export default async function HomePage() {
  const [plans, featuredClasses, featuredTrainers] = await Promise.all([
    prisma.membershipPlan.findMany({ orderBy: { sortOrder: "asc" }, take: 3 }),
    prisma.gymClass.findMany({
      orderBy: { createdAt: "asc" },
      take: 4,
      include: { trainer: true },
    }),
    prisma.trainer.findMany({ orderBy: { sortOrder: "asc" }, take: 3 }),
  ]);

  const heroImage =
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80";

  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative overflow-hidden bg-iron-900 text-white">
        <Image
          src={heroImage}
          alt="Iron Forge Gym training floor"
          fill
          priority
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="absolute inset-0 bg-grid-iron bg-grid-lg opacity-30" />
        <div className="container-wide relative grid gap-10 py-24 sm:py-32 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-400/40 bg-brand-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-brand-200">
              <Flame className="h-3.5 w-3.5" /> {brand.positioning}
            </p>
            <h1 className="font-display text-5xl font-semibold uppercase leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {brand.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-iron-200">
              {brand.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/trial" className="btn-primary">
                Book a free trial
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/membership" className="btn-ghost-dark">
                See plans & pricing
              </Link>
            </div>
            <dl className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {brand.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-[11px] uppercase tracking-widest text-iron-400">
                    {s.label}
                  </dt>
                  <dd className="mt-1 font-display text-2xl text-white">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hidden lg:block">
            <div className="card-dark space-y-5">
              <p className="font-display text-xl uppercase tracking-wide text-white">
                Tonight at the club
              </p>
              {featuredClasses.slice(0, 3).map((c) => (
                <div
                  key={c.id}
                  className="flex items-start justify-between gap-4 rounded-xl bg-white/5 p-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{c.name}</p>
                    <p className="mt-1 text-xs text-iron-300">
                      {c.durationMin} min · {c.intensity} intensity
                    </p>
                    {c.trainer && (
                      <p className="mt-1 text-xs text-brand-300">
                        with {c.trainer.name}
                      </p>
                    )}
                  </div>
                  <Link
                    href={`/classes/${c.slug}`}
                    className="text-xs font-semibold text-brand-200 hover:text-white"
                  >
                    Book <ChevronRight className="inline h-3 w-3" />
                  </Link>
                </div>
              ))}
              <Link
                href="/schedule"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-200 hover:text-white"
              >
                Full weekly schedule <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <Section
        eyebrow="Why Iron Forge"
        title="Built for people who actually train."
        description="Not another boutique with mirrors and smoothies. Iron Forge is a real gym — built by coaches, run by coaches, and designed to get you stronger, faster and healthier."
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Dumbbell,
              title: "Serious strength equipment",
              body: "Platforms, calibrated plates, six racks, strongman gear — everything you need to lift heavy without waiting.",
            },
            {
              icon: HeartPulse,
              title: "Programmed conditioning",
              body: "From Forge Ride to Forge Fire, conditioning is coached, data-tracked and actually effective.",
            },
            {
              icon: Waves,
              title: "Recovery that works",
              body: "Heated pool, infrared sauna, cold plunge and NormaTec boots — because recovery is where progress happens.",
            },
            {
              icon: Flame,
              title: "Coaches, not cheerleaders",
              body: "Every coach is certified, teaches technique, and knows what to do when something hurts.",
            },
          ].map((p) => (
            <div key={p.title} className="card">
              <p.icon className="h-6 w-6 text-brand-500" />
              <h3 className="mt-4 font-display text-lg uppercase tracking-wide text-iron-900">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-iron-600">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Facilities preview */}
      <Section
        eyebrow="Facilities"
        title="Twelve spaces. One membership."
        description="Every facility at Iron Forge is designed for one thing: getting you to train more often."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.slice(0, 6).map((f) => (
            <Link
              key={f.slug}
              href={`/facilities#${f.slug}`}
              className="group overflow-hidden rounded-2xl border border-iron-100 bg-white transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative h-44 w-full bg-iron-100">
                <Image
                  src={f.imageUrl}
                  alt={f.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-iron-900/60 to-transparent" />
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-iron-800">
                  <f.icon className="h-3.5 w-3.5 text-brand-500" />
                  {f.name}
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm font-medium text-iron-900">{f.tagline}</p>
                <p className="mt-1 text-xs text-iron-500">
                  {f.description.slice(0, 100)}…
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/facilities" className="btn-secondary">
            Explore all {facilities.length} facilities <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      {/* Classes */}
      <Section
        eyebrow="Classes"
        title="Eighty classes every week."
        description="Barbell strength, cycling, HIIT, boxing, yoga, swim — pick your energy and show up."
        dark
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredClasses.map((c) => (
            <Link
              key={c.id}
              href={`/classes/${c.slug}`}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:border-brand-400/50"
            >
              <div className="relative h-40 w-full">
                {c.imageUrl ? (
                  <Image
                    src={c.imageUrl}
                    alt={c.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover opacity-80 transition group-hover:scale-105 group-hover:opacity-100"
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-iron-900 to-transparent" />
                <div className="absolute left-3 top-3 rounded-full bg-brand-500 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                  {c.intensity}
                </div>
              </div>
              <div className="p-4">
                <p className="font-display text-lg uppercase tracking-wide text-white">
                  {c.name}
                </p>
                <p className="mt-1 text-xs text-iron-300">{c.summary}</p>
                <p className="mt-3 text-[11px] uppercase tracking-widest text-brand-300">
                  {c.durationMin} min · cap {c.capacity}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/schedule" className="btn-primary">
            View weekly schedule <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      {/* Trainers preview */}
      <Section
        eyebrow="Coaches"
        title="Certified. Real. On the floor."
        description="Our coaches don't hide in the office. You'll meet them at the platform, in the pool, and running your classes."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTrainers.map((t) => (
            <Link
              key={t.id}
              href={`/trainers#${t.slug}`}
              className="group flex gap-4 rounded-2xl border border-iron-100 bg-white p-5 transition hover:border-brand-300"
            >
              {t.imageUrl && (
                <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-iron-100">
                  <Image
                    src={t.imageUrl}
                    alt={t.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
              )}
              <div>
                <p className="font-display text-lg uppercase tracking-wide text-iron-900">
                  {t.name}
                </p>
                <p className="text-xs uppercase tracking-wider text-brand-600">
                  {t.title}
                </p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {splitPipe(t.specialties)
                    .slice(0, 3)
                    .map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Pricing preview */}
      <Section
        eyebrow="Membership"
        title="One membership, every space, every class."
        description="No franchise fees. No surprise charges. Transparent pricing — cancel monthly or save with quarterly / annual."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((p) => {
            const perks = splitPipe(p.perks);
            return (
              <div
                key={p.id}
                className={`card flex flex-col ${
                  p.highlight ? "border-brand-400 ring-2 ring-brand-200" : ""
                }`}
              >
                {p.highlight && (
                  <span className="chip-brand mb-3 self-start">Most popular</span>
                )}
                <h3 className="font-display text-xl uppercase tracking-wide text-iron-900">
                  {p.name}
                </h3>
                <p className="text-sm text-iron-500">{p.tagline}</p>
                <p className="mt-4 font-display text-3xl text-iron-900">
                  {formatInr(p.monthlyPaise)}
                  <span className="text-sm font-normal text-iron-500"> / mo</span>
                </p>
                <ul className="mt-4 flex-1 space-y-2 text-sm text-iron-700">
                  {perks.slice(0, 4).map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/membership?plan=${p.slug}`}
                  className="btn-primary mt-6"
                >
                  Choose {p.name}
                </Link>
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-center text-sm text-iron-500">
          Prices exclude GST · multi-club & corporate plans available on request
        </p>
      </Section>

      {/* Trial CTA */}
      <section className="relative overflow-hidden bg-iron-900 py-20 text-white">
        <div className="absolute inset-0 bg-grid-iron bg-grid-lg opacity-20" />
        <div className="container-wide relative flex flex-col items-center gap-6 text-center">
          <p className="chip-brand">Free trial day</p>
          <h2 className="max-w-3xl font-display text-3xl font-semibold uppercase leading-tight sm:text-5xl">
            Walk in a visitor. Walk out with a plan.
          </h2>
          <p className="max-w-2xl text-iron-300">
            Your free trial includes a full day on the floor, a 1:1 coach session,
            and a personalised training plan for your first two weeks.
          </p>
          <Link href="/trial" className="btn-primary text-base">
            Book my free trial <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
