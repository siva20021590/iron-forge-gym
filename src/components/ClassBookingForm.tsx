"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { classBookingSchema, type ClassBookingInput } from "@/lib/validators";

export interface SessionOption {
  id: string;
  label: string;
}

interface ClassBookingFormProps {
  sessions: SessionOption[];
  className: string;
}

export function ClassBookingForm({ sessions, className }: ClassBookingFormProps) {
  const [success, setSuccess] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ClassBookingInput>({
    resolver: zodResolver(classBookingSchema),
    defaultValues: { sessionId: sessions[0]?.id ?? "" },
  });

  async function onSubmit(data: ClassBookingInput) {
    setSuccess(null);
    setServerError(null);
    const res = await fetch("/api/classes/book", {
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
      `You're booked into ${className}. See you there! Confirmation: ${body.id}`,
    );
    reset({ sessionId: sessions[0]?.id ?? "" });
  }

  const minDate = new Date().toISOString().split("T")[0];

  if (sessions.length === 0) {
    return (
      <div className="card space-y-2">
        <h3 className="font-display text-lg uppercase tracking-wide text-iron-900">
          No sessions yet
        </h3>
        <p className="text-sm text-iron-600">
          This class doesn&apos;t have scheduled sessions. Check the{" "}
          <a href="/schedule" className="text-brand-600 underline">
            weekly schedule
          </a>{" "}
          for other options.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card space-y-4">
      <h3 className="font-display text-xl uppercase tracking-wide text-iron-900">
        Book a session
      </h3>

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
        <label className="field-label" htmlFor="cb-session">
          Session
        </label>
        <select id="cb-session" className="field-input" {...register("sessionId")}>
          {sessions.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="cb-date">
            Date
          </label>
          <input
            id="cb-date"
            type="date"
            min={minDate}
            className="field-input"
            {...register("date")}
          />
          {errors.date && (
            <p className="mt-1 text-xs text-red-600">{errors.date.message}</p>
          )}
        </div>
        <div>
          <label className="field-label" htmlFor="cb-name">
            Full name
          </label>
          <input id="cb-name" className="field-input" {...register("name")} />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label className="field-label" htmlFor="cb-email">
            Email
          </label>
          <input
            id="cb-email"
            type="email"
            className="field-input"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="field-label" htmlFor="cb-phone">
            Phone
          </label>
          <input id="cb-phone" className="field-input" {...register("phone")} />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="cb-notes">
          Notes <span className="text-iron-400">(optional)</span>
        </label>
        <textarea
          id="cb-notes"
          rows={2}
          className="field-input resize-none"
          placeholder="Injuries, first-timer, etc."
          {...register("notes")}
        />
      </div>
      <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Book session"}
      </button>
    </form>
  );
}
