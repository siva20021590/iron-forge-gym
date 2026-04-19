import { z } from "zod";

export const membershipSchema = z.object({
  planSlug: z.string().min(1, "Choose a plan"),
  billingCycle: z.enum(["monthly", "quarterly", "yearly"]),
  name: z.string().min(2, "Full name is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  startDate: z.string().min(1, "Pick a start date"),
  goals: z.string().max(500).optional().or(z.literal("")),
  addons: z.array(z.string()).optional(),
});
export type MembershipInput = z.infer<typeof membershipSchema>;

export const classBookingSchema = z.object({
  sessionId: z.string().min(1),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  date: z.string().min(1),
  notes: z.string().max(500).optional().or(z.literal("")),
});
export type ClassBookingInput = z.infer<typeof classBookingSchema>;

export const trialSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  goal: z.string().min(2, "Tell us what you want to achieve"),
  preferredDate: z.string().min(1),
  preferredTime: z.string().min(1),
  referral: z.string().optional().or(z.literal("")),
});
export type TrialInput = z.infer<typeof trialSchema>;

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional().or(z.literal("")),
  topic: z.string().min(2),
  message: z.string().min(5, "Please include a few details").max(2000),
});
export type ContactInput = z.infer<typeof contactSchema>;
