import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { classBookingSchema } from "@/lib/validators";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = classBookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 },
    );
  }
  const { sessionId, name, email, phone, date, notes } = parsed.data;
  const session = await prisma.classSession.findUnique({
    where: { id: sessionId },
    include: { class: true },
  });
  if (!session) {
    return NextResponse.json({ error: "Session not found" }, { status: 404 });
  }
  const bookingDate = new Date(date);
  if (Number.isNaN(bookingDate.getTime())) {
    return NextResponse.json({ error: "Invalid date" }, { status: 400 });
  }

  // Capacity check — count pending/confirmed bookings for that date.
  const existing = await prisma.classBooking.count({
    where: {
      sessionId,
      date: bookingDate,
      status: { in: ["pending", "confirmed"] },
    },
  });
  if (existing >= session.class.capacity) {
    return NextResponse.json(
      { error: "Session is fully booked — try a different date or session." },
      { status: 409 },
    );
  }

  const booking = await prisma.classBooking.create({
    data: {
      sessionId,
      name,
      email: email.toLowerCase(),
      phone,
      date: bookingDate,
      notes: notes || null,
    },
  });
  return NextResponse.json({ id: booking.id }, { status: 201 });
}
