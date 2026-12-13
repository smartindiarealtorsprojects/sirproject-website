import { BadgeCheck, Handshake, IndianRupee, Route } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

/** Company's own positioning — confirmed by Smart India Realtors. */
const principles = [
  { icon: BadgeCheck, title: "Verified & RERA approved", body: "Every project we recommend is legally vetted, with clear titles and RERA registration." },
  { icon: IndianRupee, title: "Zero cost to buyers", body: "Our advisory, site visits and negotiation support are completely free for home buyers." },
  { icon: Handshake, title: "Buyer-first guidance", body: "We work for you — not the builder. Honest comparisons, real market data, no pressure." },
  { icon: Route, title: "End-to-end support", body: "From shortlisting and home loans to registration and possession, we stay with you." },
];

export function WhySection() {
  return (
    <section className="relative overflow-hidden bg-olive py-24 text-ivory md:py-36">
      <div aria-hidden className="absolute -right-40 -top-40 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(135,169,107,0.35),transparent_65%)]" />
      <div className="container-luxe relative">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="eyebrow eyebrow-light">Why Smart India Realtors</p>
            <h2 className="display-lg mt-6 text-ivory">
              More than realtors — <em className="text-amber-soft">partners in every square foot.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5 md:col-start-8 md:self-end">
            <p className="text-[17px] leading-relaxed text-beige/80">
              As official channel partners of India’s most reputed builders, we bring you pre-vetted projects, transparent pricing and honest
              advice — so you buy with confidence, not confusion.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid border-t border-ivory/15 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.08}
              className="border-b border-ivory/15 py-10 sm:px-8 sm:[&:nth-child(odd)]:pl-0 lg:border-b-0 lg:border-l lg:first:border-l-0 lg:first:pl-0"
            >
              <p.icon className="size-7 text-sage" strokeWidth={1.4} aria-hidden />
              <h3 className="mt-8 font-display text-[1.7rem] leading-tight text-ivory">{p.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-beige/70">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
