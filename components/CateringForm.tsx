"use client";

import { FormEvent, useState } from "react";
import {
  getInitialCateringValues,
  hasCateringErrors,
  type CateringField,
  type CateringFormValues,
  type CateringValidationErrors,
  validateCateringValues,
} from "@/lib/catering";
import { SITE_CONFIG } from "@/lib/site-config";

type SubmitState =
  | { type: "idle"; message: "" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

const MIN_EVENT_DATE = new Date().toISOString().split("T")[0] ?? "";

export function CateringForm() {
  const [values, setValues] = useState<CateringFormValues>(
    getInitialCateringValues()
  );
  const [errors, setErrors] = useState<CateringValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>({
    type: "idle",
    message: "",
  });

  const updateField = (field: CateringField, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateCateringValues(values);
    if (hasCateringErrors(nextErrors)) {
      setErrors(nextErrors);
      setSubmitState({ type: "error", message: SITE_CONFIG.sections.catering.errorMessage });
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setSubmitState({ type: "idle", message: "" });

    try {
      const response = await fetch(SITE_CONFIG.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => ({}))) as {
        message?: string;
        errors?: CateringValidationErrors;
      };

      if (!response.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        throw new Error(data.message ?? SITE_CONFIG.sections.catering.errorMessage);
      }

      setSubmitState({
        type: "success",
        message: data.message ?? SITE_CONFIG.sections.catering.successMessage,
      });
      setValues(getInitialCateringValues());
    } catch (error) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : SITE_CONFIG.sections.catering.errorMessage;
      setSubmitState({ type: "error", message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldIds = {
    name: "catering-name",
    phone: "catering-phone",
    email: "catering-email",
    eventDate: "catering-event-date",
    eventSize: "catering-event-size",
    message: "catering-message",
  } as const;

  return (
    <form
      className="rounded-[28px] bg-white p-6 text-stone-900"
      onSubmit={onSubmit}
      noValidate
      aria-busy={isSubmitting}
    >
      <div className="text-lg font-black">{SITE_CONFIG.sections.catering.formTitle}</div>
      <div className="mt-4 grid gap-3">
        <label htmlFor={fieldIds.name} className="grid gap-1 text-sm font-medium">
          Name
          <input
            id={fieldIds.name}
            className="rounded-2xl border border-stone-300 px-4 py-3 outline-none ring-[var(--brand-primary)] focus:ring-2"
            placeholder="Full name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${fieldIds.name}-error` : undefined}
            required
          />
          {errors.name ? (
            <span id={`${fieldIds.name}-error`} className="text-xs text-red-700">
              {errors.name}
            </span>
          ) : null}
        </label>

        <label htmlFor={fieldIds.phone} className="grid gap-1 text-sm font-medium">
          Phone
          <input
            id={fieldIds.phone}
            className="rounded-2xl border border-stone-300 px-4 py-3 outline-none ring-[var(--brand-primary)] focus:ring-2"
            placeholder="(760) 555-1234"
            name="phone"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${fieldIds.phone}-error` : undefined}
            required
          />
          {errors.phone ? (
            <span id={`${fieldIds.phone}-error`} className="text-xs text-red-700">
              {errors.phone}
            </span>
          ) : null}
        </label>

        <label htmlFor={fieldIds.email} className="grid gap-1 text-sm font-medium">
          Email
          <input
            id={fieldIds.email}
            type="email"
            className="rounded-2xl border border-stone-300 px-4 py-3 outline-none ring-[var(--brand-primary)] focus:ring-2"
            placeholder="you@example.com"
            name="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${fieldIds.email}-error` : undefined}
            required
          />
          {errors.email ? (
            <span id={`${fieldIds.email}-error`} className="text-xs text-red-700">
              {errors.email}
            </span>
          ) : null}
        </label>

        <label htmlFor={fieldIds.eventDate} className="grid gap-1 text-sm font-medium">
          Event date
          <input
            id={fieldIds.eventDate}
            type="date"
            className="rounded-2xl border border-stone-300 px-4 py-3 outline-none ring-[var(--brand-primary)] focus:ring-2"
            name="eventDate"
            value={values.eventDate}
            onChange={(event) => updateField("eventDate", event.target.value)}
            min={MIN_EVENT_DATE}
            aria-invalid={Boolean(errors.eventDate)}
            aria-describedby={errors.eventDate ? `${fieldIds.eventDate}-error` : undefined}
            required
          />
          {errors.eventDate ? (
            <span id={`${fieldIds.eventDate}-error`} className="text-xs text-red-700">
              {errors.eventDate}
            </span>
          ) : null}
        </label>

        <label htmlFor={fieldIds.eventSize} className="grid gap-1 text-sm font-medium">
          Event size
          <input
            id={fieldIds.eventSize}
            type="number"
            min={1}
            className="rounded-2xl border border-stone-300 px-4 py-3 outline-none ring-[var(--brand-primary)] focus:ring-2"
            placeholder="Number of guests"
            name="eventSize"
            value={values.eventSize}
            onChange={(event) => updateField("eventSize", event.target.value)}
            aria-invalid={Boolean(errors.eventSize)}
            aria-describedby={errors.eventSize ? `${fieldIds.eventSize}-error` : undefined}
            required
          />
          {errors.eventSize ? (
            <span id={`${fieldIds.eventSize}-error`} className="text-xs text-red-700">
              {errors.eventSize}
            </span>
          ) : null}
        </label>

        <label htmlFor={fieldIds.message} className="grid gap-1 text-sm font-medium">
          Message
          <textarea
            id={fieldIds.message}
            className="min-h-28 rounded-2xl border border-stone-300 px-4 py-3 outline-none ring-[var(--brand-primary)] focus:ring-2"
            placeholder="Tell us about your event, menu needs, and delivery or pickup preference."
            name="message"
            value={values.message}
            onChange={(event) => updateField("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${fieldIds.message}-error` : undefined}
            required
          />
          {errors.message ? (
            <span id={`${fieldIds.message}-error`} className="text-xs text-red-700">
              {errors.message}
            </span>
          ) : null}
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="rounded-2xl bg-[var(--brand-primary)] px-5 py-3 font-semibold text-[var(--brand-text-on)] hover:bg-[var(--brand-primary-dark)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting
            ? SITE_CONFIG.sections.catering.submitLoadingLabel
            : SITE_CONFIG.sections.catering.submitLabel}
        </button>

        {submitState.type === "success" ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
          >
            {submitState.message}
          </div>
        ) : null}

        {submitState.type === "error" ? (
          <div
            role="alert"
            aria-live="assertive"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {submitState.message}
          </div>
        ) : null}

        <div className="text-sm text-stone-500">
          {SITE_CONFIG.sections.catering.helperText}{" "}
          <a
            href={`mailto:${SITE_CONFIG.cateringEmail}`}
            aria-label={`Email catering team at ${SITE_CONFIG.cateringEmail}`}
            className="font-semibold text-[var(--brand-primary)]"
          >
            {SITE_CONFIG.cateringEmail}
          </a>
        </div>
      </div>
    </form>
  );
}
