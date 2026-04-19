import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { brand } from "./brand";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatInr(paise: number): string {
  const rupees = paise / 100;
  return `${brand.currencySymbol}${rupees.toLocaleString("en-IN", {
    minimumFractionDigits: rupees % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function paiseFromRupees(rupees: number): number {
  return Math.round(rupees * 100);
}

export function splitPipe(s: string | null | undefined): string[] {
  if (!s) return [];
  return s
    .split("|")
    .map((v) => v.trim())
    .filter(Boolean);
}

export const WEEKDAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export type Weekday = (typeof WEEKDAYS)[number];
