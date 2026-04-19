import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { Section } from "@/components/Section";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "About",
  description: `About ${brand.name} — our story, values and commitment to coaching.`,
};

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="bg-iron-900 py-20 text-white">
        <div className="container-wide grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="chip-brand">About us</p>
            <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold uppercase leading-tight sm:text-6xl">
              Built by coaches. For people who train.
            </h1>
            <p className="mt-5 max-w-2xl text-iron-300">
              {brand.name} was founded in 2019 by a powerlifter, a physio and a
              triathlete who were tired of gyms that sold memberships instead of
              results. We built the kind of gym we wanted to train in — and
              opened the doors to everyone who feels the same.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80"
              alt="Iron Forge founders on the training floor"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-90"
            />
          </div>
        </div>
      </section>

      <Section
        eyebrow="Our values"
        title="What we won't compromise on."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Coaching comes first",
              body: "Every coach is certified, insured and continuously trained. We'll never hire based on Instagram followers.",
            },
            {
              title: "Equipment that lasts",
              body: "Rogue, Eleiko, Concept 2, Peloton — we buy once and we buy right, so nothing is ever broken when you need it.",
            },
            {
              title: "Everyone is welcome",
              body: "Lifters, runners, yogis, kids, seniors, beginners. If you want to train, Iron Forge has a lane for you.",
            },
            {
              title: "No predatory contracts",
              body: "Monthly plans cancel monthly. No hidden joining fees. Freeze up to 30 days a year, no questions asked.",
            },
            {
              title: "Honest pricing",
              body: "We publish every price. You'll never be quoted something different at the front desk.",
            },
            {
              title: "We invest in the community",
              body: "Free community runs on Sunday, youth S&C clinics on Saturday, and donation-based charity sessions every quarter.",
            },
          ].map((v) => (
            <div key={v.title} className="card">
              <h3 className="font-display text-lg uppercase tracking-wide text-iron-900">
                {v.title}
              </h3>
              <p className="mt-2 text-sm text-iron-600">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-iron-50 py-16">
        <div className="container-wide grid gap-10 lg:grid-cols-3">
          {brand.stats.map((s) => (
            <div key={s.label} className="text-center lg:text-left">
              <p className="font-display text-5xl text-iron-900">{s.value}</p>
              <p className="mt-1 text-sm uppercase tracking-widest text-iron-500">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Section
        eyebrow="Visit"
        title="Find us."
        description={brand.address}
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card">
            <h3 className="font-display text-lg uppercase tracking-wide text-iron-900">
              Hours
            </h3>
            <ul className="mt-3 space-y-1 text-sm text-iron-700">
              {brand.hours.map((h) => (
                <li key={h.days}>
                  <span className="font-medium text-iron-900">{h.days}</span>:{" "}
                  {h.time}
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3 className="font-display text-lg uppercase tracking-wide text-iron-900">
              Get in touch
            </h3>
            <p className="mt-3 text-sm text-iron-700">
              Phone:{" "}
              <a href={`tel:${brand.phone}`} className="text-brand-600">
                {brand.phone}
              </a>
            </p>
            <p className="text-sm text-iron-700">
              Email:{" "}
              <a href={`mailto:${brand.email}`} className="text-brand-600">
                {brand.email}
              </a>
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-secondary">
                Contact us
              </Link>
              <Link href="/trial" className="btn-primary">
                Book a free trial
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </SiteShell>
  );
}
