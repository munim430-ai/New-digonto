"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { DisplayHeading } from "@/components/site/display-heading";
import { PillButton } from "@/components/site/pill-button";

export type ContactTab = "request" | "callback" | "business";

type FieldValues = Record<string, string>;
type FieldErrors = Record<string, string>;

interface TabField {
  key: string;
  label: string;
  required?: boolean;
  type?: string;
  select?: boolean;
  options?: string[];
  autoComplete?: string;
}

const TABS: { key: ContactTab; label: string }[] = [
  { key: "request", label: "Request" },
  { key: "callback", label: "Callback" },
  { key: "business", label: "Business" },
];

const TAB_FIELDS: Record<ContactTab, TabField[]> = {
  request: [
    { key: "firstName", label: "First name", required: true, autoComplete: "given-name" },
    { key: "lastName", label: "Last name", required: true, autoComplete: "family-name" },
    { key: "email", label: "Email", required: true, type: "email", autoComplete: "email" },
    { key: "phone", label: "Phone", required: true, type: "tel", autoComplete: "tel" },
  ],
  callback: [
    { key: "firstName", label: "First name", required: true, autoComplete: "given-name" },
    { key: "lastName", label: "Last name", required: true, autoComplete: "family-name" },
    { key: "phone", label: "Phone", required: true, type: "tel", autoComplete: "tel" },
    {
      key: "callTime",
      label: "Call time",
      select: true,
      options: ["Morning (9–12)", "Afternoon (12–4)", "Evening (4–8)"],
    },
  ],
  business: [
    { key: "fullName", label: "Full name", required: true, autoComplete: "name" },
    { key: "companyName", label: "Company name", required: true, autoComplete: "organization" },
    { key: "email", label: "Email", required: true, type: "email", autoComplete: "email" },
    { key: "phone", label: "Phone", required: true, type: "tel", autoComplete: "tel" },
  ],
};

const EMAIL_RE = /^\S+@\S+\.\S+$/;

const INPUT_CLASSES =
  "w-full border-b border-forest-dark/30 bg-transparent py-3 text-forest-dark outline-none placeholder:text-forest-dark/40 focus:border-golden";

function Field({
  field,
  value,
  error,
  onChange,
}: {
  field: TabField;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label
        htmlFor={field.key}
        className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-forest-dark/60"
      >
        {field.label}
        {field.required && " *"}
      </label>
      {field.select ? (
        <select
          id={field.key}
          name={field.key}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={INPUT_CLASSES}
        >
          <option value="" disabled>
            Select a time
          </option>
          {(field.options ?? []).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={field.key}
          name={field.key}
          type={field.type ?? "text"}
          value={value}
          autoComplete={field.autoComplete}
          onChange={(event) => onChange(event.target.value)}
          className={INPUT_CLASSES}
        />
      )}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function validate(tab: ContactTab, values: FieldValues, consentPolicy: boolean): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of TAB_FIELDS[tab]) {
    const value = (values[field.key] ?? "").trim();
    if (field.required && value.length === 0) {
      errors[field.key] = "This field is required.";
    } else if (value.length > 0) {
      if (field.key === "email" && !EMAIL_RE.test(value)) {
        errors[field.key] = "Please enter a valid email address.";
      }
      if (field.key === "phone" && value.length < 6) {
        errors[field.key] = "Please enter a valid phone number.";
      }
    }
  }
  if (!consentPolicy) {
    errors.consentPolicy = "Please accept the privacy policy to continue.";
  }
  return errors;
}

export default function ContactForm({
  initialTab,
}: {
  initialTab: "request" | "callback" | "business";
}) {
  const [tab, setTab] = useState<ContactTab>(initialTab);
  const [submitted, setSubmitted] = useState(false);
  const [values, setValues] = useState<FieldValues>({});
  const [errors, setErrors] = useState<FieldErrors>({});

  const handleTabChange = (next: ContactTab) => {
    setTab(next);
    setValues({});
    setErrors({});
  };

  const handleChange = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(tab, values, values.consentPolicy === "true");
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setValues({});
    setErrors({});
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-forest-dark/10 bg-cream p-8 md:p-10">
        <CheckCircle2 size={48} className="text-forest" />
        <DisplayHeading as="p" className="mt-4 text-4xl text-forest-dark md:text-6xl">
          Request Received!
        </DisplayHeading>
        <p className="mt-2 text-forest-dark/80">
          Thank you — a senior New Diganto advisor will contact you shortly.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-8 text-xs uppercase tracking-[0.2em] text-golden underline-offset-4 hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3" role="tablist" aria-label="Contact form type">
        {TABS.map((item) => {
          const isActive = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(item.key)}
              className={
                isActive
                  ? "rounded-full border border-forest bg-forest px-6 py-2 text-xs uppercase tracking-widest text-sand transition-colors"
                  : "rounded-full border border-forest-dark/30 px-6 py-2 text-xs uppercase tracking-widest text-forest-dark transition-colors hover:bg-forest/10"
              }
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-10 space-y-8 rounded-2xl border border-forest-dark/10 bg-cream p-8 md:p-10"
      >
        {TAB_FIELDS[tab].map((field) => (
          <Field
            key={field.key}
            field={field}
            value={values[field.key] ?? ""}
            error={errors[field.key]}
            onChange={(value) => handleChange(field.key, value)}
          />
        ))}

        <div className="mt-10 space-y-3">
          <label className="flex cursor-pointer items-start gap-3 text-xs text-forest-dark/70">
            <input
              type="checkbox"
              className="mt-0.5 accent-golden"
              checked={values.consentPolicy === "true"}
              onChange={(event) => handleChange("consentPolicy", event.target.checked ? "true" : "")}
            />
            <span>
              I have read and understand the{" "}
              <Link href="/privacy-policy" className="underline hover:text-golden">
                privacy policy
              </Link>
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 text-xs text-forest-dark/70">
            <input
              type="checkbox"
              className="mt-0.5 accent-golden"
              checked={values.consentUpdates === "true"}
              onChange={(event) => handleChange("consentUpdates", event.target.checked ? "true" : "")}
            />
            <span>I want to be informed about other New Diganto projects</span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 text-xs text-forest-dark/70">
            <input
              type="checkbox"
              className="mt-0.5 accent-golden"
              checked={values.consentMessaging === "true"}
              onChange={(event) =>
                handleChange("consentMessaging", event.target.checked ? "true" : "")
              }
            />
            <span>I want to receive notifications via WhatsApp and Viber</span>
          </label>
          {errors.consentPolicy && <p className="text-xs text-red-600">{errors.consentPolicy}</p>}
        </div>

        <div className="pt-2">
          <PillButton
            label={tab === "callback" ? "Submit for a callback" : "Submit a request"}
            variant="solid"
            type="submit"
          />
        </div>
      </form>
    </div>
  );
}
