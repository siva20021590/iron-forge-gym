// Static seed data for the Iron Forge Gym demo database.
// Prices in paise (₹1 = 100 paise) so integer math stays exact.

export interface PlanSeed {
  slug: string;
  name: string;
  tagline: string;
  monthlyPaise: number;
  quarterlyPaise: number;
  yearlyPaise: number;
  perks: string; // pipe-separated
  highlight: boolean;
  sortOrder: number;
}

export const planSeeds: PlanSeed[] = [
  {
    slug: "spark",
    name: "Spark",
    tagline: "Start moving. No commitments.",
    monthlyPaise: 2_49_900, // ₹2,499
    quarterlyPaise: 6_99_900, // ₹6,999
    yearlyPaise: 23_99_900, // ₹23,999
    perks: [
      "Full gym floor + cardio theatre",
      "Locker room access",
      "2 guest passes per quarter",
      "Free mobility class every Sunday",
    ].join("|"),
    highlight: false,
    sortOrder: 10,
  },
  {
    slug: "forge",
    name: "Forge",
    tagline: "Everything. Classes included.",
    monthlyPaise: 3_99_900,
    quarterlyPaise: 10_99_900,
    yearlyPaise: 38_99_900,
    perks: [
      "All Spark benefits",
      "Unlimited group classes (Ride · Fire · Flow)",
      "Swim lane access + aqua classes",
      "Recovery spa: sauna, steam, cold plunge",
      "Member app + training plans",
      "1 free sports-massage credit / quarter",
    ].join("|"),
    highlight: true,
    sortOrder: 20,
  },
  {
    slug: "elite",
    name: "Elite Coaching",
    tagline: "Personal coach. Real results.",
    monthlyPaise: 9_99_900,
    quarterlyPaise: 27_99_900,
    yearlyPaise: 99_99_900,
    perks: [
      "All Forge benefits",
      "2× 1:1 coaching sessions / week",
      "Custom strength + conditioning program",
      "InBody composition scan monthly",
      "Nutrition plan & check-ins",
      "Unlimited NormaTec recovery",
    ].join("|"),
    highlight: false,
    sortOrder: 30,
  },
  {
    slug: "youth",
    name: "Youth (11–17)",
    tagline: "Supervised training for young athletes.",
    monthlyPaise: 1_99_900,
    quarterlyPaise: 5_49_900,
    yearlyPaise: 18_99_900,
    perks: [
      "Supervised gym floor access",
      "Saturday youth S&C clinic",
      "Swim lane access",
      "Parent +1 visit per month",
    ].join("|"),
    highlight: false,
    sortOrder: 40,
  },
  {
    slug: "family",
    name: "Family of Four",
    tagline: "Two adults + two kids. Every day.",
    monthlyPaise: 8_99_900,
    quarterlyPaise: 24_99_900,
    yearlyPaise: 89_99_900,
    perks: [
      "Two Forge memberships",
      "Two Youth memberships",
      "Family swim hours + kids club",
      "Shared 4 guest passes / month",
    ].join("|"),
    highlight: false,
    sortOrder: 50,
  },
];

export interface TrainerSeed {
  slug: string;
  name: string;
  title: string;
  bio: string;
  specialties: string[];
  certs: string[];
  imageUrl: string;
  sortOrder: number;
}

