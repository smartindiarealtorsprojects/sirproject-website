import type { Metadata } from "next";
import Image from "next/image";
import { LineReveal, Reveal } from "@/components/animations/Reveal";
import { AboutStory } from "@/components/sections/AboutStory";
import { FinalCta } from "@/components/sections/FinalCta";
import { LeaderSection } from "@/components/sections/LeaderSection";
import { StatsBand } from "@/components/sections/StatsBand";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhySection } from "@/components/sections/WhySection";
import { services, steps } from "@/data/site";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "About",
  description: "The vision behind Smart India Realtors — helping people find spaces that suit the lives they want to lead.",
};

export default function AboutPage() {
  return (
    <>
      <section className="grain relative isolate flex min-h-[86svh] items-end overflow-hidden bg-olive-deep text-ivory">
        <Image src={images.villaHillside.src} alt={images.villaHillside.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-olive-deep via-olive-deep/50 to-black/30" />
        <div className="container-luxe pb-20 pt-40 md:pb-28">
          <Reveal>
            <p className="eyebrow eyebrow-light">Our vision</p>
          </Reveal>
          <h1 className="display-xl mt-7 max-w-[12ch] text-ivory">
            <LineReveal lines={["Spaces that", <em key="e" className="text-amber-soft">make room for life.</em>]} />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-lg text-[17px] leading-relaxed text-beige/85">
              We believe the right place can change the shape of a day — and, over time, a life. That belief guides how we choose, present and
              talk about every property.
            </p>
          </Reveal>
        </div>
      </section>

      <StatsBand />
      <AboutStory showLink={false} />
      <LeaderSection />

      <section className="border-t border-line bg-sand/60 py-24 md:py-32">
        <div className="container-luxe">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <Reveal className="md:col-span-7">
              <p className="eyebrow">Our services</p>
              <h2 className="display-lg mt-6 max-w-[16ch]">Everything you need, <em className="text-walnut">under one roof.</em></h2>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-4 md:col-start-9">
              <p className="text-[16px] leading-relaxed text-muted">One team for search, selection, finance and paperwork — so your property journey stays simple.</p>
            </Reveal>
          </div>
          <div className="mt-16 grid border-t border-olive/20 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((sv, i) => (
              <Reveal key={sv.title} delay={(i % 3) * 0.08} className="border-b border-olive/20 py-10 sm:pr-10">
                <span className="font-display text-xl text-sage-deep">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-[1.8rem] leading-tight">{sv.title}</h3>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">{sv.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-24 md:py-32">
        <div className="container-luxe">
          <Reveal>
            <p className="eyebrow">How it works</p>
            <h2 className="display-lg mt-6 max-w-[18ch]">From first call to <em className="text-walnut">keys in hand.</em></h2>
          </Reveal>
          <ol className="mt-16 grid gap-12 md:grid-cols-4 md:gap-8">
            {steps.map((st, i) => (
              <Reveal as="li" key={st.n} delay={i * 0.1} className="border-t border-olive/30 pt-8">
                <span className="font-display text-5xl text-sage">{st.n}</span>
                <h3 className="mt-6 font-display text-[1.7rem] leading-tight">{st.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{st.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <WhySection />
      <Testimonials />
      <FinalCta />
    </>
  );
}
