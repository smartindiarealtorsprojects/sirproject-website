import {
  ArrowRight,
  BedDouble,
  Building,
  CalendarCheck,
  ChevronRight,
  Flower2,
  Leaf,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  Sun,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/animations/Reveal";
import { EnquireButton } from "@/components/forms/EnquiryProvider";
import { MapPlaceholder } from "@/components/projects/MapPlaceholder";
import { ProjectCard, splitPrice } from "@/components/projects/ProjectCard";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { LeafSprig } from "@/components/ui/LeafSprig";
import { SaveButton } from "@/components/projects/SaveButton";
import { categoryByType } from "@/data/categories";
import { COMING_SOON, getProject, labelFor, projects, relatedProjects } from "@/data/projects";
import { site } from "@/data/site";
import { images, isGenerated } from "@/lib/images";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: `${p.name}${p.location ? ` — ${p.location}` : ""}`, description: p.overview ?? p.tagline };
}

/** Picks a fitting icon for an amenity/highlight label. */
function iconFor(label: string): LucideIcon {
  const l = label.toLowerCase();
  if (/club/.test(l)) return Building;
  if (/pool|lake|water/.test(l)) return Waves;
  if (/garden|podium/.test(l)) return Flower2;
  if (/green|cover/.test(l)) return Leaf;
  if (/deck|sun/.test(l)) return Sun;
  if (/power/.test(l)) return Zap;
  if (/gated|secur|rera|hmda|approved/.test(l)) return ShieldCheck;
  return Sparkles;
}


