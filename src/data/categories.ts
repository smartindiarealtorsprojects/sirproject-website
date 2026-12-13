import type { ImageKey } from "@/lib/images";

export type PropertyType = "plots" | "farmhouses" | "villas" | "apartments" | "commercial";

export type Category = {
  type: PropertyType;
  title: string;
  shortTitle: string;
  index: string;
  description: string;
  /** Short line for category cards. */
  blurb: string;
  image: ImageKey;
};

export const categories: Category[] = [
  {
    type: "plots",
    title: "Residential Plots",
    shortTitle: "Plots",
    index: "01",
    description: "HMDA & RERA-approved open plots in high-growth corridors with clear titles — the freedom to build at your own pace.",
    blurb: "Build your dream home in well-planned communities.",
    image: "plotsCommunity",
  },
  {
    type: "farmhouses",
    title: "Farmhouses",
    shortTitle: "Farmhouses",
    index: "02",
    description: "Room to breathe beyond the city. Green acres, slower mornings and weekends that feel like a retreat.",
    blurb: "A peaceful retreat closer to nature.",
    image: "farmhouseCountryside",
  },
  {
    type: "villas",
    title: "Luxury Villas",
    shortTitle: "Villas",
    index: "03",
    description: "Independent homes with private gardens, generous light and the quiet of a gated community.",
    blurb: "Elegant homes for a premium lifestyle.",
    image: "villaModernLuxury",
  },
  {
    type: "apartments",
    title: "Apartments / BHK",
    shortTitle: "Apartments",
    index: "04",
    description: "Well-planned 2, 3 and 4 BHK residences, close to the places that make everyday life easy.",
    blurb: "Modern living with comfort and convenience.",
    image: "interiorWalnutLounge",
  },
  {
    type: "commercial",
    title: "Commercial Spaces",
    shortTitle: "Commercial",
    index: "05",
    description: "Offices, retail spaces and pre-leased assets with strong rental yields for investors.",
    blurb: "Offices, retail and pre-leased assets for investors.",
    image: "commercialGlassTowers",
  },
];

export const categoryByType = (type: PropertyType) => categories.find((c) => c.type === type)!;
