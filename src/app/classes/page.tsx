import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { Section } from "@/components/Section";
import { prisma } from "@/lib/prisma";
import { brand } from "@/lib/brand";
import { intensityLabel } from "@/lib/seed-data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Classes",
  description: `Explore every coached class at ${brand.name}: strength, HIIT, cycling, boxing, yoga, swim and more.`,
};

export default async function ClassesPage() {
  const classes = await prisma.gymClass.findMany({
    orderBy: { createdAt: "asc" },
    include: { trainer: true, sessions: true },
  });

  const intensities = ["low", "medium", "high", "elite"] as const;

  return (
    <SiteShell>
      <section className="bg-iron-900 py-20 text-white">
        <div className="container-wide">
          <p className="chip-brand">Classes</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold uppercase leading-tight sm:text-6xl">
            Show up. We&apos;ll do the programming.
          </h1>
          <p className="mt-5 max-w-2xl text-iron-300">
            More than 80 coached classes every week. Every one of them is
            progressive — step into any level, any week, and the coach meets you
            where you are.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {intensities.map((i) => {
              const count = classes.filter((c) => c.intensity === i).length;
              return (
                <span
                  key={i}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-iron-200"
                >
                  {intensityLabel[i]}
                  <span className="text-brand-300">{count}</span>
                </span>
              );
            })}
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {classes.map((c) => (
            <article
              key={c.id}
              className="group overflow-hidden rounded-2xl border border-iron-100 bg-white transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative h-48 w-full bg-iron-100">
                {c.imageUrl && (
                  <Image
                    src={c.imageUrl}
                    alt={c.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-iron-900/60 to-transparent" />
                <div className="absolute left-4 top-4 flex gap-2">
                  <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-iron-800">
                    {intensityLabel[c.intensity] ?? c.intensity}
                  </span>
                  <span className="rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">
                    {c.durationMin} min
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h2 className="font-display text-xl uppercase tracking-wide text-iron-900">
                  {c.name}
                </h2>
                <p className="mt-1 text-sm text-iron-600">{c.summary}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-xs text-iron-500">
                    {c.trainer ? (
                      <>with <span className="font-semibold text-iron-700">{c.trainer.name}</span></>
                    ) : (
                      "Rotating coaches"
                    )}
                    <br />
                    {c.sessions.length} sessions / week · cap {c.capacity}
                  </div>
                  <Link
                    href={`/classes/${c.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
                  >
                    Details <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </SiteShell>
  );
}
