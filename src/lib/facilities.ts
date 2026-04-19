import {
  Activity,
  Armchair,
  Baby,
  Car,
  Dumbbell,
  Flame,
  HeartPulse,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UsersRound,
  Waves,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Facility {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  bullets: string[];
  imageUrl: string;
}

// Curated list of facilities for the marketing site.
// Keep image URLs on Unsplash (configured in next.config.mjs).
export const facilities: Facility[] = [
  {
    slug: "strength-floor",
    name: "Strength Floor",
    tagline: "Platforms, racks & real iron.",
    description:
      "Six competition power racks, four deadlift platforms, calibrated plates up to 25 kg, and a dedicated strongman zone with yokes, sleds and farmer handles.",
    icon: Dumbbell,
    bullets: [
      "6 Rogue power racks with spotter arms",
      "4 Eleiko deadlift platforms",
      "Calibrated IPF plates · chalk allowed",
      "Strongman zone: yoke, log, sled, farmers",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "cardio-theatre",
    name: "Cardio Theatre",
    tagline: "Treadmills, bikes & rowers with a view.",
    description:
      "Forty machines facing a floor-to-ceiling window overlooking the park. Every bike & rower is ANT+/Bluetooth enabled, and treadmills have personal streaming screens.",
    icon: HeartPulse,
    bullets: [
      "20 treadmills · 10 bikes · 6 rowers · 4 stair climbers",
      "Personal HD streaming on every treadmill",
      "Concept 2 rowers & Assault bikes",
      "Heart-rate zone display on the big board",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "functional-turf",
    name: "Functional Turf",
    tagline: "Sleds, ropes & the battle zone.",
    description:
      "A 1,400 sq ft turf runway with sled tracks, battle ropes, plyometric boxes and open floor for Olympic lifting, athletic conditioning and kids' skills training.",
    icon: Activity,
    bullets: [
      "30 m sled track",
      "Olympic lifting platforms",
      "Battle ropes, medicine balls, slam walls",
      "Agility ladders & reaction timers",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "group-studios",
    name: "Group Studios",
    tagline: "Three themed studios. One heartbeat.",
    description:
      "Forge Ride (cycling), Forge Fire (HIIT & boxing) and Forge Flow (yoga, mobility, barre). Each studio has its own sound system, lighting rig and surface.",
    icon: UsersRound,
    bullets: [
      "30-bike cycling studio with neon scoreboard",
      "Heated yoga & mobility studio",
      "Boxing ring with 12 heavy bags",
      "Instructor-led & on-demand virtual classes",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "swim-lanes",
    name: "25 m Swim Lanes",
    tagline: "Heated indoor pool, year-round.",
    description:
      "A six-lane, 25 m heated pool with dedicated lap hours, adult swim coaching, and a separate splash area for members' children during family hours.",
    icon: Waves,
    bullets: [
      "Heated to 28 °C · UV sanitised",
      "Dedicated lap, coaching & family slots",
      "Aqua fitness & pre-natal classes",
      "Timing clock & underwater cameras",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1560089000-7433a4ebbd64?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "recovery-spa",
    name: "Recovery Spa",
    tagline: "Sauna, steam, ice — get it back.",
    description:
      "An 8-person infrared sauna, a tiled steam room, cold plunge at 10 °C, a compression-boot lounge and in-house sports massage by appointment.",
    icon: Sparkles,
    bullets: [
      "Infrared sauna (8 seats)",
      "Steam room & cold plunge",
      "NormaTec compression boots",
      "Sports massage (add-on)",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "combat-room",
    name: "Combat Room",
    tagline: "Boxing, BJJ & kickboxing.",
    description:
      "A full mat room with a regulation ring, wall-to-wall tatami, and coached programs in boxing, Muay Thai and Brazilian Jiu-Jitsu.",
    icon: Flame,
    bullets: [
      "24-ft boxing ring",
      "Tatami mats · BJJ & MMA",
      "Heavy bag & speed bag walls",
      "Fight camps & beginners' courses",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "member-lounge",
    name: "Member Lounge & Café",
    tagline: "Fuel, hang out, plan the next lift.",
    description:
      "A café serving protein smoothies, single-origin coffee and fresh meals, with fast Wi-Fi, co-work seating and lockable day-use cubbies.",
    icon: Armchair,
    bullets: [
      "Protein shakes, grain bowls, cold-pressed juice",
      "Fast Wi-Fi & co-work nook",
      "Lockable cubbies for day-use",
      "Merch & supplement store",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1515523110800-9415d13b84a8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "locker-rooms",
    name: "Locker Rooms",
    tagline: "Spa-grade showers. Every day.",
    description:
      "Heated floors, rain showers, towel service, hair-dryers and amenity stations — with separate family change rooms and accessibility stalls.",
    icon: ShieldCheck,
    bullets: [
      "Free daily towel service",
      "Rain showers · heated floors",
      "Family & accessible change rooms",
      "Biometric lockers",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "kids-club",
    name: "Forge Kids",
    tagline: "Train while they play.",
    description:
      "A supervised kids' club with activity zones for ages 3–12, plus youth strength & conditioning clinics on weekends.",
    icon: Baby,
    bullets: [
      "Supervised play for ages 3–12",
      "Saturday youth S&C clinics",
      "Swim & skate programs",
      "Family swim hours on weekends",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "parking",
    name: "Secure Parking",
    tagline: "Drive, park, train.",
    description:
      "Two basement levels with valet on weekends, EV charging for members and secure bicycle racks with tyre pumps at the entrance.",
    icon: Car,
    bullets: [
      "Two basement levels · 120 bays",
      "EV charging (Type 2, 22 kW)",
      "Secure bicycle racks & tyre station",
      "Valet service on weekends",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "members-app",
    name: "Member App",
    tagline: "Train smarter with real data.",
    description:
      "The Iron Forge app tracks every session, recommends workouts, books classes and connects to Apple Health and Google Fit.",
    icon: Smartphone,
    bullets: [
      "Workout logging & progression",
      "One-tap class booking",
      "Apple Health / Google Fit sync",
      "Coach-programmed plans",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1517438322307-e67111335449?auto=format&fit=crop&w=1200&q=80",
  },
];
