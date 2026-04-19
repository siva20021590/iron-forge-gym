import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Clock, Users } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { prisma } from "@/lib/prisma";
import { WEEKDAYS } from "@/lib/utils";
import { intensityLabel } from "@/lib/seed-data";
import { ClassBookingForm, type SessionOption } from "@/components/ClassBookingForm";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const c = await prisma.gymClass.findUnique({ where: { slug: params.slug } });
  if (!c) return { title: "Class not found" };
  return {
    title: c.name,
    description: c.summary,
  };
}

export default async function ClassDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const c = await prisma.gymClass.findUnique({
    where: { slug: params.slug },
    include: {
      trainer: true,
      sessions: { orderBy: [{ weekday: "asc" }, { startTime: "asc" }] },
    },
  });
  if (!c) notFound();

  const sessions: SessionOption[] = c.sessions.map((s) => ({
    id: s.id,
    label: `${WEEKDAYS[s.weekday - 1]} · ${s.startTime}–${s.endTime} · ${s.studio}`,
  }));

  return (
    <SiteShell>
      <section className="bg-iron-900 py-16 text-white">
        <div className="container-wide grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Link
              href="/classes"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-300 hover:text-white"
            >
              <ArrowLeft className="h-3 w-3" /> Back to classes
            </Link>
            <h1 className="mt-4 font-display text-4xl font-semibold uppercase leading-tight sm:text-5xl">
              {c.name}
            </h1>
            <p className="mt-3 max-w-xl text-iron-300">{c.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs uppercase tracking-widest">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-iron-200">
                <Clock className="h-3 w-3" /> {c.durationMin} min
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-iron-200">
                <Users className="h-3 w-3" /> cap {c.capacity}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-3 py-1 text-white">
                {intensityLabel[c.intensity] ?? c.intensity} intensity
              </span>
            </div>
            {c.trainer && (
              <div className="mt-8 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                {c.trainer.imageUrl && (
                  <div className="relative h-14 w-14 overflow-hidden rounded-full">
                    <Image
                      src={c.trainer.imageUrl}
                      alt={c.trainer.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="text-xs uppercase tracking-widest text-brand-300">
                    Head coach
                  </p>
                  <p className="font-display text-lg uppercase text-white">
                    {c.trainer.name}
                  </p>
                  <p className="text-xs text-iron-300">{c.trainer.title}</p>
                </div>
              </div>
            )}
          </div>
          {c.imageUrl && (
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <Image
                src={c.imageUrl}
                alt={c.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="container-wide grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-display text-2xl uppercase tracking-wide text-iron-900">
              What to expect
            </h2>
            <p className="mt-3 text-iron-600">{c.description}</p>

            <h2 className="mt-10 font-display text-2xl uppercase tracking-wide text-iron-900">
              Weekly schedule
            </h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-iron-100">
              <table className="min-w-full divide-y divide-iron-100 text-sm">
                <thead className="bg-iron-50 text-left text-xs uppercase tracking-widest text-iron-500">
                  <tr>
                    <th className="px-4 py-3">Day</th>
                    <th className="px-4 py-3">Time</th>
                    <th className="px-4 py-3">Studio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-iron-100">
                  {c.sessions.length === 0 && (
                    <tr>
                      <td colSpan={3} className="px-4 py-6 text-center text-iron-500">
                        Schedule coming soon.
                      </td>
                    </tr>
                  )}
                  {c.sessions.map((s) => (
                    <tr key={s.id}>
                      <td className="px-4 py-3 font-medium text-iron-800">
                        {WEEKDAYS[s.weekday - 1]}
                      </td>
                      <td className="px-4 py-3 text-iron-700">
                        {s.startTime} – {s.endTime}
                      </td>
                      <td className="px-4 py-3 text-iron-700">{s.studio}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <ClassBookingForm sessions={sessions} className={c.name} />
        </div>
      </section>
    </SiteShell>
  );
}
