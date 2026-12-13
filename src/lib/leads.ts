/**
 * Lead capture — integration boundary.
 * --------------------------------------------------------------
 * DEMO mode (default): no backend is configured, so enquiries are
 * NOT sent anywhere. They are kept in this browser's localStorage
 * only, and the UI says so plainly.
 *
 * SUPABASE mode: set NEXT_PUBLIC_SUPABASE_URL and
 * NEXT_PUBLIC_SUPABASE_ANON_KEY (see .env.example) and run
 * supabase/schema.sql. Leads are then inserted into `public.leads`
 * through Supabase's REST API with an insert-only RLS policy.
 */
import type { PropertyType } from "@/data/categories";

export type LeadStatus = "new" | "contacted" | "site_visit" | "negotiation" | "won" | "lost";

export type LeadInput = {
  fullName: string;
  phone: string;
  email?: string;
  projectSlug?: string | null;
  projectName?: string | null;
  propertyType?: PropertyType | "" | null;
  budgetRange?: string | null;
  message?: string;
};

export type LeadRecord = {
  full_name: string;
  phone: string;
  email: string | null;
  project_slug: string | null;
  project_name: string | null;
  property_type: string | null;
  budget_range: string | null;
  message: string | null;
  status: LeadStatus;
  source: string;          // e.g. "project-page", "nav-enquire", "contact-page"
  page_url: string | null;
  utm: Record<string, string> | null;
  created_at: string;
};

export type LeadErrors = Partial<Record<"fullName" | "phone" | "email", string>>;

export const leadMode = (): "supabase" | "demo" =>
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "supabase" : "demo";

/** Accepts +91 / 0 prefixes and spaces; returns a 10-digit Indian mobile or "" */
export function normalizeIndianMobile(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : "";
}

export function validateField(name: keyof LeadErrors, value: string): string | undefined {
  const v = value.trim();
  if (name === "fullName") {
    if (!v) return "Please tell us your name.";
    if (v.length < 2) return "That name looks too short.";
  }
  if (name === "phone") {
    if (!v) return "A phone number lets our team reach you.";
    if (!normalizeIndianMobile(v)) return "Enter a valid 10-digit Indian mobile number.";
  }
  if (name === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Please check this email address.";
  return undefined;
}

export function validateLead(input: LeadInput): LeadErrors {
  const errors: LeadErrors = {};
  (["fullName", "phone", "email"] as const).forEach((k) => {
    const e = validateField(k, String(input[k] ?? ""));
    if (e) errors[k] = e;
  });
  return errors;
}

function utmParams(): Record<string, string> | null {
  if (typeof window === "undefined") return null;
  const p = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach((k) => {
    const v = p.get(k);
    if (v) out[k] = v;
  });
  return Object.keys(out).length ? out : null;
}

export function toRecord(input: LeadInput, source: string): LeadRecord {
  return {
    full_name: input.fullName.trim(),
    phone: "+91" + normalizeIndianMobile(input.phone),
    email: input.email?.trim() || null,
    project_slug: input.projectSlug || null,
    project_name: input.projectName || null,
    property_type: input.propertyType || null,
    budget_range: input.budgetRange || null,
    message: input.message?.trim() || null,
    status: "new",
    source,
    page_url: typeof window !== "undefined" ? window.location.href : null,
    utm: utmParams(),
    created_at: new Date().toISOString(),
  };
}

export type SubmitResult =
  | { ok: true; mode: "demo" | "supabase"; reference: string }
  | { ok: false; error: string };

export async function submitLead(input: LeadInput, source: string): Promise<SubmitResult> {
  const record = toRecord(input, source);
  const reference = "SIR-" + Date.now().toString(36).toUpperCase().slice(-6);

  if (leadMode() === "supabase") {
    try {
      const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        apikey: key,
        Prefer: "return=minimal",
      };
      // Legacy anon keys are JWTs and also go in Authorization;
      // new "sb_publishable_…" keys must only be sent as `apikey`.
      if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;
      const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(/\/+$/, "")}/rest/v1/leads`, {
        method: "POST",
        headers,
        body: JSON.stringify({ ...record, reference }),
      });
      if (!res.ok) throw new Error(`Supabase responded ${res.status}`);
      return { ok: true, mode: "supabase", reference };
    } catch (err) {
      console.error("[leads] submit failed", err);
      return { ok: false, error: "We couldn't send your enquiry just now. Please try again in a moment." };
    }
  }

  // DEMO mode — nothing leaves the browser.
  await new Promise((r) => setTimeout(r, 900));
  try {
    const key = "sir_demo_leads";
    const all = JSON.parse(localStorage.getItem(key) || "[]");
    all.unshift({ ...record, reference });
    localStorage.setItem(key, JSON.stringify(all.slice(0, 50)));
  } catch {
    /* storage unavailable — fine in demo mode */
  }
  return { ok: true, mode: "demo", reference };
}
