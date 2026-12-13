"use client";

import type { Session } from "@supabase/supabase-js";
import {
  ArrowUpRight,
  Download,
  Loader2,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  ShieldAlert,
  Trash2,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { categories } from "@/data/categories";
import { budgetBands, projects } from "@/data/projects";
import { images } from "@/lib/images";
import type { LeadStatus } from "@/lib/leads";
import { getSupabase } from "@/lib/supabase";
import { cn } from "@/lib/cn";

type Lead = {
  id: string;
  reference: string;
  full_name: string;
  phone: string;
  email: string | null;
  project_slug: string | null;
  project_name: string | null;
  property_type: string | null;
  budget_range: string | null;
  message: string | null;
  status: LeadStatus;
  source: string;
  page_url: string | null;
  utm: Record<string, string> | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

const STATUSES: { value: LeadStatus; label: string; tone: string }[] = [
  { value: "new", label: "New", tone: "bg-amber/15 text-[#9a5a0c] ring-amber/30" },
  { value: "contacted", label: "Contacted", tone: "bg-sky-100 text-sky-800 ring-sky-300/60" },
  { value: "site_visit", label: "Site visit", tone: "bg-violet-100 text-violet-800 ring-violet-300/60" },
  { value: "negotiation", label: "Negotiation", tone: "bg-orange-100 text-orange-800 ring-orange-300/60" },
  { value: "won", label: "Won", tone: "bg-sage-soft text-sage-deep ring-sage/40" },
  { value: "lost", label: "Lost", tone: "bg-stone-200 text-stone-600 ring-stone-300" },
];
const statusOf = (s: LeadStatus) => STATUSES.find((x) => x.value === s) ?? STATUSES[0];
const typeLabel = (t: string | null) => categories.find((c) => c.type === t)?.title ?? "—";
const budgetLabel = (b: string | null) => budgetBands.find((x) => x.value === b)?.label ?? "—";
const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
const waLink = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;

type AuthState = "loading" | "signed-out" | "not-admin" | "admin";

export function AdminApp() {
  const supabase = getSupabase();
  const [session, setSession] = useState<Session | null>(null);
  const [auth, setAuth] = useState<AuthState>("loading");

  const checkAdmin = useCallback(
    async (s: Session | null) => {
      setSession(s);
      if (!s || !supabase) return setAuth("signed-out");
      const { data } = await supabase.from("admins").select("user_id").eq("user_id", s.user.id).maybeSingle();
      setAuth(data ? "admin" : "not-admin");
    },
    [supabase]
  );

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => checkAdmin(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => checkAdmin(s));
    return () => sub.subscription.unsubscribe();
  }, [supabase, checkAdmin]);

  if (!supabase) {
    return (
      <Shell>
        <Notice title="Backend not connected" text="Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to use the admin dashboard." />
      </Shell>
    );
  }
  if (auth === "loading") {
    return (
      <Shell>
        <div className="grid min-h-[60vh] place-items-center text-muted">
          <Loader2 className="size-6 animate-spin" aria-label="Loading" />
        </div>
      </Shell>
    );
  }
  if (auth === "signed-out") return <SignIn />;
  if (auth === "not-admin") {
    return (
      <Shell email={session?.user.email} onSignOut={() => supabase.auth.signOut()}>
        <Notice
          title="No admin access"
          text="This account is signed in but is not on the admin list. Ask the site owner to add your email to public.admins in Supabase."
        />
      </Shell>
    );
  }
  return (
    <Shell email={session?.user.email} onSignOut={() => supabase.auth.signOut()}>
      <Dashboard />
    </Shell>
  );
}

/* ---------------- Layout ---------------- */