export const trainerSeeds: TrainerSeed[] = [
  {
    slug: "arjun-mehra",
    name: "Arjun Mehra",
    title: "Head of Strength",
    bio: "Former national-level powerlifter. Coaches everything from your first squat to competition prep — and genuinely loves seeing beginners hit their first 100 kg deadlift.",
    specialties: ["Powerlifting", "Olympic lifting", "Strength programming"],
    certs: ["NSCA CSCS", "IPF Category-1 coach"],
    imageUrl:
      "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?auto=format&fit=crop&w=800&q=80",
    sortOrder: 10,
  },
  {
    slug: "neha-rao",
    name: "Neha Rao",
    title: "Head of Conditioning",
    bio: "Ex-triathlete turned hybrid athlete coach. If you want to run a half-marathon without losing your squat, Neha is your person.",
    specialties: ["Hybrid athlete", "Running", "Metcon"],
    certs: ["NASM CPT", "RunAcademy L2"],
    imageUrl:
      "https://images.unsplash.com/photo-1517022812141-23620dba5c23?auto=format&fit=crop&w=800&q=80",
    sortOrder: 20,
  },
  {
    slug: "dev-patel",
    name: "Dev Patel",
    title: "Boxing & MMA Coach",
    bio: "Four-time state boxing champion. Teaches beginners the real fundamentals — footwork, breathing, and controlled aggression — without knocking anyone out in week one.",
    specialties: ["Boxing", "Muay Thai", "Fight camp"],
    certs: ["IBA Level-2", "Muay Thai Kru"],
    imageUrl:
      "https://images.unsplash.com/photo-1517438322307-e67111335449?auto=format&fit=crop&w=800&q=80",
    sortOrder: 30,
  },
  {
    slug: "priya-nair",
    name: "Priya Nair",
    title: "Yoga & Mobility Lead",
    bio: "300-hour Yoga Alliance certified. Her Forge Flow class is the reason you can still touch your toes after a heavy leg day.",
    specialties: ["Vinyasa", "Mobility", "Pre-natal"],
    certs: ["RYT 300", "FRC Mobility Specialist"],
    imageUrl:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
    sortOrder: 40,
  },
  {
    slug: "kabir-singh",
    name: "Kabir Singh",
    title: "Cycling & HIIT",
    bio: "The guy in the orange headband with the neon scoreboard. Runs the cycling studio like a rave and delivers 600 kcal in 45 minutes.",
    specialties: ["Indoor cycling", "HIIT", "Metcon"],
    certs: ["Schwinn Cycling", "NASM CPT"],
    imageUrl:
      "https://images.unsplash.com/photo-1532635241-17e820acc59f?auto=format&fit=crop&w=800&q=80",
    sortOrder: 50,
  },
  {
    slug: "sara-dcosta",
    name: "Sara D'Costa",
    title: "Swim Head Coach",
    bio: "Former state-level swimmer. Runs adult learn-to-swim, lap improvement and the aqua-fitness program for our pre-natal members.",
    specialties: ["Freestyle", "Stroke correction", "Pre-natal aqua"],
    certs: ["ASCA Level-2", "Red Cross Lifeguard"],
    imageUrl:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=800&q=80",
    sortOrder: 60,
  },
];

export interface ClassSeed {
  slug: string;
  name: string;
  summary: string;
  description: string;
  intensity: "low" | "medium" | "high" | "elite";
  durationMin: number;
  capacity: number;
  imageUrl: string;
  trainerSlug: string;
  schedule: Array<{
    weekday: number; // 1..7
    startTime: string;
    endTime: string;
    studio: string;
  }>;
}

