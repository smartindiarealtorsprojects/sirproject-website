/**
 * Property-discovery filter types and defaults.
 * Kept out of the "use client" component so server components
 * (the /properties page) can read the real values, not client references.
 */
import type { PropertyType } from "@/data/categories";
import type { Availability, BudgetBand } from "@/data/projects";

export type Filters = {
  type: PropertyType | "all";
  location: string;
  budget: BudgetBand | "all";
  config: "all" | "2" | "3" | "4";
  availability: Availability | "all";
};

export const defaultFilters: Filters = { type: "all", location: "all", budget: "all", config: "all", availability: "all" };
