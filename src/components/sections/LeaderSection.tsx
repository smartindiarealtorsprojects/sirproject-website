import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { EnquireButton } from "@/components/forms/EnquiryProvider";
import { LeafSprig } from "@/components/ui/LeafSprig";
import { leader, site } from "@/data/site";
import { images } from "@/lib/images";

/** "Meet our CEO" — portrait card with the company's leadership line. */
export function LeaderSection() {
  const img = images[leader.photo];
  const alt = leader.name ? `${leader.name}, ${leader.title} of ${site.name}` : img.alt;
  return (
    <section className="relative overflow-hidden bg-sand/60 py-20 md:py-28">
      <LeafSprig className="leaf-decor -left-10 bottom-0 w-40 rotate-[20deg] md:w-56" />
      <div className="container-luxe relative grid items-center gap-12 md:grid-cols-12 md:gap-16">
        <Reveal y={40} className="md:col-span-5">
          <div className="relative mx-auto max-w-[420px]">
            <div aria-hidden className="absolute -inset-3 -z-10 translate-x-4 translate-y-4 rounded-[28px] bg-sage/25" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-[24px] bg-sand shadow-[var(--shadow-lift)]">
              <Image src={img.src} alt={alt} fill sizes="(min-width: 768px) 420px, 90vw" className="object-cover object-top" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1c2217]/85 to-transparent px-6 pb-5 pt-16">
                {leader.name && <p className="font-display text-[1.6rem] leading-tight text-ivory">{leader.name}</p>}
                <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-amber-soft">{leader.title}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="md:col-span-7">
          <Reveal>
            <p className="eyebrow">Leadership</p>
            <h2 className="display-lg mt-4 max-w-[16ch]">{leader.name ? <>Meet {leader.name}</> : "Meet Our CEO"}</h2>
            <p className="mt-2 text-[15px] font-medium text-sage-deep">
              {leader.title}, {site.name}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            {leader.message ? (
              <blockquote className="mt-6 max-w-xl border-l-2 border-amber pl-5 font-display text-[1.35rem] leading-relaxed text-walnut-deep">“{leader.message}”</blockquote>
            ) : (
              <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-muted">
                Under his leadership, Smart India Realtors helps families and investors across Hyderabad buy with confidence — through pre-vetted
                projects, transparent pricing and honest, buyer-first advice from the first call to registration.
              </p>
            )}
          </Reveal>
          <Reveal delay={0.15} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <EnquireButton source="leader-section" className="btn btn-amber">
              Speak with our team <ArrowRight className="size-4" aria-hidden />
            </EnquireButton>
            {site.phoneHref && (
              <a href={`tel:${site.phoneHref}`} className="btn btn-outline">
                <Phone className="size-4" aria-hidden /> {site.phone}
              </a>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
