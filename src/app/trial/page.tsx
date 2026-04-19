import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { Section } from "@/components/Section";
import { TrialForm } from "@/components/TrialForm";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Free trial",
  description: `Book a free trial day at ${brand.name}. Full gym access + 1:1 coach onboarding + a custom plan.`,
};

export default function TrialPage() {
  return (
    <SiteShell>
      <section className="bg-iron-900 py-20 text-white">
        <div className="container-wide">
          <p className="chip-brand">Free trial day</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold uppercase leading-tight sm:text-6xl">
            One day on us. No pressure.
          </h1>
          <p className="mt-5 max-w-2xl text-iron-300">
            Your free trial includes a tour of the club, full access to the gym
            floor and classes for the day, and a 45-minute 1:1 coach onboarding
            to build you a plan.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="card">
              <h2 className="font-display text-xl uppercase tracking-wide text-iron-900">
                What&apos;s in your trial day
              </h2>
              <ul className="mt-3 space-y-3 text-sm text-iron-700">
                {[
                  "30-minute guided tour with a coach",
                  "Full access to the gym floor, pool and recovery spa",
                  "One coached group class of your choice",
                  "1:1 onboarding — goals, movement screen, starter plan",
                  "Complimentary smoothie at the café",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h2 className="font-display text-xl uppercase tracking-wide text-iron-900">
                What to bring
              </h2>
              <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-iron-700">
                <li>Workout clothes + indoor shoes</li>
                <li>Swimming kit (if you want the pool)</li>
                <li>Government ID for the day-pass register</li>
                <li>Water bottle — we&apos;ll refill it</li>
              </ul>
            </div>
            <div className="card bg-iron-50">
              <h2 className="font-display text-xl uppercase tracking-wide text-iron-900">
                Prefer to walk in?
              </h2>
              <p className="mt-2 text-sm text-iron-700">
                We&apos;re happy to host walk-ins too. Call{" "}
                <a href={`tel:${brand.phone}`} className="font-semibold text-brand-600">
                  {brand.phone}
                </a>{" "}
                or drop by{" "}
                <span className="font-semibold text-iron-800">{brand.address}</span>.
              </p>
            </div>
          </div>
          <TrialForm />
        </div>
      </Section>
    </SiteShell>
  );
}
