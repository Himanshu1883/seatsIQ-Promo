"use client";

import { CheckCircle2, Mail } from "lucide-react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { access, links } from "@/content/landing";
import { LEAD_INTEREST_EVENT } from "@/content/events";
import { leadSchema } from "@/content/lead";
import { Container, Eyebrow, TwoToneHeading, cn } from "@/components/ui/primitives";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<string, string>>;

const inputClass =
  "h-12 w-full rounded-2xl border border-line bg-white px-4 text-[15px] text-ink placeholder:text-muted/70 focus:border-iq focus:outline-none focus:ring-2 focus:ring-iq/30";

function Field({ label, name, error, children }: { label: string; name: string; error?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-[13px] font-bold text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} className="text-[12.5px] font-semibold text-up">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Access() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [interest, setInterest] = useState(access.interests[0]);

  useEffect(() => {
    const onInterest = (e: Event) => {
      const value = (e as CustomEvent<string>).detail;
      if (access.interests.includes(value)) setInterest(value);
    };
    window.addEventListener(LEAD_INTEREST_EVENT, onInterest);
    return () => window.removeEventListener(LEAD_INTEREST_EVENT, onInterest);
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = leadSchema.safeParse(data);
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrors(json.fieldErrors ?? {});
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const aria = (name: string) =>
    errors[name] ? { "aria-invalid": true as const, "aria-describedby": `${name}-error` } : {};

  return (
    <section id="access" aria-label="Request access" className="bg-ink py-24 text-white lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Eyebrow tone="dark">{access.eyebrow}</Eyebrow>
          <TwoToneHeading lead={access.lead} accent={access.accent} tone="dark" className="mt-4" />
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-fog/85">{access.body}</p>
          <div className="mt-10 flex flex-col gap-3">
            {[links.salesEmail, links.partnersEmail].map((email) => (
              <a key={email} href={`mailto:${email}`} className="inline-flex items-center gap-3 text-[16px] font-semibold hover:text-iq">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-white/10">
                  <Mail className="size-4" aria-hidden />
                </span>
                {email}
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-[var(--radius-card)] bg-cream p-7 text-ink shadow-[var(--shadow-float)] sm:p-10">
          {status === "sent" ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
              <CheckCircle2 className="size-12 text-down" aria-hidden />
              <p className="h-card mt-5">Thanks — we’ll reply by email.</p>
              <p className="mt-2 max-w-sm text-[15px] text-muted">A member of the SeatsIQ team will be in touch shortly.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" name="name" error={errors.name}>
                <input id="name" name="name" autoComplete="name" className={inputClass} {...aria("name")} />
              </Field>
              <Field label="Company" name="company" error={errors.company}>
                <input id="company" name="company" autoComplete="organization" className={inputClass} {...aria("company")} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Work email" name="email" error={errors.email}>
                  <input id="email" name="email" type="email" autoComplete="email" className={inputClass} {...aria("email")} />
                </Field>
              </div>
              <Field label="Role" name="role" error={errors.role}>
                <select id="role" name="role" defaultValue="" className={inputClass} {...aria("role")}>
                  <option value="" disabled>
                    Select your role
                  </option>
                  {access.roles.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </Field>
              <Field label="Interest" name="interest" error={errors.interest}>
                <select
                  id="interest"
                  name="interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className={inputClass}
                  {...aria("interest")}
                >
                  {access.interests.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Message (optional)" name="message" error={errors.message}>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="What do you trade, and which events matter most?"
                    className={cn(inputClass, "h-auto py-3")}
                  />
                </Field>
              </div>
              <div className="hidden" aria-hidden>
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[13px] text-muted">{access.note}</p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="h-[52px] rounded-full bg-iq px-8 text-[15px] font-bold text-ink transition-colors hover:bg-[#ffc81f] disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Request access"}
                </button>
              </div>
              {status === "error" ? (
                <p className="text-[13px] font-semibold text-up sm:col-span-2" role="alert">
                  Something went wrong. Please check the form or email {links.salesEmail}.
                </p>
              ) : null}
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
