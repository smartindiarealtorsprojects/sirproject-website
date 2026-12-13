/**
 * Project catalogue — single source of truth for every project shown.
 * --------------------------------------------------------------
 * Source: smartindiarealtors.in "Featured Projects" (Dec 2026),
 * confirmed by Smart India Realtors.
 *
 * Leave a field `null` (or an empty array) when the information is
 * not confirmed — the UI shows "Details coming soon" instead of
 * inventing a value. Add each project's TS-RERA registration number
 * to `rera` as soon as it is available.
 *
 * Photos are temporary representative images until the builders'
 * official imagery is added (`representativeImages: true`).
 */
import type { ImageKey } from "@/lib/images";
import type { PropertyType } from "./categories";

export type BudgetBand = "under-50l" | "50l-1cr" | "1cr-2cr" | "above-2cr";
export type Availability = "new-launch" | "under-construction" | "ready";

export type Spec = { label: string; value: string | null };

export type Project = {
  slug: string;
  name: string;
  builder: string | null;
  isDemo: boolean;
  type: PropertyType;
  tagline: string;
  location: string | null;
  price: string | null;           // never invent — null shows "On request"
  budgetBand: BudgetBand | null;  // powers the budget filter (from starting price)
  availability: Availability | null;
  configurations: string[];
  bhk?: number[];                 // for the configuration filter
  size: string | null;
  rera: string | null;            // TS-RERA registration number
  overview: string | null;
  highlights: string[];
  specs: Spec[];
  amenities: string[];
  images: ImageKey[];
  representativeImages?: boolean;
  featured?: boolean;
};

export const COMING_SOON = "Details coming soon";

export const budgetBands: { value: BudgetBand; label: string }[] = [
  { value: "under-50l", label: "Under ₹50 Lakh" },
  { value: "50l-1cr", label: "₹50 Lakh – ₹1 Crore" },
  { value: "1cr-2cr", label: "₹1 – 2 Crore" },
  { value: "above-2cr", label: "Above ₹2 Crore" },
];

export const availabilityOptions: { value: Availability; label: string }[] = [
  { value: "new-launch", label: "New launch" },
  { value: "under-construction", label: "Under construction" },
  { value: "ready", label: "Ready to move" },
];

export const labelFor = {
  budget: (b: BudgetBand | null) => budgetBands.find((x) => x.value === b)?.label ?? COMING_SOON,
  availability: (a: Availability | null) => availabilityOptions.find((x) => x.value === a)?.label ?? COMING_SOON,
};

/** Standard spec rows, built from the project's own fields so nothing is duplicated or invented. */
const specsFor = (p: { builder: string | null; configurations: string[]; size: string | null; availability: Availability | null; rera: string | null }): Spec[] => [
  { label: "Builder", value: p.builder },
  { label: "Configuration", value: p.configurations.join(", ") || null },
  { label: "Size range", value: p.size },
  { label: "Status", value: p.availability ? labelFor.availability(p.availability) : null },
  { label: "TS-RERA no.", value: p.rera },
  { label: "Possession", value: null },
];

type Base = Omit<Project, "specs">;
const make = (p: Base): Project => ({ ...p, specs: specsFor(p) });

