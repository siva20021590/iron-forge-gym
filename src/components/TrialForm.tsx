"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { trialSchema, type TrialInput } from "@/lib/validators";

export function TrialForm() {
  const [success, setSuccess] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TrialInput>({
    resolver: zodResolver(trialSchema),
    defaultValues: { preferredTime: "18:00" },
  });

  async function onSubmit(data: TrialInput) {
    setSuccess(null);
    setServerError(null);
    const res = await fetch("/api/trial", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setServerError(body.error ?? "Something went wrong. Please try again.");
      return;
    }
    setSuccess(
      `Thanks ${data.name} — we'll WhatsApp you to confirm your free trial on ${new Date(
        data.preferredDate,
      ).toDateString()} at ${data.preferredTime}.`,
    );
    reset();
  }

  const minDate = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card space-y-4">
      <h2 className="font-display text-2xl uppercase tracking-wide text-iron-900">
        Book a free trial
      </h2>
      <p className="text-sm text-iron-600">
        One free day on the floor + a 1:1 onboarding session with a coach.
      </p>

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

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="trial-name">
            Full name
          </label>
          <input
            id="trial-name"
            className="field-input"
            placeholder="Priya Sharma"
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label className="field-label" htmlFor="trial-email">
            Email
          </label>
          <input
            id="trial-email"
            type="email"
            className="field-input"
            placeholder="priya@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="field-label" htmlFor="trial-phone">
            Phone
          </label>
          <input
            id="trial-phone"
            className="field-input"
            placeholder="+91 98765 43210"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>
        <div>
          <label className="field-label" htmlFor="trial-goal">
            Primary goal
          </label>
          <select
            id="trial-goal"
            className="field-input"
            defaultValue=""
            {...register("goal")}
          >
            <option value="" disabled>
              Pick a goal
            </option>
            <option value="fat-loss">Fat loss</option>
            <option value="muscle">Build muscle</option>
            <option value="strength">Get stronger</option>
            <option value="endurance">Cardio / endurance</option>
            <option value="flexibility">Mobility & flexibility</option>
            <option value="general">General fitness</option>
            <option value="sport-specific">Sport-specific</option>
          </select>
          {errors.goal && (
            <p className="mt-1 text-xs text-red-600">{errors.goal.message}</p>
          )}
        </div>
        <div>
          <label className="field-label" htmlFor="trial-date">
            Preferred date
          </label>
          <input
            id="trial-date"
            type="date"
            min={minDate}
            className="field-input"
            {...register("preferredDate")}
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs text-red-600">
              {errors.preferredDate.message}
            </p>
          )}
        </div>
        <div>
          <label className="field-label" htmlFor="trial-time">
            Preferred time
          </label>
          <input
            id="trial-time"
            type="time"
            className="field-input"
            {...register("preferredTime")}
          />
          {errors.preferredTime && (
            <p className="mt-1 text-xs text-red-600">
              {errors.preferredTime.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor="trial-referral">
          How did you hear about us? <span className="text-iron-400">(optional)</span>
        </label>
        <input
          id="trial-referral"
          className="field-input"
          placeholder="Instagram / a friend / walked past"
          {...register("referral")}
        />
      </div>

      <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Claim my free trial"}
      </button>
    </form>
  );
}
