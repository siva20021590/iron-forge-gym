import { prisma } from "@/lib/prisma";
import { StatusUpdater } from "@/components/StatusUpdater";

export const dynamic = "force-dynamic";

export default async function AdminTrialsPage() {
  const trials = await prisma.trialRequest.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl uppercase tracking-wide text-iron-900">
          Trial requests
        </h1>
        <p className="text-sm text-iron-500">{trials.length} total.</p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-iron-100 bg-white">
        <table className="min-w-full divide-y divide-iron-100 text-sm">
          <thead className="bg-iron-50 text-left text-xs uppercase tracking-widest text-iron-500">
            <tr>
              <th className="px-4 py-3">Visitor</th>
              <th className="px-4 py-3">Preferred</th>
              <th className="px-4 py-3">Goal</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-iron-100">
            {trials.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-iron-500">
                  No trial requests yet.
                </td>
              </tr>
            )}
            {trials.map((t) => (
              <tr key={t.id}>
                <td className="px-4 py-3">
                  <p className="font-medium text-iron-800">{t.name}</p>
                  <p className="text-xs text-iron-500">{t.email}</p>
                  <p className="text-xs text-iron-500">{t.phone}</p>
                </td>
                <td className="px-4 py-3 text-xs text-iron-700">
                  {t.preferredDate.toDateString()}
                  <br />
                  <span className="text-iron-400">at {t.preferredTime}</span>
                </td>
                <td className="px-4 py-3 capitalize text-iron-700">{t.goal}</td>
                <td className="px-4 py-3 text-xs text-iron-700">
                  {t.referral || "—"}
                </td>
                <td className="px-4 py-3">
                  <StatusUpdater
                    endpoint={`/api/admin/trials/${t.id}`}
                    current={t.status}
                    options={[
                      "new",
                      "contacted",
                      "scheduled",
                      "completed",
                      "closed",
                    ]}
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
