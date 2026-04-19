import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { Section } from "@/components/Section";
import { MembershipForm } from "@/components/MembershipForm";
import { prisma } from "@/lib/prisma";
import { formatInr, splitPipe } from "@/lib/utils";

export const revalidate = 120;

export const metadata: Metadata = {
  title: "Membership & pricing",
  description:
    "Iron Forge Gym membership plans — Spark, Forge, Elite Coaching, Youth, and Family. Choose monthly, quarterly or annual billing.",
};

export default async function MembershipPage({
  searchParams,
}: {
  searchParams: { plan?: string };
}) {
  const plans = await prisma.membershipPlan.findMany({
    orderBy: { sortOrder: "asc" },
  });

  const defaultPlanSlug = searchParams.plan ?? plans.find((p) => p.highlight)?.slug;

  const planSummaries = plans.map((p) => ({
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    monthlyPaise: p.monthlyPaise,
    quarterlyPaise: p.quarterlyPaise,
    yearlyPaise: p.yearlyPaise,
  }));

  return (
    <SiteShell>
      <section className="bg-iron-900 py-20 text-white">
        <div className="container-wide">
          <p className="chip-brand">Membership</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold uppercase leading-tight sm:text-6xl">
            One plan. Every floor. Every class.
          </h1>
          <p className="mt-5 max-w-2xl text-iron-300">
            Pay monthly and cancel any time, or lock in a 10–20% saving with
            quarterly or annual. All prices include 18% GST.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-5 md:grid-cols-3 xl:grid-cols-5">
          {plans.map((p) => {
            const perks = splitPipe(p.perks);
            return (
              <article
                key={p.id}
                className={`card flex flex-col ${
                  p.highlight ? "border-brand-400 ring-2 ring-brand-200" : ""
                }`}
              >
                {p.highlight && (
                  <span className="chip-brand mb-3 self-start">Most popular</span>
                )}
                <h2 className="font-display text-xl uppercase tracking-wide text-iron-900">
                  {p.name}
                </h2>
                <p className="text-xs text-iron-500">{p.tagline}</p>
                <p className="mt-3 font-display text-3xl text-iron-900">
                  {formatInr(p.monthlyPaise)}
                  <span className="text-sm font-normal text-iron-500"> / mo</span>
                </p>
                <p className="text-xs text-iron-500">
                  or {formatInr(p.quarterlyPaise)} / qtr · {formatInr(p.yearlyPaise)} / yr
                </p>
                <ul className="mt-4 flex-1 space-y-2 text-sm text-iron-700">
                  {perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Section>

      <Section
        eyebrow="Reserve your spot"
        title="Ready to join?"
        description="Fill the form and we'll have your induction coach waiting. No card charged yet — payment is confirmed at the club."
      >
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <MembershipForm plans={planSummaries} defaultPlanSlug={defaultPlanSlug} />
          <div className="space-y-4">
            <div className="card">
              <h3 className="font-display text-lg uppercase tracking-wide text-iron-900">
                What&apos;s included in every plan
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-iron-700">
                {[
                  "Full gym floor access",
                  "Locker room + showers + daily towel",
                  "Forge Flow mobility class every Sunday",
                  "Two guest passes per quarter",
                  "Member-only events & workshops",
                ].map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3 className="font-display text-lg uppercase tracking-wide text-iron-900">
                FAQs
              </h3>
              <dl className="mt-3 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-iron-800">
                    Can I freeze my membership?
                  </dt>
                  <dd className="mt-1 text-iron-600">
                    Yes — freeze up to 30 days / year for travel, injury or work.
                    Monthly plans freeze free; quarterly/annual plans extend.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-iron-800">
                    Do I need a joining fee?
                  </dt>
                  <dd className="mt-1 text-iron-600">
                    No joining fees — ever. What you see is what you pay.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-iron-800">
                    Can I try the gym first?
                  </dt>
                  <dd className="mt-1 text-iron-600">
                    Yes — book a free trial day and a 1:1 onboarding session from
                    our Trial page.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </Section>
    </SiteShell>
  );
}