export const projects: Project[] = [
  make({
    slug: "prestige-clairemont",
    name: "Prestige Clairemont",
    builder: "Prestige Group",
    isDemo: false,
    type: "apartments",
    tagline: "3 & 4 BHK residences minutes from the Financial District.",
    location: "Kokapet, Hyderabad",
    price: "₹2.4 Cr onwards",
    budgetBand: "above-2cr",
    availability: "under-construction",
    configurations: ["3 BHK", "4 BHK"],
    bhk: [3, 4],
    size: "2,600 – 4,000 sq.ft",
    rera: null,
    overview:
      "Prestige Clairemont by Prestige Group offers 3 and 4 BHK residences of 2,600 to 4,000 sq.ft in Kokapet, with a sky-deck clubhouse and the Financial District about 10 minutes away.",
    highlights: ["Sky-deck clubhouse", "Financial District ~10 min", "RERA approved"],
    amenities: ["Sky-deck clubhouse"],
    images: ["apartmentTowerSky", "interiorOpenPlan", "interiorLivingGreen"],
    representativeImages: true,
    featured: true,
  }),
  make({
    slug: "lodha-bellezza",
    name: "Lodha Bellezza",
    builder: "Lodha Group",
    isDemo: false,
    type: "apartments",
    tagline: "Sky villas with private sundecks and podium gardens.",
    location: "Kukatpally, Hyderabad",
    price: "₹1.9 Cr onwards",
    budgetBand: "1cr-2cr",
    availability: "ready",
    configurations: ["3 BHK Sky Villa", "4 BHK Sky Villa"],
    bhk: [3, 4],
    size: "2,100 – 3,500 sq.ft",
    rera: null,
    overview:
      "Lodha Bellezza by Lodha Group is a ready-to-move community in Kukatpally with 3 and 4 BHK sky villas of 2,100 to 3,500 sq.ft, private sundecks, 5-acre podium gardens and metro connectivity.",
    highlights: ["Private sundecks", "5-acre podium gardens", "Metro connectivity"],
    amenities: ["Private sundecks", "5-acre podium gardens"],
    images: ["apartmentFacade", "interiorGalleryWall", "interiorWalnutLounge"],
    representativeImages: true,
    featured: true,
  }),
  make({
    slug: "sobha-royal-crest",
    name: "Sobha Royal Crest",
    builder: "Sobha Limited",
    isDemo: false,
    type: "villas",
    tagline: "A gated community of 120 villas with private gardens.",
    location: "Gachibowli, Hyderabad",
    price: "₹4.2 Cr onwards",
    budgetBand: "above-2cr",
    availability: "new-launch",
    configurations: ["4 BHK Villa"],
    bhk: [4],
    size: "3,800 – 4,600 sq.ft",
    rera: null,
    overview:
      "Sobha Royal Crest by Sobha Limited is a new-launch gated community of 120 villas in Gachibowli — 4 BHK homes of 3,800 to 4,600 sq.ft with private gardens, about 15 minutes from the IT hub.",
    highlights: ["Private gardens", "Gated community of 120 villas", "IT hub ~15 min"],
    amenities: ["Private gardens", "Gated community"],
    images: ["villaModernInfinity", "villaPoolTerrace", "villaGardenPool"],
    representativeImages: true,
    featured: true,
  }),
  make({
    slug: "godrej-woodside-estate",
    name: "Godrej Woodside Estate",
    builder: "Godrej Properties",
    isDemo: false,
    type: "plots",
    tagline: "HMDA plots with 70% green cover near the ORR.",
    location: "Shankarpally, Hyderabad",
    price: "₹45,000 / sq.yd",
    budgetBand: "50l-1cr",
    availability: "new-launch",
    configurations: ["HMDA plots · 200 – 500 sq.yd"],
    size: "200 – 500 sq.yd",
    rera: null,
    overview:
      "Godrej Woodside Estate by Godrej Properties is a new-launch plotted development in Shankarpally — HMDA and RERA approved plots of 200 to 500 sq.yd, with 70% green cover and ORR access in about 5 minutes.",
    highlights: ["HMDA & RERA approved", "70% green cover", "ORR access ~5 min"],
    amenities: ["70% green cover"],
    images: ["plotsGreenValley", "plotsGoldenField", "farmhouseWoodland"],
    representativeImages: true,
    featured: true,
  }),
  make({
    slug: "my-home-apas",
    name: "My Home Apas",
    builder: "My Home Group",
    isDemo: false,
    type: "apartments",
    tagline: "55-storey towers with lake views in the Neopolis corridor.",
    location: "Kokapet, Hyderabad",
    price: "₹2.1 Cr onwards",
    budgetBand: "above-2cr",
    availability: "under-construction",
    configurations: ["3 BHK", "4 BHK"],
    bhk: [3, 4],
    size: "2,300 – 3,900 sq.ft",
    rera: null,
    overview:
      "My Home Apas by My Home Group brings 3 and 4 BHK homes of 2,300 to 3,900 sq.ft in 55-storey towers in Kokapet, in the Neopolis growth corridor with lake views.",
    highlights: ["55-storey towers", "Neopolis growth corridor", "Lake views"],
    amenities: ["Lake views"],
    images: ["apartmentTowerSky", "interiorLivingGreen", "interiorOpenPlan"],
    representativeImages: true,
  }),
  make({
    slug: "aparna-zenon",
    name: "Aparna Zenon",
    builder: "Aparna Constructions",
    isDemo: false,
    type: "apartments",
    tagline: "Ready family homes with a 60,000 sq.ft clubhouse.",
    location: "Puppalaguda, Hyderabad",
    price: "₹1.2 Cr onwards",
    budgetBand: "1cr-2cr",
    availability: "ready",
    configurations: ["2 BHK", "3 BHK", "4 BHK"],
    bhk: [2, 3, 4],
    size: "1,400 – 3,200 sq.ft",
    rera: null,
    overview:
      "Aparna Zenon by Aparna Constructions is a ready-to-move community in Puppalaguda with 2, 3 and 4 BHK homes of 1,400 to 3,200 sq.ft, a 60,000 sq.ft clubhouse, a zero-power-cut community and top schools nearby.",
    highlights: ["60,000 sq.ft clubhouse", "Zero-power-cut community", "Top schools nearby"],
    amenities: ["60,000 sq.ft clubhouse", "Zero-power-cut community"],
    images: ["apartmentFacade", "aboutLounge", "interiorGalleryWall"],
    representativeImages: true,
  }),
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = () => projects.filter((p) => p.featured);
export const locations = () =>
  [...new Set(projects.map((p) => p.location).filter((l): l is string => Boolean(l)))].sort();
export const relatedProjects = (p: Project, n = 3) =>
  [...projects.filter((x) => x.slug !== p.slug && x.type === p.type), ...projects.filter((x) => x.type !== p.type)].slice(0, n);