export const classSeeds: ClassSeed[] = [
  {
    slug: "forge-strong",
    name: "Forge Strong",
    summary: "Barbell-based strength class — squat, bench, deadlift, press.",
    description:
      "A 60-minute coached barbell class. Every session has a main lift, a technique drill, and accessory work. Beginners and experienced lifters train side by side with load scaled to you.",
    intensity: "high",
    durationMin: 60,
    capacity: 12,
    imageUrl:
      "https://images.unsplash.com/photo-1534368420009-621bfab424a8?auto=format&fit=crop&w=1200&q=80",
    trainerSlug: "arjun-mehra",
    schedule: [
      { weekday: 1, startTime: "06:30", endTime: "07:30", studio: "Strength Floor" },
      { weekday: 3, startTime: "06:30", endTime: "07:30", studio: "Strength Floor" },
      { weekday: 5, startTime: "18:30", endTime: "19:30", studio: "Strength Floor" },
    ],
  },
  {
    slug: "forge-ride",
    name: "Forge Ride",
    summary: "45 min cycling ride with neon lights and a live scoreboard.",
    description:
      "Rhythm-based indoor cycling powered by a live leaderboard. Expect climbs, sprints and the full 600+ kcal burn — with one hell of a playlist.",
    intensity: "high",
    durationMin: 45,
    capacity: 30,
    imageUrl:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
    trainerSlug: "kabir-singh",
    schedule: [
      { weekday: 1, startTime: "07:30", endTime: "08:15", studio: "Ride Studio" },
      { weekday: 2, startTime: "19:00", endTime: "19:45", studio: "Ride Studio" },
      { weekday: 4, startTime: "07:30", endTime: "08:15", studio: "Ride Studio" },
      { weekday: 6, startTime: "09:00", endTime: "09:45", studio: "Ride Studio" },
    ],
  },
  {
    slug: "forge-fire",
    name: "Forge Fire",
    summary: "HIIT + boxing circuits. Full-body, high output, no monotony.",
    description:
      "A 45-minute HIIT workout blending bag rounds, kettlebells, rowers and bodyweight circuits. Smart intervals, real coaching, and quantified output.",
    intensity: "high",
    durationMin: 45,
    capacity: 20,
    imageUrl:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
    trainerSlug: "neha-rao",
    schedule: [
      { weekday: 2, startTime: "06:30", endTime: "07:15", studio: "Fire Studio" },
      { weekday: 4, startTime: "18:00", endTime: "18:45", studio: "Fire Studio" },
      { weekday: 6, startTime: "08:00", endTime: "08:45", studio: "Fire Studio" },
    ],
  },
  {
    slug: "forge-flow",
    name: "Forge Flow",
    summary: "Yoga, breath and mobility. Recovery you'll actually feel.",
    description:
      "A heated vinyasa + mobility class that balances your heavy-lifting week. Expect long holds, deep breathing and real range-of-motion work.",
    intensity: "low",
    durationMin: 60,
    capacity: 25,
    imageUrl:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80",
    trainerSlug: "priya-nair",
    schedule: [
      { weekday: 1, startTime: "20:00", endTime: "21:00", studio: "Flow Studio" },
      { weekday: 3, startTime: "06:30", endTime: "07:30", studio: "Flow Studio" },
      { weekday: 5, startTime: "07:30", endTime: "08:30", studio: "Flow Studio" },
      { weekday: 7, startTime: "08:30", endTime: "09:30", studio: "Flow Studio" },
    ],
  },
  {
    slug: "combat-boxing",
    name: "Combat: Boxing",
    summary: "Technical boxing fundamentals and pad work.",
    description:
      "Start with footwork and stance, progress into the full arsenal of punches, and finish with coached pad rounds. Beginners welcome — gloves available at the desk.",
    intensity: "medium",
    durationMin: 60,
    capacity: 14,
    imageUrl:
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=80",
    trainerSlug: "dev-patel",
    schedule: [
      { weekday: 2, startTime: "07:30", endTime: "08:30", studio: "Combat Room" },
      { weekday: 4, startTime: "19:30", endTime: "20:30", studio: "Combat Room" },
      { weekday: 6, startTime: "10:00", endTime: "11:00", studio: "Combat Room" },
    ],
  },
  {
    slug: "forge-swim",
    name: "Forge Swim",
    summary: "Adult stroke-correction & interval swim coaching.",
    description:
      "Small-group coaching capped at 6 per lane. Stroke analysis, pace work and interval sets tailored to distance swimmers and triathletes.",
    intensity: "medium",
    durationMin: 45,
    capacity: 12,
    imageUrl:
      "https://images.unsplash.com/photo-1560089000-7433a4ebbd64?auto=format&fit=crop&w=1200&q=80",
    trainerSlug: "sara-dcosta",
    schedule: [
      { weekday: 1, startTime: "19:00", endTime: "19:45", studio: "Swim Lanes" },
      { weekday: 3, startTime: "07:00", endTime: "07:45", studio: "Swim Lanes" },
      { weekday: 6, startTime: "07:30", endTime: "08:15", studio: "Swim Lanes" },
    ],
  },
  {
    slug: "senior-strength",
    name: "Senior Strength",
    summary: "Strength & balance for members 55+.",
    description:
      "A low-impact strength class focused on building bone density, balance, and joint control — taught slow, with real coaching.",
    intensity: "low",
    durationMin: 45,
    capacity: 12,
    imageUrl:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80",
    trainerSlug: "arjun-mehra",
    schedule: [
      { weekday: 2, startTime: "10:00", endTime: "10:45", studio: "Strength Floor" },
      { weekday: 4, startTime: "10:00", endTime: "10:45", studio: "Strength Floor" },
    ],
  },
  {
    slug: "mobility-lab",
    name: "Mobility Lab",
    summary: "30 min of joint-by-joint mobility. Great as a warm-up.",
    description:
      "A focused 30-minute mobility class working through ankles, hips, thoracic spine and shoulders. Perfect the day before heavy squats or deadlifts.",
    intensity: "low",
    durationMin: 30,
    capacity: 18,
    imageUrl:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
    trainerSlug: "priya-nair",
    schedule: [
      { weekday: 1, startTime: "12:15", endTime: "12:45", studio: "Flow Studio" },
      { weekday: 3, startTime: "12:15", endTime: "12:45", studio: "Flow Studio" },
      { weekday: 5, startTime: "12:15", endTime: "12:45", studio: "Flow Studio" },
    ],
  },
];

// Small human-readable helpers shared between UI and seed.
export const intensityLabel: Record<string, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  elite: "Elite",
};
