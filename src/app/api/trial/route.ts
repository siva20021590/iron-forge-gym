import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { trialSchema } from "@/lib/validators";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = trialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 },
    );
  }
  const { name, email, phone, goal, preferredDate, preferredTime, referral } =
    parsed.data;
  const preferred = new Date(preferredDate);
  if (Number.isNaN(preferred.getTime())) {
    return NextResponse.json({ error: "Invalid date" }, { status: 400 });
  }
  const trial = await prisma.trialRequest.create({
    data: {
      name,
      email: email.toLowerCase(),
      phone,
      goal,
      preferredDate: preferred,
      preferredTime,
      referral: referral || null,
    },
  });
  return NextResponse.json({ id: trial.id }, { status: 201 });
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const trials = await prisma.trialRequest.findMany({
    orderBy: { createdAt: "desc" },
    take: 500,
  });
  return NextResponse.json({ trials });
}