export default async function ProjectPage({ params }: { params: Params }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const cat = categoryByType(p.type);
  const related = relatedProjects(p, 3);
  const configShort = p.bhk?.length ? `${p.bhk.join(" & ")} BHK` : p.configurations[0] ?? null;
  // Merge amenities + highlights, dropping any label already contained in a longer one.
  const merged = [...new Set([...p.amenities, ...p.highlights])];
  const amenityList = merged.filter((x) => !merged.some((y) => y !== x && y.toLowerCase().includes(x.toLowerCase())));

  const keySpecs = [
    { icon: BedDouble, label: configShort },
    { icon: Ruler, label: p.size },
    { icon: CalendarCheck, label: p.availability ? labelFor.availability(p.availability) : null },
  ].filter((q): q is { icon: LucideIcon; label: string } => !!q.label);
  const heroImg = images[p.images[0]];
  const gallery = [...p.images.slice(1), ...p.images.slice(0, 1)].slice(0, 3);
  const price = splitPrice(p.price);

  return (
    <>
      {/* ---------- Hero: image flush left, key facts right ---------- */}
      <section className="relative overflow-hidden bg-ivory pt-[64px] md:pt-[72px]">
        <LeafSprig className="leaf-decor -right-8 top-16 w-36 rotate-[200deg] blur-[1px] md:w-48" />
        <div className="grid lg:grid-cols-12">
          <div className="relative min-h-[320px] lg:col-span-7 lg:min-h-[560px]">
            <Image src={heroImg.src} alt={heroImg.alt} fill priority sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            <div className="absolute left-4 top-4 flex gap-2 md:left-6 md:top-6">
              {p.builder && <span className="rounded-full bg-cream/95 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-walnut-deep">{p.builder}</span>}
            </div>
            <SaveButton slug={p.slug} name={p.name} className="absolute right-4 top-4 md:right-6 md:top-6" />
            {p.representativeImages && (
              <span className="absolute bottom-4 left-4 rounded-full bg-black/45 px-3 py-1 text-[10.5px] font-medium text-white backdrop-blur md:left-6">Representative image</span>
            )}
          </div>

          <div className="flex items-center px-5 py-12 md:px-10 lg:col-span-5 lg:px-14 lg:py-16">
            <div>
              <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-[12.5px] text-muted">
                <Link href="/properties" className="hover:text-walnut-deep">Properties</Link>
                <ChevronRight className="size-3.5" aria-hidden />
                <Link href={`/properties?type=${p.type}`} className="hover:text-walnut-deep">{cat.shortTitle}</Link>
              </nav>
              <p className="eyebrow">{p.featured ? "Featured project" : cat.title}</p>
              <span aria-hidden className="mt-3 block h-[2px] w-14 rounded-full bg-amber" />
              <h1 className="mt-5 text-[clamp(2.5rem,4.4vw,4rem)] leading-[1.05]">{p.name}</h1>
              <p className="mt-4 flex items-center gap-2 text-[15.5px] text-walnut-deep">
                <MapPin className="size-[18px] text-walnut" strokeWidth={1.6} aria-hidden />
                {p.location ? `${p.location}${p.location.includes("Hyderabad") ? ", Telangana" : ""}` : "Location to be announced"}
              </p>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-walnut-deep/85">{p.tagline}</p>
              <p className="mt-7 font-display text-[clamp(1.9rem,3vw,2.5rem)] font-medium text-amber">
                {price.from && <span className="mr-2 text-[0.8em]">From</span>}
                {price.amount}
                {price.star && <span className="align-top text-[0.6em]">*</span>}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <EnquireButton projectSlug={p.slug} source="project-hero" className="btn btn-amber">
                  Enquire About This Project <ArrowRight className="size-4" aria-hidden />
                </EnquireButton>
                {site.phoneHref && (
                  <a href={`tel:${site.phoneHref}`} className="inline-flex min-h-12 items-center gap-3 px-2 text-[14px] font-semibold text-walnut-deep hover:text-walnut">
                    <span className="grid size-10 place-items-center rounded-full border border-walnut/40">
                      <Phone className="size-4" aria-hidden />
                    </span>
                    Call us
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Overview + key specifications ---------- */}
      <section id="overview" className="scroll-mt-24 bg-ivory py-14 md:py-16">
        <div className="container-luxe grid gap-10 lg:grid-cols-12 lg:gap-0">
          <Reveal className="lg:col-span-3 lg:border-r lg:border-line lg:pr-10">
            <p className="eyebrow">Project overview</p>
            <h2 className="mt-4 text-[clamp(1.9rem,2.8vw,2.5rem)] leading-[1.12]">{cat.title === "Residential Plots" ? "Open Plots, Clear Titles" : `${cat.shortTitle === "Commercial" ? "Spaces" : "Homes"} Designed for Living`}</h2>
            <span aria-hidden className="mt-5 block h-[2px] w-14 rounded-full bg-amber" />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:px-10">
            <p className="text-[15.5px] leading-relaxed text-walnut-deep/85">{p.overview ?? `${COMING_SOON}. A full overview of this project will be published shortly.`}</p>
            {p.configurations.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.configurations.map((c) => (
                  <li key={c} className="rounded-full border border-walnut/20 bg-cream px-3.5 py-1.5 text-[13px] font-medium text-walnut-deep">{c}</li>
                ))}
              </ul>
            )}
          </Reveal>
          <Reveal delay={0.14} className="lg:col-span-4 lg:border-l lg:border-line lg:pl-10">
            <p className="eyebrow">Key specifications</p>
            <ul className="mt-5 grid grid-cols-3 divide-x divide-line">
              {keySpecs.map((q) => (
                <li key={q.label} className="flex flex-col items-center gap-3 px-2 text-center">
                  <q.icon className="size-8 text-walnut" strokeWidth={1.2} aria-hidden />
                  <span className="text-[14px] font-medium leading-snug text-walnut-deep">{q.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------- Gallery ---------- */}
      <section aria-label="Gallery" className="bg-ivory pb-8">
        <div className="container-luxe grid gap-4 sm:grid-cols-3">
          {gallery.map((k, i) => {
            const g = images[k];
            return (
              <Reveal key={k + i} delay={i * 0.06} className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-sand shadow-[var(--shadow-card)]">
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-luxe)] hover:scale-[1.05]" />
                {isGenerated(g) && <IllustrativeTag className="absolute bottom-2.5 left-2.5 rounded-full !text-[8.5px]" />}
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ---------- Amenities strip ---------- */}
      <section id="amenities" className="scroll-mt-24 bg-ivory py-8">
        <div className="container-luxe">
          <Reveal className="flex flex-col gap-6 rounded-[20px] border border-line bg-cream/70 px-6 py-7 md:flex-row md:items-center md:px-10">
            <p className="text-[13px] font-semibold uppercase tracking-[0.3em] text-walnut-deep md:w-40 md:shrink-0 md:border-r md:border-line">Amenities</p>
            {amenityList.length ? (
              <ul className="grid flex-1 grid-cols-2 gap-6 sm:grid-cols-3 lg:flex lg:justify-around lg:gap-0">
                {amenityList.slice(0, 6).map((a, i) => {
                  const Icon = iconFor(a);
                  return (
                    <li key={a} className={`flex flex-col items-center gap-2.5 px-4 text-center text-[14px] leading-snug text-walnut-deep lg:flex-1 ${i > 0 ? "lg:border-l lg:border-line" : ""}`}>
                      <Icon className="size-8 text-walnut" strokeWidth={1.2} aria-hidden />
                      {a}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-muted">{COMING_SOON}</p>
            )}
          </Reveal>
        </div>
      </section>

      {/* ---------- Specifications + location ---------- */}
      <section id="specifications" className="scroll-mt-24 bg-ivory py-10">
        <div className="container-luxe grid gap-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="display-md">Specifications</h2>
            <dl className="card mt-5 divide-y divide-line">
              {p.specs.map((sp) => (
                <div key={sp.label} className="grid grid-cols-2 gap-4 px-5 py-3.5 text-[15px]">
                  <dt className="text-muted">{sp.label}</dt>
                  <dd className={sp.value ? "font-medium text-walnut-deep" : "italic text-muted/80"}>{sp.value ?? COMING_SOON}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.08} id="location" className="scroll-mt-24">
            <h2 className="display-md">Location</h2>
            <div className="mt-5">
              <MapPlaceholder label={p.location} />
            </div>
          </Reveal>
        </div>
        <p className="container-luxe mt-6 text-[12.5px] leading-relaxed text-muted">
          *Indicative starting price, subject to change.
          {p.representativeImages && " Photos are representative, not of the actual project."}
          {!p.rera && " TS-RERA registration details available on request."}
        </p>
      </section>

      {/* ---------- Enquiry band ---------- */}
      <section className="relative overflow-hidden bg-ivory pb-16 pt-6 md:pb-20">
        <LeafSprig className="leaf-decor -bottom-6 -left-6 w-40 rotate-[-20deg] blur-[1.5px] md:w-56" />
        <div className="container-luxe relative">
          <Reveal className="flex flex-col gap-6 rounded-[24px] bg-gradient-to-r from-sand to-amber-soft/70 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-12">
            <div className="md:max-w-xl">
              <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] leading-tight">Interested in {p.name}?</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-walnut-deep/85">
                Share your details and our real estate expert will get in touch with you with the best available options.
              </p>
            </div>
            <div className="md:border-l md:border-amber/50 md:pl-12">
              <EnquireButton projectSlug={p.slug} source="project-band" className="btn btn-amber w-full md:w-auto">
                Enquire Now <ArrowRight className="size-4" aria-hidden />
              </EnquireButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Related ---------- */}
      <section className="bg-sand/50 py-16 md:py-24">
        <div className="container-luxe">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <Reveal>
              <p className="eyebrow">You may also like</p>
              <h2 className="display-lg mt-3">Related Properties</h2>
            </Reveal>
            <Link href="/properties" className="inline-flex items-center gap-2 text-[14px] font-semibold text-amber hover:text-walnut">
              View all properties <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 0.08} className="flex">
                <ProjectCard project={r} className="w-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory/95 p-3 backdrop-blur lg:hidden">
        <EnquireButton projectSlug={p.slug} source="project-mobile-bar" className="btn btn-amber w-full">
          Enquire about this project
        </EnquireButton>
      </div>
      <div className="h-20 lg:hidden" aria-hidden />
    </>
  );
}