function Shell({ children, email, onSignOut }: { children: React.ReactNode; email?: string; onSignOut?: () => void }) {
  return (
    <div className="min-h-screen bg-ivory">
      <header className="sticky top-0 z-30 border-b border-line bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 md:px-8">
          <div className="flex items-center gap-4">
            <Image src={images.logoFullDark.src} alt="Smart India Realtors" width={1240} height={465} className="h-auto w-[112px]" priority />
            <span className="hidden border-l border-line pl-4 font-display text-[1.3rem] text-walnut-deep sm:inline">Leads dashboard</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-[13.5px] font-medium text-walnut-deep hover:bg-sand md:inline-flex">
              View website <ArrowUpRight className="size-4" aria-hidden />
            </Link>
            {email && <span className="hidden text-[13px] text-muted lg:inline">{email}</span>}
            {onSignOut && (
              <button type="button" onClick={onSignOut} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-walnut/20 px-4 text-[13.5px] font-medium text-walnut-deep hover:bg-sand">
                <LogOut className="size-4" aria-hidden /> Sign out
              </button>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1400px] px-4 py-8 md:px-8">{children}</main>
    </div>
  );
}

function Notice({ title, text }: { title: string; text: string }) {
  return (
    <div className="card mx-auto mt-16 max-w-md p-8 text-center">
      <ShieldAlert className="mx-auto size-10 text-amber" strokeWidth={1.4} aria-hidden />
      <h1 className="mt-4 text-[1.8rem]">{title}</h1>
      <p className="mt-2 text-[15px] text-muted">{text}</p>
    </div>
  );
}

/* ---------------- Sign in ---------------- */

function SignIn() {
  const supabase = getSupabase()!;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) setError(error.message === "Invalid login credentials" ? "Email or password is incorrect." : error.message);
  };

  return (
    <div className="grid min-h-screen place-items-center bg-ivory px-4">
      <form onSubmit={submit} className="card w-full max-w-sm p-8">
        <Image src={images.logoFullDark.src} alt="Smart India Realtors" width={1240} height={465} className="mx-auto h-auto w-[150px]" priority />
        <h1 className="mt-6 text-center text-[1.9rem]">Admin sign in</h1>
        <p className="mt-1 text-center text-[14px] text-muted">For Smart India Realtors staff only.</p>
        <label htmlFor="adm-email" className="field-label mt-7">Email</label>
        <input id="adm-email" type="email" autoComplete="username" required className="field-input" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="adm-pass" className="field-label mt-4">Password</label>
        <input id="adm-pass" type="password" autoComplete="current-password" required className="field-input" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p role="alert" className="mt-3 text-[13.5px] font-medium text-[#b5462a]">{error}</p>}
        <button type="submit" disabled={busy} className="btn btn-amber mt-6 w-full">
          {busy ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null} Sign in
        </button>
        <Link href="/" className="mt-5 block text-center text-[13px] text-muted hover:text-walnut-deep">← Back to website</Link>
      </form>
    </div>
  );
}

/* ---------------- Dashboard ---------------- */

