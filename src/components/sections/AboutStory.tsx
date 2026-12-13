import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { LeafSprig } from "@/components/ui/LeafSprig";
import { images } from "@/lib/images";

/** About block: large rounded image beside the company story. */
export function AboutStory({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="relative overflow-hidden bg-ivory py-20 md:py-28">
      <LeafSprig className="leaf-decor -right-8 top-6 w-36 rotate-[160deg] md:w-52" />
      <div className="container-luxe relative grid items-center gap-12 md:grid-cols-12 md:gap-14">
        <Reveal y={40} className="md:col-span-6">
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-[24px] bg-sand shadow-[var(--shadow-card)]">
            <Image src={images.farmhouseCountryside.src} alt={images.farmhouseCountryside.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            <IllustrativeTag className="absolute bottom-4 left-4 rounded-full" />
          </div>
        </Reveal>

        <div className="md:col-span-6">
          <Reveal>
            <p className="eyebrow">About Smart India Realtors</p>
            <h2 className="display-lg mt-4 max-w-[17ch]">More Than Properties, We Build Possibilities</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-6 max-w-xl space-y-4 text-[16px] leading-relaxed text-muted">
              <p>
                Smart India Realtors is a Hyderabad-based property consultancy connecting people with spaces that bring long-term value, comfort
                and a better way of living — with curated projects, transparent pricing and honest advice.
              </p>
              <p>
                We work for the buyer, not the builder: honest comparisons, no pressure, and support from shortlisting and home loans through to
                registration and possession.
              </p>
            </div>
          </Reveal>
          {showLink && (
            <Reveal delay={0.15}>
              <Link href="/about" className="btn btn-sage mt-8">
                Know More <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
