import Link from "next/link";
import { CalendarCheck, Dumbbell, Mail, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatInr } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const [
    memberships,
    activeMemberships,
    bookings,
    pendingBookings,
    trials,
    newTrials,
    messages,
    newMessages,
    recentMemberships,
    recentTrials,
    revenueAgg,
  ] = await Promise.all([
    prisma.membership.count(),
    prisma.membership.count({ where: { status: "active" } }),
    prisma.classBooking.count(),
    prisma.classBooking.count({ where: { status: "pending" } }),
    prisma.trialRequest.count(),
    prisma.trialRequest.count({ where: { status: "new" } }),
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { status: "new" } }),
    prisma.membership.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { plan: true },
    }),
    prisma.trialRequest.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.membership.aggregate({
      _sum: { totalPaise: true },
      where: { status: { in: ["active", "pending"] } },
    }),
  ]);

  const stats = [
    {
      href: "/admin/memberships",
      label: "Memberships",
      main: memberships,
      sub: `${activeMemberships} active`,
      icon: Users,
    },
    {
      href: "/admin/bookings",
      label: "Class bookings",
      main: bookings,
      sub: `${pendingBookings} pending`,
      icon: CalendarCheck,
    },
    {
      href: "/admin/trials",
      label: "Trial requests",
      main: trials,
      sub: `${newTrials} new`,
      icon: Dumbbell,
    },
    {
      href: "/admin/messages",
      label: "Messages",
      main: messages,
      sub: `${newMessages} new`,
      icon: Mail,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl uppercase tracking-wide text-iron-900">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-iron-500">
          Snapshot of the club — all data refreshes in real time.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="group rounded-2xl border border-iron-100 bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <s.icon className="h-5 w-5 text-brand-500" />
              <span className="text-[10px] uppercase tracking-widest text-iron-400 group-hover:text-brand-500">
                Open →
              </span>
            </div>
            <p className="mt-4 font-display text-3xl text-iron-900">{s.main}</p>
            <p className="text-xs uppercase tracking-widest text-iron-500">
              {s.label}
            </p>
            <p className="mt-1 text-xs text-iron-600">{s.sub}</p>
          </Link>
        ))}
      </div>

      <div className="rounded-2xl border border-iron-100 bg-white p-5">
        <p className="text-xs uppercase tracking-widest text-iron-500">
          Booked revenue (active + pending)
        </p>
        <p className="mt-2 font-display text-4xl text-iron-900">
          {formatInr(revenueAgg._sum.totalPaise ?? 0)}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-iron-100 bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg uppercase tracking-wide text-iron-900">
              Recent memberships
            </h2>
            <Link
              href="/admin/memberships"
              className="text-xs font-semibold text-brand-600 hover:text-brand-700"
            >
              View all
            </Link>
          </div>
          <ul className="divide-y divide-iron-100 text-sm">
            {recentMemberships.length === 0 && (
              <li className="py-3 text-iron-500">No memberships yet.</li>
            )}
            {recentMemberships.map((m) => (
              <li key={m.id} className="flex justify-between gap-3 py-3">
                <div>
                  <p className="font-medium text-iron-800">{m.name}</p>
                  <p className="text-xs text-iron-500">
                    {m.plan.name} · {m.billingCycle}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-iron-800">{formatInr(m.totalPaise)}</p>
                  <p className="text-xs capitalize text-iron-500">{m.status}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-iron-100 bg-white p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg uppercase tracking-wide text-iron-900">
              Recent trial requests
            </h2>
            <Link
              href="/admin/trials"
              className="text-xs font-semibold text-brand-600 hover:text-brand-700"
            >
              View all
            </Link>
          </div>
          <ul className="divide-y divide-iron-100 text-sm">
            {recentTrials.length === 0 && (
              <li className="py-3 text-iron-500">No trial requests yet.</li>
            )}
            {recentTrials.map((t) => (
              <li key={t.id} className="flex justify-between gap-3 py-3">
                <div>
                  <p className="font-medium text-iron-800">{t.name}</p>
                  <p className="text-xs text-iron-500">
                    {t.preferredDate.toDateString()} · {t.preferredTime}
                  </p>
                </div>
                <p className="text-xs capitalize text-iron-500">{t.status}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
