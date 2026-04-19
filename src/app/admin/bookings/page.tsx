import { prisma } from "@/lib/prisma";
import { StatusUpdater } from "@/components/StatusUpdater";
import { WEEKDAYS } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  const bookings = await prisma.classBooking.findMany({
    orderBy: { date: "desc" },
    include: {
      session: { include: { class: true } },
    },
    take: 500,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl uppercase tracking-wide text-iron-900">
          Class bookings
        </h1>
        <p className="text-sm text-iron-500">
          {bookings.length} bookings — filter by status in the dropdown.
        </p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-iron-100 bg-white">
        <table className="min-w-full divide-y divide-iron-100 text-sm">
          <thead className="bg-iron-50 text-left text-xs uppercase tracking-widest text-iron-500">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Class</th>
              <th className="px-4 py-3">Member</th>
              <th className="px-4 py-3">Notes</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-iron-100">
            {bookings.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-iron-500">
                  No bookings yet.
                </td>
              </tr>
            )}
            {bookings.map((b) => (
              <tr key={b.id}>
                <td className="px-4 py-3 text-xs text-iron-700">
                  {b.date.toDateString()}
                  <br />
                  <span className="text-iron-400">
                    {WEEKDAYS[b.session.weekday - 1]} · {b.session.startTime}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium text-iron-800">
                    {b.session.class.name}
                  </p>
                  <p className="text-xs text-iron-500">{b.session.studio}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium text-iron-800">{b.name}</p>
                  <p className="text-xs text-iron-500">{b.email}</p>
                  <p className="text-xs text-iron-500">{b.phone}</p>
                </td>
                <td className="px-4 py-3 text-xs text-iron-700">
                  {b.notes || "—"}
                </td>
                <td className="px-4 py-3">
                  <StatusUpdater
                    endpoint={`/api/admin/bookings/${b.id}`}
                    current={b.status}
                    options={["pending", "confirmed", "attended", "cancelled"]}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
