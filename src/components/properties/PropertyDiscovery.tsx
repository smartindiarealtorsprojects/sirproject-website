"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BedDouble, CalendarCheck, ChevronRight, IndianRupee, LayoutGrid, MapPin, SlidersHorizontal, X, type LucideIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { categories, type PropertyType } from "@/data/categories";
import { availabilityOptions, budgetBands, locations, projects, type Availability, type BudgetBand } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { categoryIcons } from "@/components/properties/CategoryShowcase";
import { EnquireButton } from "@/components/forms/EnquiryProvider";
import { cn } from "@/lib/cn";
import { defaultFilters, type Filters } from "@/lib/filters";


const configOptions = [
  { value: "2", label: "2 BHK" },
  { value: "3", label: "3 BHK" },
  { value: "4", label: "4 BHK +" },
] as const;

const PAGE_SIZE = 9;
const BHK_TYPES: (PropertyType | "all")[] = ["villas", "apartments", "all"];

function matches(f: Filters) {
  return projects.filter((p) => {
    if (f.type !== "all" && p.type !== f.type) return false;
    if (f.location !== "all" && p.location !== f.location) return false;
    if (f.budget !== "all" && p.budgetBand !== f.budget) return false;
    if (f.availability !== "all" && p.availability !== f.availability) return false;
    if (f.config !== "all") {
      const want = Number(f.config);
      if (!p.bhk?.some((b) => (want === 4 ? b >= 4 : b === want))) return false;
    }
    return true;
  });
}

