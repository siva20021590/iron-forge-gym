import Link from "next/link";
import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { prisma } from "@/lib/prisma";
import { WEEKDAYS } from "@/lib/utils";
import { intensityLabel } from "@/lib/seed-data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Weekly schedule",
  description:
    "Every coached class at Iron Forge Gym for the week — strength, cycling, HIIT, yoga, swim, and combat.",
};

export default async function SchedulePage() {
  const sessions = await prisma.classSession.findMany({
    include: { class: { include: { trainer: true } } },
    orderBy: [{ weekday: "asc" }, { startTime: "asc" }],
  });

  const byDay = WEEKDAYS.map((day, i) => ({
    day,
    weekday: i + 1,
    sessions: sessions.filter((s) => s.weekday === i + 1),
  }));

  const intensityBadgeClass: Record<string, string> = {
    low: "bg-emerald-100 text-emerald-800",
    medium: "bg-amber-100 text-amber-800",
    high: "bg-brand-100 text-brand-700",
    elite: "bg-iron-900 text-white",
  };

  return (
    <SiteShell>
      <section className="bg-iron-900 py-16 text-white">
        <div className="container-wide">
          <p className="chip-brand">Weekly schedule</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold uppercase leading-tight sm:text-6xl">
            This week at the Forge.
          </h1>
          <p className="mt-4 max-w-2xl text-iron-300">
            {sessions.length} scheduled classes across strength, conditioning,
            cycling, yoga, combat and swim. Click a class to see full details and
            book a session.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-wide space-y-10">
          {byDay.map((d) => (
            <div key={d.day}>
              <div className="flex items-baseline justify-between border-b border-iron-100 pb-2">
                <h2 className="font-display text-2xl uppercase tracking-wide text-iron-900">
                  {d.day}
                </h2>
                <span className="text-xs uppercase tracking-widest text-iron-500">
                  {d.sessions.length} classes
                </span>
              </div>
              {d.sessions.length === 0 ? (
                <p className="mt-4 text-sm text-iron-500">
                  No classes scheduled — active recovery day.
                </p>
              ) : (
                <ul className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {d.sessions.map((s) => (
                    <li key={s.id}>
                      <Link
                        href={`/classes/${s.class.slug}`}
                        className="block rounded-2xl border border-iron-100 bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-display text-lg uppercase tracking-wide text-iron-900">
                              {s.class.name}
                            </p>
                            <p className="text-xs text-iron-500">
                              {s.startTime} – {s.endTime} · {s.studio}
                            </p>
                          </div>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                              intensityBadgeClass[s.class.intensity] ??
                              "bg-iron-100 text-iron-700"
                            }`}
                          >
                            {intensityLabel[s.class.intensity] ??
                              s.class.intensity}
                          </span>
                        </div>
                        {s.class.trainer && (
                          <p className="mt-2 text-xs text-iron-600">
                            with{" "}
                            <span className="font-semibold">
                              {s.class.trainer.name}
                            </span>
                          </p>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
