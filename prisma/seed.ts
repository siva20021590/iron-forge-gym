import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { classSeeds, planSeeds, trainerSeeds } from "../src/lib/seed-data";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = (
    process.env.ADMIN_EMAIL ?? "admin@ironforge.test"
  ).toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD ?? "admin1234";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash, role: "admin", name: "Admin" },
    create: {
      email: adminEmail,
      name: "Admin",
      passwordHash,
      role: "admin",
    },
  });
  console.log(`Seeded admin: ${adminEmail}`);

  for (const plan of planSeeds) {
    await prisma.membershipPlan.upsert({
      where: { slug: plan.slug },
      update: plan,
      create: plan,
    });
  }
  console.log(`Seeded ${planSeeds.length} membership plans`);

  for (const t of trainerSeeds) {
    await prisma.trainer.upsert({
      where: { slug: t.slug },
      update: {
        name: t.name,
        title: t.title,
        bio: t.bio,
        specialties: t.specialties.join("|"),
        certs: t.certs.join("|"),
        imageUrl: t.imageUrl,
        sortOrder: t.sortOrder,
      },
      create: {
        slug: t.slug,
        name: t.name,
        title: t.title,
        bio: t.bio,
        specialties: t.specialties.join("|"),
        certs: t.certs.join("|"),
        imageUrl: t.imageUrl,
        sortOrder: t.sortOrder,
      },
    });
  }
  console.log(`Seeded ${trainerSeeds.length} trainers`);

  for (const c of classSeeds) {
    const trainer = await prisma.trainer.findUnique({
      where: { slug: c.trainerSlug },
    });
    const gymClass = await prisma.gymClass.upsert({
      where: { slug: c.slug },
      update: {
        name: c.name,
        summary: c.summary,
        description: c.description,
        intensity: c.intensity,
        durationMin: c.durationMin,
        capacity: c.capacity,
        imageUrl: c.imageUrl,
        trainerId: trainer?.id ?? null,
      },
      create: {
        slug: c.slug,
        name: c.name,
        summary: c.summary,
        description: c.description,
        intensity: c.intensity,
        durationMin: c.durationMin,
        capacity: c.capacity,
        imageUrl: c.imageUrl,
        trainerId: trainer?.id ?? null,
      },
    });

    // Rebuild sessions for idempotent seed.
    await prisma.classSession.deleteMany({ where: { classId: gymClass.id } });
    for (const s of c.schedule) {
      await prisma.classSession.create({
        data: {
          classId: gymClass.id,
          weekday: s.weekday,
          startTime: s.startTime,
          endTime: s.endTime,
          studio: s.studio,
        },
      });
    }
  }
  console.log(`Seeded ${classSeeds.length} classes with sessions`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
