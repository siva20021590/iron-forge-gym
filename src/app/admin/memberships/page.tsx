import { prisma } from "@/lib/prisma";
import { StatusUpdater } from "@/components/StatusUpdater";
import { formatInr, splitPipe } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminMembershipsPage() {
  const memberships = await prisma.membership.findMany({
    orderBy: { createdAt: "desc" },
    include: { plan: true },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="font-display text-2xl uppercase tracking-wide text-iron-900">
            Memberships
          </h1>
          <p className="text-sm text-iron-500">
            {memberships.length} total · update status to reflect onboarding.
          </p>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-iron-100 bg-white">
        <table className="min-w-full divide-y divide-iron-100 text-sm">
          <thead className="bg-iron-50 text-left text-xs uppercase tracking-widest text-iron-500">
            <tr>
              <th className="px-4 py-3">Member</th>
              <th className="px-4 py-3">Plan</th>
              <th className="px-4 py-3">Start</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-iron-100">
            {memberships.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-iron-500">
                  No memberships yet.
                </td>
              </tr>
            )}
            {memberships.map((m) => {
              const addons = splitPipe(m.addons);
              return (
                <tr key={m.id}>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-iron-800">{m.name}</p>
                    <p className="text-xs text-iron-500">{m.email}</p>
                    <p className="text-xs text-iron-500">{m.phone}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-iron-800">{m.plan.name}</p>
                    <p className="text-xs capitalize text-iron-500">
                      {m.billingCycle}
                    </p>
                    {addons.length > 0 && (
                      <p className="mt-1 text-[11px] text-iron-500">
                        + {addons.join(", ")}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-iron-700">
                    {m.startDate.toDateString()}
                    <br />
                    <span className="text-iron-400">
                      joined {m.createdAt.toLocaleDateString()}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold text-iron-900">
                    {formatInr(m.totalPaise)}
                  </td>
                  <td className="px-4 py-3">
                    <StatusUpdater
                      endpoint={`/api/admin/memberships/${m.id}`}
                      current={m.status}
                      options={["pending", "active", "paused", "cancelled"]}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