function Dashboard() {
  const supabase = getSupabase()!;
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"all" | LeadStatus>("all");
  const [project, setProject] = useState("all");
  const [type, setType] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from("leads").select("*").order("created_at", { ascending: false }).limit(2000);
    if (error) setError(error.message);
    else {
      setError("");
      setLeads((data ?? []) as Lead[]);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    load();
  }, [load]);

  const patch = async (id: string, values: Partial<Pick<Lead, "status" | "notes">>) => {
    const before = leads;
    setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, ...values } : l)));
    const { error } = await supabase.from("leads").update(values).eq("id", id);
    if (error) {
      setLeads(before);
      setError(`Could not save: ${error.message}`);
      return false;
    }
    return true;
  };

  const remove = async (id: string) => {
    const { error } = await supabase.from("leads").delete().eq("id", id);
    if (error) return setError(`Could not delete: ${error.message}`);
    setLeads((ls) => ls.filter((l) => l.id !== id));
    setOpenId(null);
  };

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return leads.filter((l) => {
      if (status !== "all" && l.status !== status) return false;
      if (project !== "all" && (project === "none" ? !!l.project_slug : l.project_slug !== project)) return false;
      if (type !== "all" && l.property_type !== type) return false;
      if (!term) return true;
      return [l.full_name, l.phone, l.email, l.reference, l.project_name, l.message].some((v) => v?.toLowerCase().includes(term));
    });
  }, [leads, q, status, project, type]);

  const weekAgo = Date.now() - 7 * 864e5;
  const stats = [
    { label: "Total leads", value: leads.length },
    { label: "New", value: leads.filter((l) => l.status === "new").length },
    { label: "Last 7 days", value: leads.filter((l) => new Date(l.created_at).getTime() > weekAgo).length },
    { label: "Site visits", value: leads.filter((l) => l.status === "site_visit").length },
    { label: "Won", value: leads.filter((l) => l.status === "won").length },
  ];

  const exportCsv = () => {
    const cols: [string, (l: Lead) => string][] = [
      ["Date", (l) => fmtDate(l.created_at)],
      ["Reference", (l) => l.reference],
      ["Name", (l) => l.full_name],
      ["Phone", (l) => l.phone],
      ["Email", (l) => l.email ?? ""],
      ["Project", (l) => l.project_name ?? ""],
      ["Property type", (l) => typeLabel(l.property_type)],
      ["Budget", (l) => budgetLabel(l.budget_range)],
      ["Status", (l) => statusOf(l.status).label],
      ["Source", (l) => l.source],
      ["Message", (l) => l.message ?? ""],
      ["Notes", (l) => l.notes ?? ""],
    ];
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const csv = [cols.map((c) => esc(c[0])).join(","), ...filtered.map((l) => cols.map((c) => esc(c[1](l))).join(","))].join("\r\n");
    const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `sir-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const open = leads.find((l) => l.id === openId) ?? null;
  const filtersOn = q || status !== "all" || project !== "all" || type !== "all";

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Enquiries</p>
          <h1 className="mt-1 text-[clamp(1.9rem,3vw,2.6rem)]">Leads</h1>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={load} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-walnut/20 bg-cream px-4 text-[14px] font-medium text-walnut-deep hover:bg-sand">
            <RefreshCw className={cn("size-4", loading && "animate-spin")} aria-hidden /> Refresh
          </button>
          <button type="button" onClick={exportCsv} disabled={!filtered.length} className="btn btn-sage !min-h-11 !px-5 !py-2 !text-[14px] disabled:opacity-50">
            <Download className="size-4" aria-hidden /> Export CSV
          </button>
        </div>
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s) => (
          <li key={s.label} className="card px-5 py-4">
            <p className="text-[12.5px] font-medium text-muted">{s.label}</p>
            <p className="mt-1 font-display text-[2rem] leading-none text-walnut-deep">{s.value}</p>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-3 rounded-[18px] bg-cream p-3 shadow-[var(--shadow-card)] lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-walnut/70" aria-hidden />
          <label htmlFor="adm-q" className="sr-only">Search leads</label>
          <input id="adm-q" className="field-input !min-h-11 !rounded-full !pl-10" placeholder="Search name, phone, email, reference…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:flex">
          <FilterSelect label="Status" value={status} onChange={(v) => setStatus(v as typeof status)} options={[{ value: "all", label: "All statuses" }, ...STATUSES]} />
          <FilterSelect
            label="Project"
            value={project}
            onChange={setProject}
            options={[{ value: "all", label: "All projects" }, { value: "none", label: "No project chosen" }, ...projects.map((p) => ({ value: p.slug, label: p.name }))]}
          />
          <FilterSelect label="Property type" value={type} onChange={setType} options={[{ value: "all", label: "All types" }, ...categories.map((c) => ({ value: c.type, label: c.title }))]} />
        </div>
        {filtersOn && (
          <button type="button" onClick={() => { setQ(""); setStatus("all"); setProject("all"); setType("all"); }} className="min-h-11 px-3 text-[14px] font-medium text-amber hover:text-walnut">
            Clear
          </button>
        )}
      </div>

      {error && <p role="alert" className="mt-4 rounded-xl bg-[#b5462a]/10 px-4 py-3 text-[14px] font-medium text-[#8f3720]">{error}</p>}

      <p className="mt-5 text-[13.5px] text-muted" aria-live="polite">
        {loading ? "Loading…" : `${filtered.length} of ${leads.length} leads`}
      </p>

      {/* Desktop table */}
      <div className="card mt-3 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[960px] text-left text-[14px]">
          <thead className="border-b border-line bg-sand/60 text-[12px] uppercase tracking-[0.12em] text-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">Received</th>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Phone</th>
              <th className="px-4 py-3 font-semibold">Project / type</th>
              <th className="px-4 py-3 font-semibold">Budget</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filtered.map((l) => (
              <tr key={l.id} className="cursor-pointer transition hover:bg-sand/50" onClick={() => setOpenId(l.id)}>
                <td className="whitespace-nowrap px-4 py-3 text-muted">{fmtDate(l.created_at)}</td>
                <td className="px-4 py-3">
                  <button type="button" className="text-left font-semibold text-walnut-deep hover:underline" onClick={(e) => { e.stopPropagation(); setOpenId(l.id); }}>
                    {l.full_name}
                  </button>
                  <p className="text-[12px] text-muted">{l.reference}</p>
                </td>
                <td className="whitespace-nowrap px-4 py-3" onClick={(e) => e.stopPropagation()}>
                  <a href={`tel:${l.phone}`} className="font-medium text-walnut-deep hover:text-amber">{l.phone}</a>
                  <a href={waLink(l.phone)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${l.full_name}`} className="ml-2 inline-grid size-7 place-items-center rounded-full text-sage-deep hover:bg-sage-soft">
                    <MessageCircle className="size-4" aria-hidden />
                  </a>
                </td>
                <td className="px-4 py-3">
                  <p className="text-walnut-deep">{l.project_name ?? "—"}</p>
                  <p className="text-[12px] text-muted">{typeLabel(l.property_type)}</p>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-walnut-deep">{budgetLabel(l.budget_range)}</td>
                <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                  <StatusSelect value={l.status} onChange={(v) => patch(l.id, { status: v })} label={`Status for ${l.full_name}`} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!loading && !filtered.length && <Empty filtersOn={!!filtersOn} />}
      </div>

      {/* Mobile cards */}
      <ul className="mt-3 grid gap-3 md:hidden">
        {filtered.map((l) => (
          <li key={l.id} className="card p-4">
            <div className="flex items-start justify-between gap-3">
              <button type="button" onClick={() => setOpenId(l.id)} className="text-left">
                <p className="font-semibold text-walnut-deep">{l.full_name}</p>
                <p className="text-[12.5px] text-muted">{fmtDate(l.created_at)}</p>
              </button>
              <StatusSelect value={l.status} onChange={(v) => patch(l.id, { status: v })} label={`Status for ${l.full_name}`} />
            </div>
            <p className="mt-2 text-[13.5px] text-walnut-deep">{l.project_name ?? typeLabel(l.property_type)}</p>
            <div className="mt-3 flex gap-2">
              <a href={`tel:${l.phone}`} className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-walnut/20 text-[13.5px] font-medium text-walnut-deep">
                <Phone className="size-4" aria-hidden /> Call
              </a>
              <a href={waLink(l.phone)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-sage-soft text-[13.5px] font-medium text-sage-deep">
                <MessageCircle className="size-4" aria-hidden /> WhatsApp
              </a>
            </div>
          </li>
        ))}
        {!loading && !filtered.length && <li className="card"><Empty filtersOn={!!filtersOn} /></li>}
      </ul>

      {open && <LeadDrawer lead={open} onClose={() => setOpenId(null)} onPatch={patch} onDelete={remove} />}
    </>
  );
}

