import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { membershipSchema } from "@/lib/validators";
import { authOptions } from "@/lib/auth";

const ADDON_PRICES_PAISE: Record<string, number> = {
  locker: 49900,
  towel: 29900,
  "pt-pack": 999900,
  nutrition: 199900,
};

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = membershipSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 },
    );
  }
  const { planSlug, billingCycle, name, email, phone, startDate, goals, addons } =
    parsed.data;

  const plan = await prisma.membershipPlan.findUnique({
    where: { slug: planSlug },
  });
  if (!plan) {
    return NextResponse.json({ error: "Plan not found" }, { status: 404 });
  }

  const planPricePaise =
    billingCycle === "yearly"
      ? plan.yearlyPaise
      : billingCycle === "quarterly"
        ? plan.quarterlyPaise
        : plan.monthlyPaise;

  const addonTotalPaise = (addons ?? []).reduce(
    (sum, id) => sum + (ADDON_PRICES_PAISE[id] ?? 0),
    0,
  );
  const totalPaise = planPricePaise + addonTotalPaise;

  const start = new Date(startDate);
  if (Number.isNaN(start.getTime())) {
    return NextResponse.json({ error: "Invalid start date" }, { status: 400 });
  }

  const membership = await prisma.membership.create({
    data: {
      planId: plan.id,
      name,
      email: email.toLowerCase(),
      phone,
      billingCycle,
      startDate: start,
      goals: goals || null,
      addons: addons?.length ? addons.join("|") : null,
      totalPaise,
    },
  });

  return NextResponse.json(
    { id: membership.id, totalPaise },
    { status: 201 },
  );
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const memberships = await prisma.membership.findMany({
    orderBy: { createdAt: "desc" },
    include: { plan: true },
    take: 500,
  });
  return NextResponse.json({ memberships });
}
