import { ArrowRight, BriefcaseBusiness, Building2, House, LandPlot, Trees, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { LeafSprig } from "@/components/ui/LeafSprig";
import { categories, type PropertyType } from "@/data/categories";
import { images, isGenerated } from "@/lib/images";

export const categoryIcons: Record<PropertyType, LucideIcon> = {
  plots: LandPlot,
  farmhouses: Trees,
  villas: House,
  apartments: Building2,
  commercial: BriefcaseBusiness,
};

/** "Property types for every lifestyle" — image cards on desktop, icon tiles on mobile. */
export function CategoryShowcase() {
  return (
    <section id="categories" className="relative scroll-mt-20 overflow-hidden bg-ivory pb-20 pt-6 md:pb-28 md:pt-4">
      <LeafSprig className="leaf-decor -right-8 bottom-6 w-44 rotate-[200deg] blur-[1.5px] md:w-60" />
      <div className="container-luxe relative">
        <Reveal className="text-center">
          <p className="eyebrow eyebrow-rule eyebrow-rule-both justify-center">Explore by category</p>
          <h2 className="display-lg mx-auto mt-4">Property Types for Every Lifestyle</h2>
        </Reveal>

        {/* Mobile: compact icon tiles */}
        <div className="mt-10 grid grid-cols-2 gap-3 md:hidden">
          {categories.map((c, i) => {
            const Icon = categoryIcons[c.type];
            return (
              <Link
                key={c.type}
                href={`/properties?type=${c.type}`}
                className={`card flex flex-col items-center justify-center gap-3 px-3 py-7 text-center ${i === categories.length - 1 && categories.length % 2 ? "col-span-2" : ""}`}
              >
                <Icon className="size-8 text-walnut" strokeWidth={1.3} aria-hidden />
                <span className="text-[15px] font-semibold text-walnut-deep">{c.shortTitle}</span>
              </Link>
            );
          })}
        </div>

        {/* Tablet & desktop: image cards */}
        <div className="mt-12 hidden gap-5 md:grid md:grid-cols-3 lg:grid-cols-5">
          {categories.map((c, i) => {
            const img = images[c.image];
            const Icon = categoryIcons[c.type];
            return (
              <Reveal key={c.type} delay={i * 0.07}>
                <Link href={`/properties?type=${c.type}`} className="card card-hover group flex h-full flex-col" aria-label={`Explore ${c.title}`}>
                  <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 1024px) 20vw, 33vw"
                      className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-luxe)] group-hover:scale-[1.07]"
                    />
                    {isGenerated(img) && <IllustrativeTag className="absolute bottom-2.5 left-2.5 rounded-full !text-[8.5px]" />}
                  </div>
                  <div className="flex flex-1 items-center gap-3 p-4">
                    <Icon className="size-8 shrink-0 text-walnut" strokeWidth={1.2} aria-hidden />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-sans text-[15px] font-semibold leading-snug tracking-normal text-walnut-deep">{c.title}</h3>
                      <p className="mt-0.5 text-[12.5px] leading-snug text-muted">{c.blurb}</p>
                    </div>
                    <span className="arrow-chip size-8">
                      <ArrowRight className="size-4" aria-hidden />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
