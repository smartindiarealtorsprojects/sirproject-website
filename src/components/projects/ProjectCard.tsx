import { ArrowRight, BedDouble, MapPin, Ruler } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EnquireButton } from "@/components/forms/EnquiryProvider";
import { categoryByType } from "@/data/categories";
import { COMING_SOON, type Project } from "@/data/projects";
import { images } from "@/lib/images";
import { cn } from "@/lib/cn";
import { SaveButton } from "./SaveButton";

type Props = {
  project: Project;
  aspect?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
};

/** "₹4.2 Cr onwards" → From ₹4.2 Cr*; other formats are shown exactly as given. */
export function splitPrice(price: string | null) {
  if (!price) return { from: false, amount: "Price on request", star: false };
  const m = price.match(/^(.*?)\s+onwards$/i);
  return m ? { from: true, amount: m[1], star: true } : { from: false, amount: price, star: true };
}

export function ProjectCard({ project: p, aspect = "aspect-[16/10]", sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw", className, priority }: Props) {
  const img = images[p.images[0]];
  const cat = categoryByType(p.type);
  const configShort = p.bhk?.length ? `${p.bhk.join(" & ")} BHK` : p.configurations[0] ?? COMING_SOON;
  const price = splitPrice(p.price);

  return (
    <article className={cn("card card-hover group relative flex flex-col", className)}>
      <div className={cn("relative overflow-hidden bg-sand", aspect)}>
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-luxe)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/25 to-transparent" />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-cream/95 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-walnut-deep">
          {cat.shortTitle}
        </span>
        <SaveButton slug={p.slug} name={p.name} className="absolute right-3 top-3 z-10" />
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <h3 className="text-[1.4rem] leading-snug">
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:content-[''] hover:text-walnut">
            {p.name}
          </Link>
        </h3>
        <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-[13.5px] text-walnut-deep/85">
          <MapPin className="size-4 shrink-0 text-walnut" strokeWidth={1.6} aria-hidden />
          {p.location ?? "Location to be announced"}
          {p.builder && <span className="text-muted">· {p.builder}</span>}
        </p>

        <div className="mb-4 mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-walnut-deep/85">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="size-4 text-walnut" strokeWidth={1.5} aria-hidden /> {configShort}
          </span>
          {p.size && (
            <span className="inline-flex items-center gap-1.5">
              <Ruler className="size-4 text-walnut" strokeWidth={1.5} aria-hidden /> {p.size}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3">
          <p className="text-[14px] text-walnut-deep">
            {price.from && <span className="mr-1">From</span>}
            <span className="text-[18px] font-bold">{price.amount}</span>
            {price.star && <span className="text-amber">*</span>}
          </p>
          <EnquireButton projectSlug={p.slug} source="project-card" className="btn btn-amber btn-sm relative z-10 shrink-0">
            Enquire Now <ArrowRight className="size-3.5" aria-hidden />
          </EnquireButton>
        </div>
      </div>
    </article>
  );
}
