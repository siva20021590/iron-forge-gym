import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { BadgeCheck } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { Section } from "@/components/Section";
import { prisma } from "@/lib/prisma";
import { splitPipe } from "@/lib/utils";

export const revalidate = 120;

export const metadata: Metadata = {
  title: "Trainers",
  description:
    "Meet the certified coaches at Iron Forge Gym — strength, conditioning, boxing, yoga and swim.",
};

export default async function TrainersPage() {
  const trainers = await prisma.trainer.findMany({
    orderBy: { sortOrder: "asc" },
    include: { classes: true },
  });

  return (
    <SiteShell>
      <section className="bg-iron-900 py-20 text-white">
        <div className="container-wide">
          <p className="chip-brand">Coaches</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold uppercase leading-tight sm:text-6xl">
            Meet the people who&apos;ll coach you.
          </h1>
          <p className="mt-5 max-w-2xl text-iron-300">
            Every coach at Iron Forge is certified, insured, and spends their
            hours on the floor — not behind a desk. Pick one to train 1:1, or
            catch them in their class.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {trainers.map((t) => {
            const specialties = splitPipe(t.specialties);
            const certs = splitPipe(t.certs);
            return (
              <article
                key={t.id}
                id={t.slug}
                className="overflow-hidden rounded-2xl border border-iron-100 bg-white"
              >
                {t.imageUrl && (
                  <div className="relative aspect-[4/3] w-full bg-iron-100">
                    <Image
                      src={t.imageUrl}
                      alt={t.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <p className="text-xs uppercase tracking-widest text-brand-600">
                    {t.title}
                  </p>
                  <h2 className="mt-1 font-display text-2xl uppercase tracking-wide text-iron-900">
                    {t.name}
                  </h2>
                  <p className="mt-3 text-sm text-iron-600">{t.bio}</p>

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-widest text-iron-500">
                      Specialties
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {specialties.map((s) => (
                        <span key={s} className="chip">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-widest text-iron-500">
                      Certifications
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-iron-700">
                      {certs.map((c) => (
                        <li key={c} className="flex items-start gap-2">
                          <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {t.classes.length > 0 && (
                    <div className="mt-5 border-t border-iron-100 pt-4">
                      <p className="text-xs font-semibold uppercase tracking-widest text-iron-500">
                        Classes they coach
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {t.classes.map((cls) => (
                          <Link
                            key={cls.id}
                            href={`/classes/${cls.slug}`}
                            className="chip hover:border-brand-300 hover:text-brand-700"
                          >
                            {cls.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </Section>
    </SiteShell>
  );
}
