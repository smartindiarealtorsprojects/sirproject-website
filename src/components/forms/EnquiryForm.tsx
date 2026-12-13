"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Building2, House, IndianRupee, Info, Loader2, Mail, PencilLine, Phone, User, type LucideIcon } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { categories, type PropertyType } from "@/data/categories";
import { budgetBands, getProject, projects } from "@/data/projects";
import { leadMode, submitLead, validateField, validateLead, type LeadErrors } from "@/lib/leads";
import { cn } from "@/lib/cn";

type Props = {
  projectSlug?: string | null;
  propertyType?: PropertyType | null;
  source: string;
  tone?: "light" | "paper";
  onDone?: () => void;
  compact?: boolean;
  /** Show a small icon inside each field (contact page style). */
  withIcons?: boolean;
};

type Values = {
  fullName: string;
  phone: string;
  email: string;
  projectSlug: string;
  propertyType: string;
  budgetRange: string;
  message: string;
};

export function EnquiryForm({ projectSlug, propertyType, source, onDone, compact, withIcons }: Props) {
  const ic = (i: LucideIcon) => (withIcons ? i : undefined);
  const uid = useId();
  const initialProject = projectSlug ? getProject(projectSlug) : undefined;
  const [values, setValues] = useState<Values>({
    fullName: "",
    phone: "",
    email: "",
    projectSlug: initialProject?.slug ?? "",
    propertyType: initialProject?.type ?? propertyType ?? "",
    budgetRange: "",
    message: "",
  });
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [result, setResult] = useState<{ reference: string; mode: "demo" | "supabase" } | null>(null);
  const [formError, setFormError] = useState("");
  const mode = leadMode();

  const selectedProject = useMemo(() => getProject(values.projectSlug), [values.projectSlug]);

  const set = (k: keyof Values, v: string) => {
    setValues((s) => {
      const next = { ...s, [k]: v };
      if (k === "projectSlug") {
        const p = getProject(v);
        if (p) next.propertyType = p.type;
      }
      return next;
    });
    if (k in errors) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const blur = (k: keyof LeadErrors) => {
    const msg = validateField(k, values[k]);
    setErrors((e) => ({ ...e, [k]: msg }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateLead({ fullName: values.fullName, phone: values.phone, email: values.email });
    setErrors(errs);
    const first = (Object.keys(errs) as (keyof LeadErrors)[]).find((k) => errs[k]);
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    setFormError("");
    const res = await submitLead(
      {
        ...values,
        projectSlug: values.projectSlug || null,
        projectName: selectedProject?.name ?? null,
        propertyType: (values.propertyType as PropertyType) || null,
        budgetRange: budgetBands.find((b) => b.value === values.budgetRange)?.label ?? null,
      },
      source
    );
    if (res.ok) {
      setResult({ reference: res.reference, mode: res.mode });
      setStatus("done");
    } else {
      setFormError(res.error);
      setStatus("error");
    }
  }

  const fid = (k: string) => `${uid}-${k}`;

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "done" && result ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="py-6 text-center"
          role="status"
        >
          <SuccessMark />
          <h3 className="mt-6 text-[2.6rem] leading-tight">Thank You!</h3>
          <p className="mx-auto mt-3 max-w-sm text-[15.5px] leading-relaxed text-muted">
            {result.mode === "demo" ? "Your enquiry has been recorded" : "Your enquiry has been received successfully"}
            {selectedProject && (
              <>
                {" "}for <span className="font-semibold text-walnut-deep">{selectedProject.name}</span>
              </>
            )}
            .{result.mode !== "demo" && " Our team will get in touch with you shortly."}
          </p>
          <p className="mt-2 text-[13px] text-muted">
            Reference <span className="font-semibold text-walnut-deep">{result.reference}</span>
          </p>
          {result.mode === "demo" && (
            <p className="mx-auto mt-5 flex max-w-sm items-start gap-2 rounded-xl border border-amber/40 bg-amber-soft/50 p-3.5 text-left text-[12.5px] leading-relaxed text-walnut-deep">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
              <span>
                <strong>Demo submission mode.</strong> No backend is connected yet, so this enquiry was saved in this browser only and has not
                been sent to Smart India Realtors.
              </span>
            </p>
          )}
          <div className="mx-auto mt-8 flex max-w-xs flex-col gap-3">
            <Link href="/properties" onClick={onDone} className="btn btn-amber w-full">
              Explore More Properties
            </Link>
            <Link href="/" onClick={onDone} className="btn btn-outline w-full">
              Back to Home
            </Link>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={onSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10, transition: { duration: 0.25 } }}
          className="grid gap-5"
          aria-describedby={mode === "demo" ? fid("demo") : undefined}
        >
          <div className={cn("grid gap-5", !compact && "sm:grid-cols-2")}>
            <Field id={fid("fullName")} label="Full name" required error={errors.fullName} icon={ic(User)}>
              <input
                id={fid("fullName")}
                className="field-input"
                autoComplete="name"
                value={values.fullName}
                onChange={(e) => set("fullName", e.target.value)}
                onBlur={() => blur("fullName")}
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? fid("fullName-err") : undefined}
                placeholder="Your name"
              />
            </Field>
            <Field id={fid("phone")} label="Phone number" required error={errors.phone} icon={ic(Phone)}>
              <input
                id={fid("phone")}
                className="field-input"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => set("phone", e.target.value)}
                onBlur={() => blur("phone")}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? fid("phone-err") : fid("phone-hint")}
                placeholder="10-digit mobile"
              />
              {!errors.phone && (
                <p id={fid("phone-hint")} className="mt-1.5 text-[12px] text-muted">
                  Indian mobile number. We call only about your enquiry.
                </p>
              )}
            </Field>
            <Field id={fid("email")} label="Email" optional error={errors.email} icon={ic(Mail)}>
              <input
                id={fid("email")}
                className="field-input"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => set("email", e.target.value)}
                onBlur={() => blur("email")}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? fid("email-err") : undefined}
                placeholder="you@example.com"
              />
            </Field>
            <Field id={fid("project")} label="Interested project" icon={ic(Building2)}>
              <select id={fid("project")} className="field-input" value={values.projectSlug} onChange={(e) => set("projectSlug", e.target.value)}>
                <option value="">Not sure yet — help me choose</option>
                {categories.map((c) => (
                  <optgroup key={c.type} label={c.title}>
                    {projects
                      .filter((p) => p.type === c.type)
                      .map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {p.name}
                          {p.isDemo ? " (demo)" : ""}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </Field>
            <Field id={fid("type")} label="Preferred property type" icon={ic(House)}>
              <select id={fid("type")} className="field-input" value={values.propertyType} onChange={(e) => set("propertyType", e.target.value)}>
                <option value="">Any type</option>
                {categories.map((c) => (
                  <option key={c.type} value={c.type}>
                    {c.title}
                  </option>
                ))}
              </select>
            </Field>
            <Field id={fid("budget")} label="Budget range" icon={ic(IndianRupee)}>
              <select id={fid("budget")} className="field-input" value={values.budgetRange} onChange={(e) => set("budgetRange", e.target.value)}>
                <option value="">Prefer not to say</option>
                {budgetBands.map((b) => (
                  <option key={b.value} value={b.value}>
                    {b.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Field id={fid("message")} label="Message" optional icon={ic(PencilLine)}>
            <textarea
              id={fid("message")}
              className="field-input min-h-28 resize-y"
              value={values.message}
              maxLength={2000}
              onChange={(e) => set("message", e.target.value)}
              placeholder="Preferred location, timeline, site-visit days…"
            />
          </Field>

          {formError && (
            <p role="alert" className="text-[14px] font-medium text-[#b5462a]">
              {formError}
            </p>
          )}

          <div className="flex flex-col gap-4">
            <p className="text-[12px] leading-relaxed text-muted">
              By submitting, you agree to be contacted about this enquiry by phone, SMS or WhatsApp.
            </p>
            <button type="submit" className="btn btn-amber w-full" disabled={status === "sending"} aria-busy={status === "sending"}>
              {status === "sending" ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden /> Sending
                </>
              ) : (
                <>
                  Submit Enquiry <ArrowRight className="size-4" aria-hidden />
                </>
              )}
            </button>
          </div>
          {mode === "demo" && (
            <p id={fid("demo")} className="flex items-center gap-2 text-[12px] text-muted">
              <span className="demo-tag">Demo</span> Prototype mode — enquiries are not sent until the backend is connected.
            </p>
          )}
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Field({
  id,
  label,
  required,
  optional,
  error,
  children,
  icon: Icon,
}: {
  icon?: LucideIcon;
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span className="text-amber"> *</span>}
        {optional && <span className="ml-1 font-normal normal-case tracking-normal text-muted">(optional)</span>}
      </label>
      {Icon ? (
        <div className="relative [&_.field-input]:pl-11">
          <Icon className="pointer-events-none absolute left-4 top-[24px] z-10 size-[18px] -translate-y-1/2 text-walnut/80" strokeWidth={1.5} aria-hidden />
          {children}
        </div>
      ) : (
        children
      )}
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1.5 text-[13px] font-medium text-[#b5462a]">
          {error}
        </p>
      )}
    </div>
  );
}

function SuccessMark() {
  return (
    <div className="relative mx-auto size-24">
      <motion.svg viewBox="0 0 96 96" className="size-24" initial="hidden" animate="show">
        <motion.circle
          cx="48" cy="48" r="40" fill="none" stroke="#56703f" strokeWidth="5" strokeLinecap="round"
          variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }}
        />
        <motion.path
          d="M30 49 L43 62 L67 36" fill="none" stroke="#56703f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"
          variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { delay: 0.5, duration: 0.45, ease: "easeOut" } } }}
        />
      </motion.svg>
      {/* Amber sparkle strokes */}
      {[[-8, 72, -20], [2, 82, 10], [14, 88, 40]].map(([x, y, r], i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute h-[3px] w-3.5 rounded-full bg-amber"
          style={{ left: y, top: x + 6, rotate: r }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.85 + i * 0.08, type: "spring", stiffness: 300, damping: 16 }}
        />
      ))}
    </div>
  );
}
