import { prisma } from "@/lib/prisma";
import { StatusUpdater } from "@/components/StatusUpdater";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl uppercase tracking-wide text-iron-900">
          Contact messages
        </h1>
        <p className="text-sm text-iron-500">{messages.length} total.</p>
      </div>
      <ul className="space-y-3">
        {messages.length === 0 && (
          <li className="card text-sm text-iron-500">No messages yet.</li>
        )}
        {messages.map((m) => (
          <li key={m.id} className="card space-y-2">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-iron-900">{m.name}</p>
                <p className="text-xs text-iron-500">
                  {m.email}
                  {m.phone ? ` · ${m.phone}` : ""}
                </p>
                <p className="text-xs uppercase tracking-widest text-brand-600">
                  {m.topic}
                </p>
              </div>
              <StatusUpdater
                endpoint={`/api/admin/messages/${m.id}`}
                current={m.status}
                options={["new", "replied", "closed"]}
              />
            </div>
            <p className="whitespace-pre-line text-sm text-iron-700">
              {m.message}
            </p>
            <p className="text-xs text-iron-400">
              {m.createdAt.toLocaleString()}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
