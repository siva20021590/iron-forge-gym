"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { membershipSchema, type MembershipInput } from "@/lib/validators";
import { formatInr } from "@/lib/utils";

export interface PlanSummary {
  slug: string;
  name: string;
  tagline: string;
  monthlyPaise: number;
  quarterlyPaise: number;
  yearlyPaise: number;
}

interface MembershipFormProps {
  plans: PlanSummary[];
  defaultPlanSlug?: string;
}

const ADDONS: Array<{ id: string; label: string; pricePaise: number; note?: string }> = [
  { id: "locker", label: "Personal locker", pricePaise: 49900, note: "₹499 / month" },
  { id: "towel", label: "Towel service", pricePaise: 29900, note: "₹299 / month" },
  { id: "pt-pack", label: "5× 1:1 PT pack", pricePaise: 999900, note: "₹9,999 one-time" },
  { id: "nutrition", label: "Nutrition plan", pricePaise: 199900, note: "₹1,999 one-time" },
];

export function MembershipForm({ plans, defaultPlanSlug }: MembershipFormProps) {
  const [success, setSuccess] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MembershipInput>({
    resolver: zodResolver(membershipSchema),
    defaultValues: {
      planSlug: defaultPlanSlug ?? plans[0]?.slug ?? "",
      billingCycle: "monthly",
      addons: [],
    },
  });

  const selectedPlanSlug = watch("planSlug");
  const billingCycle = watch("billingCycle");
  const watchedAddons = watch("addons");
  const addons = useMemo(() => watchedAddons ?? [], [watchedAddons]);

  const selectedPlan = useMemo(
    () => plans.find((p) => p.slug === selectedPlanSlug) ?? plans[0],
    [plans, selectedPlanSlug],
  );

  const planPricePaise = useMemo(() => {
    if (!selectedPlan) return 0;
    if (billingCycle === "yearly") return selectedPlan.yearlyPaise;
    if (billingCycle === "quarterly") return selectedPlan.quarterlyPaise;
    return selectedPlan.monthlyPaise;
  }, [selectedPlan, billingCycle]);

  const addonTotalPaise = useMemo(() => {
    return ADDONS.filter((a) => addons?.includes(a.id)).reduce(
      (s, a) => s + a.pricePaise,
      0,
    );
  }, [addons]);

  const totalPaise = planPricePaise + addonTotalPaise;

  async function onSubmit(data: MembershipInput) {
    setSuccess(null);
    setServerError(null);
    const res = await fetch("/api/membership", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setServerError(body.error ?? "Something went wrong. Please try again.");
      return;
    }
    const body = await res.json();
    setSuccess(
      `Welcome to the Forge, ${data.name}! Your ${selectedPlan?.name} membership (${data.billingCycle}) is reserved. Reference: ${body.id}. We'll call you within 2 hours to finalise payment and issue your access card.`,
    );
    reset({
      planSlug: selectedPlan?.slug ?? "",
      billingCycle: "monthly",
      addons: [],
      name: "",
      email: "",
      phone: "",
      startDate: "",
      goals: "",
    });
  }

  const minDate = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card space-y-6">
      <h2 className="font-display text-2xl uppercase tracking-wide text-iron-900">
        Start your membership
      </h2>

      {success && (
        <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
          <p>{success}</p>
        </div>
      )}
      {serverError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {serverError}
        </div>
      )}

      <div>
        <p className="field-label">Plan</p>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((p) => (
            <label
              key={p.slug}
              className={`cursor-pointer rounded-xl border p-4 transition ${
                selectedPlanSlug === p.slug
                  ? "border-brand-500 bg-brand-50"
                  : "border-iron-200 bg-white hover:border-brand-300"
              }`}
            >
              <input
                type="radio"
                value={p.slug}
                className="sr-only"
                {...register("planSlug")}
              />
              <p className="font-display text-sm uppercase tracking-wide text-iron-800">
                {p.name}
              </p>
              <p className="mt-1 text-xs text-iron-500">{p.tagline}</p>
              <p className="mt-3 text-sm font-semibold text-iron-900">
                {formatInr(p.monthlyPaise)} / mo
              </p>
            </label>
          ))}
        </div>
        {errors.planSlug && (
          <p className="mt-1 text-xs text-red-600">{errors.planSlug.message}</p>
        )}
      </div>

      <div>
        <p className="field-label">Billing cycle</p>
        <div className="flex flex-wrap gap-2">
          {[
            { value: "monthly", label: "Monthly" },
            { value: "quarterly", label: "Quarterly (save ~10%)" },
            { value: "yearly", label: "Yearly (save ~20%)" },
          ].map((c) => (
            <label
              key={c.value}
              className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                billingCycle === c.value
                  ? "border-brand-500 bg-brand-500 text-white"
                  : "border-iron-200 bg-white text-iron-700 hover:border-brand-300"
              }`}
            >
              <input
                type="radio"
                value={c.value}
                className="sr-only"
                {...register("billingCycle")}
              />
              {c.label}
            </label>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="member-name">
            Full name
          </label>
          <input
            id="member-name"
            className="field-input"
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label className="field-label" htmlFor="member-email">
            Email
          </label>
          <input
            id="member-email"
            type="email"
            className="field-input"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="field-label" htmlFor="member-phone">
            Phone
          </label>
          <input
            id="member-phone"
            className="field-input"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>
        <div>
          <label className="field-label" htmlFor="member-start">
            Start date
          </label>
          <input
            id="member-start"
            type="date"
            min={minDate}
            className="field-input"
            {...register("startDate")}
          />
          {errors.startDate && (
            <p className="mt-1 text-xs text-red-600">{errors.startDate.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor="member-goals">
          Goals <span className="text-iron-400">(optional)</span>
        </label>
        <textarea
          id="member-goals"
          rows={3}
          className="field-input resize-none"
          placeholder="e.g. lose 5 kg, train for a 10k, build to a 100 kg deadlift"
          {...register("goals")}
        />
      </div>

      <div>
        <p className="field-label">Add-ons</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {ADDONS.map((a) => (
            <label
              key={a.id}
              className="flex cursor-pointer items-start gap-3 rounded-xl border border-iron-200 bg-white p-3 text-sm hover:border-brand-300"
            >
              <input
                type="checkbox"
                value={a.id}
                className="mt-1 h-4 w-4 accent-brand-500"
                {...register("addons")}
              />
              <span>
                <span className="block font-medium text-iron-800">{a.label}</span>
                <span className="text-xs text-iron-500">{a.note}</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-iron-50 p-4 text-sm text-iron-800">
        <div className="flex justify-between">
          <span>
            {selectedPlan?.name} · {billingCycle}
          </span>
          <span>{formatInr(planPricePaise)}</span>
        </div>
        {addonTotalPaise > 0 && (
          <div className="mt-1 flex justify-between text-iron-600">
            <span>Add-ons</span>
            <span>{formatInr(addonTotalPaise)}</span>
          </div>
        )}
        <div className="mt-2 flex justify-between border-t border-iron-200 pt-2 font-display text-base text-iron-900">
          <span>Total (incl. GST)</span>
          <span>{formatInr(totalPaise)}</span>
        </div>
      </div>

      <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Reserve my spot"}
      </button>
      <p className="text-xs text-iron-500">
        Payment is collected in person at the club. No card charged yet.
      </p>
    </form>
  );
}
