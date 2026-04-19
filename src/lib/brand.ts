// Centralized brand config — swap these values to rebrand the entire site.
export const brand = {
  name: "Iron Forge Gym",
  shortName: "Iron Forge",
  monogram: "IF",
  tagline: "Forge a stronger version of yourself.",
  description:
    "A 24,000 sq ft flagship gym in Bengaluru combining a powerlifting platform, cardio theatre, heated lap pool, group studios and a recovery spa — with coaches who coach, not just count reps.",
  positioning: "Strength • Conditioning • Recovery",
  city: "Bengaluru, India",
  address: "#14, Forge Street, Indiranagar, Bengaluru 560038",
  phone: "+91 80 4500 7788",
  whatsapp: "+91 98450 07788",
  email: "train@ironforge.test",
  hours: [
    { days: "Monday – Friday", time: "05:00 AM – 11:30 PM" },
    { days: "Saturday", time: "06:00 AM – 10:00 PM" },
    { days: "Sunday", time: "07:00 AM – 09:00 PM" },
  ],
  instagram: "https://instagram.com/ironforgegym",
  youtube: "https://youtube.com/@ironforgegym",
  stats: [
    { value: "24,000", label: "sq ft training floor" },
    { value: "80+", label: "weekly classes" },
    { value: "15", label: "certified coaches" },
    { value: "4.9★", label: "member rating" },
  ],
  currency: "INR",
  currencySymbol: "₹",
  taxRate: 0.18, // 18% GST applied to memberships
};

export type Brand = typeof brand;
