import type { Metadata } from "next";
import { ArrowRight, ChartNoAxesColumnIncreasing, Headset, Leaf, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { LineReveal, Reveal } from "@/components/animations/Reveal";
import { EnquireButton } from "@/components/forms/EnquiryProvider";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { LeafSprig } from "@/components/ui/LeafSprig";
import { images, isGenerated } from "@/lib/images";
import { PropertyDiscovery } from "@/components/properties/PropertyDiscovery";
import { defaultFilters, type Filters } from "@/lib/filters";
import { categories } from "@/data/categories";
import { availabilityOptions, budgetBands, locations } from "@/data/projects";

export const metadata: Metadata = {
  title: "Explore Properties",
  description: "Browse plots, farmhouses, villas and apartments by location, budget, configuration and availability.",
};

type SP = Promise<Record<string, string | string[] | undefined>>;

function parse(sp: Record<string, string | string[] | undefined>): Filters {
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const type = one("type");
  const budget = one("budget");
  const availability = one("availability");
  const config = one("config");
  const location = one("location");
  return {
    type: categories.some((c) => c.type === type) ? (type as Filters["type"]) : defaultFilters.type,
    budget: budgetBands.some((b) => b.value === budget) ? (budget as Filters["budget"]) : "all",
    availability: availabilityOptions.some((a) => a.value === availability) ? (availability as Filters["availability"]) : "all",
    config: ["2", "3", "4"].includes(config ?? "") ? (config as Filters["config"]) : "all",
    location: location && locations().includes(location) ? location : "all",
  };
}

export default async function PropertiesPage({ searchParams }: { searchParams: SP }) {
  const initial = parse(await searchParams);
  const arch = images.farmhouseCountryside;
  const banner = images.villaGardenPool;
  return (
    <>
      {/* Header with arched window image */}
      <section className="relative overflow-hidden bg-ivory pb-8 pt-28 md:pb-10 md:pt-36">
        <LeafSprig className="leaf-decor -left-10 top-16 w-40 rotate-[30deg] blur-[1.5px] md:w-52" />
        <div className="container-luxe relative grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <Reveal>
              <p className="eyebrow eyebrow-rule">Our properties</p>
            </Reveal>
            <h1 className="display-xl mt-4 !text-[clamp(2.6rem,5.4vw,4.6rem)]">
              <LineReveal lines={[<>Explore Our <em key="e" className="italic text-amber">Properties</em></>]} />
            </h1>
            <Reveal delay={0.15}>
              <p className="mt-4 max-w-xl text-[16.5px] leading-relaxed text-walnut-deep/85">
                Discover a curated selection of plots, villas, farmhouses, apartments and commercial spaces designed for modern living and long-term value.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative hidden md:col-span-3 md:col-start-10 md:block">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[250px] overflow-hidden rounded-t-full border-[10px] border-cream bg-sand shadow-[var(--shadow-lift)]">
              <Image src={arch.src} alt={arch.alt} fill sizes="250px" className="object-cover" />
            </div>
            {isGenerated(arch) && <IllustrativeTag className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full !text-[8.5px]" />}
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory pb-20 md:pb-24">
        <div className="container-luxe">
          <PropertyDiscovery key={JSON.stringify(initial)} initial={initial} />

          {/* Guidance banner */}
          <Reveal className="mt-16">
            <div className="relative isolate overflow-hidden rounded-[24px] bg-olive shadow-[var(--shadow-lift)]">
              <Image src={banner.src} alt="" fill sizes="(min-width: 1024px) 1320px, 100vw" className="-z-10 object-cover" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-olive/95 via-olive/80 to-olive/30 md:bg-gradient-to-r md:from-transparent md:via-olive/75 md:to-olive/95" />
              <div className="px-6 py-12 md:ml-auto md:w-1/2 md:px-12 md:py-14">
                <p className="eyebrow eyebrow-light">Not sure which property fits you?</p>
                <h2 className="display-md mt-3 text-ivory">Let’s Find Your Perfect Space</h2>
                <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-beige/90">
                  Tell us your requirements and our property experts will help you with the best options.
                </p>
                <EnquireButton source="properties-banner" className="btn btn-amber mt-7">
                  Get Expert Guidance <ArrowRight className="size-4" aria-hidden />
                </EnquireButton>
              </div>
            </div>
          </Reveal>

          {/* Promise strip */}
          <ul className="mt-14 grid grid-cols-2 gap-y-10 md:grid-cols-4">
            {promises.map((x, i) => (
              <li key={x.title} className={`flex flex-col items-center px-3 text-center ${i % 2 ? "border-l border-walnut/15" : ""} ${i === 2 ? "md:border-l md:border-walnut/15" : ""}`}>
                <x.icon className="size-9 text-walnut" strokeWidth={1.2} aria-hidden />
                <p className="mt-3 text-[16.5px] font-semibold text-walnut-deep">{x.title}</p>
                <p className="mt-0.5 text-[14px] text-muted">{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

const promises = [
  { icon: Leaf, title: "Curated Properties", text: "Handpicked for value and lifestyle" },
  { icon: ShieldCheck, title: "Transparent Process", text: "Clear, simple and reliable" },
  { icon: ChartNoAxesColumnIncreasing, title: "Investment Focus", text: "Spaces chosen for long-term value" },
  { icon: Headset, title: "Dedicated Support", text: "Guidance at every step" },
];