export function PropertyDiscovery({ initial }: { initial: Filters }) {
  const [f, setF] = useState<Filters>(initial);
  const [drawer, setDrawer] = useState(false);
  // Desktop filter bar stages its choices until "Apply Filters".
  const [draft, setDraft] = useState<Filters>(initial);
  useEffect(() => setDraft(f), [f]);
  const draftConfigEnabled = BHK_TYPES.includes(f.type);
  const dirty = (["location", "budget", "config", "availability"] as const).some((k) => draft[k] !== f[k]);
  const results = useMemo(() => matches(f), [f]);
  const [page, setPage] = useState(1);
  useEffect(() => setPage(1), [f]);
  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const pageItems = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const locs = useMemo(() => locations(), []);
  const configEnabled = BHK_TYPES.includes(f.type);
  const activeCount = (["location", "budget", "config", "availability"] as const).filter((k) => f[k] !== "all").length;

  // Keep the URL shareable (deep links to a filtered view) without a navigation.
  useEffect(() => {
    const params = new URLSearchParams();
    (Object.keys(f) as (keyof Filters)[]).forEach((k) => f[k] !== "all" && params.set(k, f[k]));
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `/properties?${qs}` : "/properties");
  }, [f]);

  const update = (patch: Partial<Filters>) =>
    setF((s) => {
      const next = { ...s, ...patch };
      if (!BHK_TYPES.includes(next.type)) next.config = "all";
      return next;
    });

  const typeOptions = [{ value: "all", label: "All Property Types" }, ...categories.map((c) => ({ value: c.type, label: c.title }))];
  const controls = (pill: boolean) => (
    <>
      <Select pill={pill} label="Property type" value={f.type} onChange={(v) => update({ type: v as Filters["type"] })} options={typeOptions} />
      <Select pill={pill} label="Location" value={f.location} onChange={(v) => update({ location: v })} options={[{ value: "all", label: "All Locations" }, ...locs.map((l) => ({ value: l, label: l }))]} />
      <Select pill={pill} label="Budget" value={f.budget} onChange={(v) => update({ budget: v as Filters["budget"] })} options={[{ value: "all", label: "Budget: Any" }, ...budgetBands]} />
      <Select
        pill={pill}
        label="Configuration"
        value={f.config}
        disabled={!configEnabled}
        onChange={(v) => update({ config: v as Filters["config"] })}
        options={[{ value: "all", label: "Configuration: Any" }, ...configOptions]}
      />
      <Select pill={pill} label="Availability" value={f.availability} onChange={(v) => update({ availability: v as Filters["availability"] })} options={[{ value: "all", label: "Availability: All" }, ...availabilityOptions]} />
    </>
  );
  const filtered = activeCount > 0 || f.type !== "all";
  const setDraftKey = (patch: Partial<Filters>) => setDraft((d) => ({ ...d, ...patch }));
  const tabs: { value: Filters["type"]; label: string; icon: LucideIcon }[] = [
    { value: "all", label: "All Properties", icon: LayoutGrid },
    ...categories.map((c) => ({ value: c.type as Filters["type"], label: c.shortTitle, icon: categoryIcons[c.type] })),
  ];

  return (
    <div>
      {/* Property-type tabs */}
      <div role="group" aria-label="Property type" className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
        {tabs.map((t) => {
          const active = f.type === t.value;
          return (
            <button
              key={t.value}
              type="button"
              aria-pressed={active}
              onClick={() => update({ type: t.value })}
              className={cn(
                "inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-full border px-6 font-display text-[16px] transition-all duration-300",
                active ? "border-olive bg-olive text-ivory shadow-[0_10px_24px_-12px_rgb(62_75_55/0.8)]" : "border-walnut/15 bg-cream/80 text-walnut-deep hover:border-walnut/35"
              )}
            >
              <t.icon className="size-[18px]" strokeWidth={1.4} aria-hidden />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Filters — bar on desktop, drawer on mobile */}
      <div className="mt-5 hidden items-center gap-3 rounded-[20px] bg-cream/90 p-3 shadow-[var(--shadow-card)] md:flex">
        <div className="grid flex-1 grid-cols-4 gap-3">
          <Select pill icon={MapPin} label="Location" value={draft.location} onChange={(v) => setDraftKey({ location: v })} options={[{ value: "all", label: "Location" }, ...locs.map((l) => ({ value: l, label: l }))]} />
          <Select pill icon={IndianRupee} label="Budget range" value={draft.budget} onChange={(v) => setDraftKey({ budget: v as Filters["budget"] })} options={[{ value: "all", label: "Budget Range" }, ...budgetBands]} />
          <Select
            pill
            icon={BedDouble}
            label="Configuration"
            value={draft.config}
            disabled={!draftConfigEnabled}
            onChange={(v) => setDraftKey({ config: v as Filters["config"] })}
            options={[{ value: "all", label: "Configuration" }, ...configOptions]}
          />
          <Select pill icon={CalendarCheck} label="Availability" value={draft.availability} onChange={(v) => setDraftKey({ availability: v as Filters["availability"] })} options={[{ value: "all", label: "Availability" }, ...availabilityOptions]} />
        </div>
        <button type="button" onClick={() => setF(defaultFilters)} disabled={!filtered && !dirty} className="min-h-11 shrink-0 px-3 text-[14px] font-medium text-walnut-deep/80 hover:text-walnut-deep disabled:opacity-40">
          Clear All
        </button>
        <button type="button" onClick={() => setF({ ...draft, type: f.type })} className={cn("btn btn-sage !min-h-11 shrink-0 !px-6 !py-2.5 !text-[14px]", dirty && "ring-4 ring-sage/30")}>
          <SlidersHorizontal className="size-4" aria-hidden /> Apply Filters
        </button>
      </div>
      <div className="flex items-center gap-3 md:hidden">
        <button type="button" onClick={() => setDrawer(true)} className="btn btn-outline !min-h-11 !px-5 !py-2.5 !text-[14px]">
          <SlidersHorizontal className="size-4" aria-hidden /> Filters {filtered && `(${activeCount + (f.type !== "all" ? 1 : 0)})`}
        </button>
        {filtered && (
          <button type="button" onClick={() => setF(defaultFilters)} className="min-h-11 px-2 text-[14px] font-semibold text-amber">
            Clear Filters
          </button>
        )}
      </div>

      <p className="mt-6 text-[14px] text-muted" aria-live="polite">
        Showing <span className="font-semibold text-walnut-deep">{results.length}</span> {results.length === 1 ? "property" : "properties"}
      </p>

      {/* Results */}
      {results.length > 0 ? (
        <>
        <motion.div layout className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {pageItems.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] } }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.25 } }}
              >
                <ProjectCard project={p} priority={i < 3} className="h-full" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {pages > 1 && (
          <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                aria-current={n === page ? "page" : undefined}
                className={cn("grid size-10 place-items-center rounded-lg text-[14px] font-semibold transition", n === page ? "bg-olive text-white" : "bg-white text-walnut-deep shadow-[var(--shadow-card)] hover:bg-sand")}
              >
                {n}
              </button>
            ))}
            <button type="button" aria-label="Next page" disabled={page === pages} onClick={() => setPage((n) => Math.min(pages, n + 1))} className="grid size-10 place-items-center rounded-lg bg-white text-walnut-deep shadow-[var(--shadow-card)] disabled:opacity-40">
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </nav>
        )}
        </>
      ) : (
        <div className="card mx-auto mt-10 max-w-lg px-8 py-14 text-center">
          {f.type === "commercial" && activeCount === 0 ? (
            <>
              <h3 className="display-md">Commercial options on request.</h3>
              <p className="mt-4 text-muted">Offices, retail and pre-leased assets are shared one-to-one. Tell us your requirement and we’ll shortlist options for you.</p>
            </>
          ) : (
            <>
              <h3 className="display-md">Nothing matches — yet.</h3>
              <p className="mt-4 text-muted">Try widening your filters, or tell us what you have in mind and we’ll look for you.</p>
            </>
          )}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button type="button" onClick={() => setF(defaultFilters)} className="btn btn-outline">
              Reset filters
            </button>
            <EnquireButton source="discovery-empty" propertyType={f.type === "all" ? null : f.type} className="btn btn-amber">
              Share my requirement
            </EnquireButton>
          </div>
        </div>
      )}

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {drawer && (
          <motion.div className="fixed inset-0 z-[70] md:hidden" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
            <motion.button aria-label="Close filters" className="absolute inset-0 bg-olive-deep/60" onClick={() => setDrawer(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              className="absolute inset-x-0 bottom-0 max-h-[88dvh] overflow-y-auto rounded-t-[24px] bg-ivory px-6 pb-8 pt-6"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-6 flex items-center justify-between">
                <p className="font-display text-3xl text-walnut-deep">Filters</p>
                <button onClick={() => setDrawer(false)} aria-label="Close" className="grid size-11 place-items-center rounded-full border border-line">
                  <X className="size-5" aria-hidden />
                </button>
              </div>
              <div className="grid gap-5">{controls(false)}</div>
              <button onClick={() => setDrawer(false)} className="btn btn-olive mt-8 w-full">
                Show {results.length} {results.length === 1 ? "property" : "properties"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
  disabled,
  pill,
  icon: Icon,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly { value: string; label: string }[];
  disabled?: boolean;
  pill?: boolean;
  icon?: LucideIcon;
}) {
  const id = `filter-${pill ? "p" : "d"}-${label.toLowerCase().replace(/\s/g, "-")}`;
  return (
    <div className={cn("relative", disabled && "opacity-50")} title={disabled ? "Applies to villas & apartments" : undefined}>
      <label htmlFor={id} className={pill ? "sr-only" : "field-label"}>
        {label}
      </label>
      {Icon && <Icon className="pointer-events-none absolute left-4 top-1/2 size-[17px] -translate-y-1/2 text-walnut" strokeWidth={1.5} aria-hidden />}
      <select
        id={id}
        className={cn("field-input cursor-pointer", pill && "!min-h-11 !rounded-full !border-walnut/12 !bg-white/70 !py-2 !pl-5 !text-[14px]", pill && Icon && "!pl-11")}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