function Empty({ filtersOn }: { filtersOn: boolean }) {
  return (
    <p className="px-6 py-14 text-center text-[15px] text-muted">
      {filtersOn ? "No leads match these filters." : "No enquiries yet. New website enquiries will appear here."}
    </p>
  );
}

function FilterSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  const id = `adm-f-${label.toLowerCase().replace(/\s/g, "-")}`;
  return (
    <div>
      <label htmlFor={id} className="sr-only">{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="field-input !min-h-11 !rounded-full !py-2 !text-[14px] lg:!w-48">
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function StatusSelect({ value, onChange, label }: { value: LeadStatus; onChange: (v: LeadStatus) => void; label: string }) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value as LeadStatus)}
      className={cn("cursor-pointer rounded-full border-0 px-3 py-1.5 text-[12.5px] font-semibold ring-1 outline-none focus-visible:ring-2 focus-visible:ring-amber", statusOf(value).tone)}
    >
      {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
    </select>
  );
}

/* ---------------- Detail drawer ---------------- */

function LeadDrawer({
  lead: l,
  onClose,
  onPatch,
  onDelete,
}: {
  lead: Lead;
  onClose: () => void;
  onPatch: (id: string, v: Partial<Pick<Lead, "status" | "notes">>) => Promise<boolean>;
  onDelete: (id: string) => void;
}) {
  const [notes, setNotes] = useState(l.notes ?? "");
  const [saved, setSaved] = useState<"idle" | "saving" | "saved">("idle");
  useEffect(() => {
    setNotes(l.notes ?? "");
    setSaved("idle");
  }, [l.id, l.notes]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const saveNotes = async () => {
    setSaved("saving");
    const ok = await onPatch(l.id, { notes: notes.trim() || null });
    setSaved(ok ? "saved" : "idle");
  };

  const rows: [string, React.ReactNode][] = [
    ["Reference", l.reference],
    ["Received", fmtDate(l.created_at)],
    ["Project", l.project_name ?? "—"],
    ["Property type", typeLabel(l.property_type)],
    ["Budget", budgetLabel(l.budget_range)],
    ["Form", l.source],
    ["Page", l.page_url ? <a href={l.page_url} target="_blank" rel="noopener noreferrer" className="break-all text-amber hover:underline">{l.page_url.replace(/^https?:\/\//, "")}</a> : "—"],
  ];
  if (l.utm) rows.push(["Campaign", Object.entries(l.utm).map(([k, v]) => `${k.replace("utm_", "")}: ${v}`).join(" · ")]);

  return (
    <div className="fixed inset-0 z-50">
      <button type="button" aria-label="Close details" className="absolute inset-0 bg-olive-deep/50" onClick={onClose} />
      <aside role="dialog" aria-modal="true" aria-label={`Lead ${l.full_name}`} className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-ivory shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div>
            <h2 className="text-[1.7rem] leading-tight">{l.full_name}</h2>
            <div className="mt-2"><StatusSelect value={l.status} onChange={(v) => onPatch(l.id, { status: v })} label="Lead status" /></div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-10 shrink-0 place-items-center rounded-full border border-line hover:bg-sand">
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <div className="space-y-6 px-6 py-6">
          <div className="grid gap-2 sm:grid-cols-3">
            <a href={`tel:${l.phone}`} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-amber text-[13.5px] font-semibold text-white"><Phone className="size-4" aria-hidden /> Call</a>
            <a href={waLink(l.phone)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-sage-deep text-[13.5px] font-semibold text-white"><MessageCircle className="size-4" aria-hidden /> WhatsApp</a>
            {l.email ? (
              <a href={`mailto:${l.email}`} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-walnut/25 text-[13.5px] font-semibold text-walnut-deep"><Mail className="size-4" aria-hidden /> Email</a>
            ) : (
              <span className="inline-flex min-h-11 items-center justify-center rounded-full border border-dashed border-walnut/20 text-[12.5px] text-muted">No email</span>
            )}
          </div>
          <p className="text-[15px] text-walnut-deep">{l.phone}{l.email && <><br />{l.email}</>}</p>

          <div>
            <h3 className="field-label">Message</h3>
            <p className="whitespace-pre-wrap rounded-xl bg-cream px-4 py-3 text-[14.5px] leading-relaxed text-walnut-deep">{l.message || <span className="italic text-muted">No message</span>}</p>
          </div>

          <dl className="divide-y divide-line rounded-xl bg-cream">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[110px_1fr] gap-3 px-4 py-2.5 text-[14px]">
                <dt className="text-muted">{k}</dt>
                <dd className="text-walnut-deep">{v}</dd>
              </div>
            ))}
          </dl>

          <div>
            <label htmlFor="adm-notes" className="field-label">Internal notes</label>
            <textarea id="adm-notes" className="field-input min-h-28" maxLength={4000} value={notes} onChange={(e) => { setNotes(e.target.value); setSaved("idle"); }} placeholder="Call outcome, site-visit date, follow-up…" />
            <div className="mt-2 flex items-center gap-3">
              <button type="button" onClick={saveNotes} disabled={saved === "saving" || notes === (l.notes ?? "")} className="btn btn-sage !min-h-10 !px-5 !py-2 !text-[14px] disabled:opacity-50">
                {saved === "saving" ? "Saving…" : "Save notes"}
              </button>
              {saved === "saved" && <span className="text-[13px] font-medium text-sage-deep">Saved</span>}
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.confirm(`Delete the lead from ${l.full_name}? This cannot be undone.`) && onDelete(l.id)}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#b5462a] hover:underline"
          >
            <Trash2 className="size-4" aria-hidden /> Delete lead
          </button>
        </div>
      </aside>
    </div>
  );
}
