import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { featuredProjects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

/** Asymmetric editorial grid of featured projects. */
export function FeaturedProjects() {
  const list = featuredProjects();
  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="container-luxe">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow">Featured projects</p>
            <h2 className="display-lg mt-4 max-w-[16ch]">Handpicked Homes from Trusted Builders</h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col items-start gap-5 md:items-end">
            <p className="max-w-sm text-[15.5px] leading-relaxed text-muted md:text-right">
              A curated selection of Hyderabad’s finest residential and investment opportunities.
            </p>
            <Link href="/properties" className="inline-flex items-center gap-2 text-[14px] font-semibold text-amber hover:text-walnut">
              View all properties <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.07} className="flex">
              <ProjectCard project={p} className="w-full" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
