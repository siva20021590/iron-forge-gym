import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const allowed = new Set([
  "new",
  "contacted",
  "scheduled",
  "completed",
  "closed",
]);

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } },
) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json().catch(() => ({}))) as { status?: string };
  if (!body.status || !allowed.has(body.status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }
  const updated = await prisma.trialRequest.update({
    where: { id: params.id },
    data: { status: body.status },
  });
  return NextResponse.json({ trial: updated });
}
