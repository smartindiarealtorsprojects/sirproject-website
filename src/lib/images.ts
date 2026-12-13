/**
 * Central image manifest.
 * --------------------------------------------------------------
 * Every photo on the site is referenced by key from here, so the
 * temporary imagery can be swapped for real project photography
 * by replacing files in /public/images and editing this list.
 *
 * TEMPORARY imagery: all photos are from Unsplash (unsplash.com),
 * free for commercial use under the Unsplash License. `source` keeps
 * the original photo id for attribution / audit.
 *
 * GENERATED imagery (`generated: true`): AI-generated concept visuals
 * from the Smart India Realtors asset pack (see design/asset-pack-README.md).
 * They are illustrative only — always shown with an "Illustrative image"
 * label, and never attached to a named real project.
 */
export type ImageAsset = {
  src: string;
  alt: string;
  source: string;
  generated?: boolean;
};

const ASSET_PACK = "Smart India Realtors asset pack (AI-generated, illustrative)";

const unsplash = (id: string) => `https://unsplash.com/photos/${id}`;

export const images = {
  // Brand
  logoFull: { src: "/brand/sir-logo-full.png", alt: "Smart India Realtors — Homes & Projects", source: "Official logo" },
  logoFullDark: { src: "/brand/sir-logo-full-dark.png", alt: "Smart India Realtors — Homes & Projects", source: "Official logo, colour variant for light backgrounds" },
  logoMark: { src: "/brand/sir-logo-mark.png", alt: "Smart India Realtors", source: "Official logo" },

  // Asset pack — generated, illustrative
  heroVillaGoldenHour: { src: "/images/hero/hero-villa-golden-hour.png", alt: "Illustrative modern villa with a pool at golden hour, framed by tropical trees", source: ASSET_PACK, generated: true },
  plotsCommunity: { src: "/images/plots/illustrative-plotted-community.png", alt: "Illustrative plotted community with winding roads and green plots at sunset", source: ASSET_PACK, generated: true },
  villaModernLuxury: { src: "/images/villas/modern-luxury-villa.png", alt: "Illustrative modern luxury villa with timber and stone, lit at dusk", source: ASSET_PACK, generated: true },
  farmhouseCountryside: { src: "/images/farmhouses/countryside-farmhouse.png", alt: "Illustrative countryside farmhouse with a veranda, lawn and pool at sunset", source: ASSET_PACK, generated: true },

  // Hero
  heroDuskVilla: { src: "/images/hero/hero-dusk-villa.jpg", alt: "Modern home glowing at dusk beneath a mature tree", source: unsplash("photo-1600585154340-be6161a56a0c") },

  // Plots
  plotsGoldenField: { src: "/images/plots/plots-golden-field.jpg", alt: "Open land at golden hour with the sun setting over the horizon", source: unsplash("photo-1500382017468-9049fed747ef") },
  plotsGreenValley: { src: "/images/plots/plots-green-valley.jpg", alt: "Rolling green valley under a dramatic evening sky", source: unsplash("photo-1472214103451-9374bd1c798e") },

  // Farmhouses
  farmhouseCourtyardPool: { src: "/images/farmhouses/farmhouse-courtyard-pool.jpg", alt: "Arched courtyard farmhouse with a pool, lit at night", source: unsplash("photo-1416331108676-a22ccb276e35") },
  farmhouseGoldenFarm: { src: "/images/farmhouses/farmhouse-golden-farm.jpg", alt: "Farm barn and golden fields at sunrise", source: unsplash("photo-1500076656116-558758c991c1") },
  farmhouseTropical: { src: "/images/farmhouses/farmhouse-tropical.jpg", alt: "White farmhouse with palms, gardens and a pool", source: unsplash("photo-1564013799919-ab600027ffc6") },
  farmhouseWoodland: { src: "/images/farmhouses/farmhouse-woodland.jpg", alt: "Weekend home set among tall trees", source: unsplash("photo-1449844908441-8829872d2607") },

  // Villas
  villaWalnutFacade: { src: "/images/villas/villa-walnut-facade.jpg", alt: "Contemporary villa entrance clad in warm walnut timber", source: unsplash("photo-1628744448840-55bdb2497bd4") },
  villaModernInfinity: { src: "/images/villas/villa-modern-infinity.jpg", alt: "Modern villa with an infinity pool and lawn", source: unsplash("photo-1580587771525-78b9dba3b914") },
  villaPoolTerrace: { src: "/images/villas/villa-pool-terrace.jpg", alt: "White villa with a pool terrace and timber soffits", source: unsplash("photo-1613490493576-7fde63acd811") },
  villaWhiteCourtyard: { src: "/images/villas/villa-white-courtyard.jpg", alt: "White villa with pool and loungers under a blue sky", source: unsplash("photo-1600596542815-ffad4c1539a9") },
  villaHillside: { src: "/images/villas/villa-hillside.jpg", alt: "Villa of timber and dark metal set into a landscaped slope", source: unsplash("photo-1600566753190-17f0baa2a6c3") },
  villaGardenPool: { src: "/images/villas/villa-garden-pool.jpg", alt: "Garden villa with a turquoise pool at golden hour", source: unsplash("photo-1512917774080-9991f1c4c750") },

  // Apartments
  apartmentTowerSky: { src: "/images/apartments/apartment-tower-sky.jpg", alt: "Apartment tower with balconies against a clear sky", source: unsplash("photo-1545324418-cc1a3fa10c00") },
  apartmentFacade: { src: "/images/apartments/apartment-facade.jpg", alt: "Residential building with rhythmic balconies", source: unsplash("photo-1460317442991-0ec209397118") },
  interiorLivingGreen: { src: "/images/apartments/interior-living-green.jpg", alt: "Calm living room with plants and natural light", source: unsplash("photo-1502672260266-1c1ef2d93688") },
  interiorOpenPlan: { src: "/images/apartments/interior-open-plan.jpg", alt: "Open-plan living and dining room with large windows", source: unsplash("photo-1560448204-e02f11c3d0e2") },
  interiorWalnutLounge: { src: "/images/apartments/interior-walnut-lounge.jpg", alt: "Lounge with walnut wall panelling and soft seating", source: unsplash("photo-1600607687939-ce8a6c25118c") },
  interiorGalleryWall: { src: "/images/apartments/interior-gallery-wall.jpg", alt: "Bright living room with a gallery wall and leather sofa", source: unsplash("photo-1600210492486-724fe5c67fb0") },

  // Commercial
  commercialGlassTowers: { src: "/images/commercial/commercial-glass-towers.jpg", alt: "Glass office towers rising against the sky", source: unsplash("photo-1486406146926-c627a92ad1ab") },
  commercialOfficeLoft: { src: "/images/commercial/commercial-office-loft.jpg", alt: "Bright office space with floor-to-ceiling windows", source: unsplash("photo-1497366811353-6870744d04b2") },

  // Team
  ceoPortrait: { src: "/images/team/ceo-portrait.jpg", alt: "Prashanth Davidson, Founder & CEO of Smart India Realtors", source: "Supplied by Smart India Realtors" },

  // About
  aboutLounge: { src: "/images/about/about-lounge.jpg", alt: "Minimal interior corner with a mustard armchair", source: unsplash("photo-1586023492125-27b2c045efd7") },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;

/** True for AI-generated concept imagery that must carry an "Illustrative image" label. */
export const isGenerated = (img: ImageAsset) => img.generated === true;
