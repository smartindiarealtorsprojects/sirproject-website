import { Quote } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { stats, testimonials } from "@/data/site";

export function Testimonials() {
  const families = stats.find((s) => s.label === "Happy families");
  const [lead, ...rest] = testimonials;
  return (
    <section className="bg-ivory py-24 md:py-36">
      <div className="container-luxe">
        <Reveal>
          <p className="eyebrow">Testimonials</p>
          <h2 className="display-lg mt-6 max-w-[16ch]">
            Stories from {families ? `${families.value.toLocaleString("en-IN")}${families.suffix}` : "our"} <em className="text-walnut">happy families.</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-12">
          <Reveal as="article" className="relative border-t border-olive/30 pt-10 lg:col-span-7">
            <Quote className="size-10 text-sage" strokeWidth={1.2} aria-hidden />
            <blockquote className="mt-6 font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.25] text-walnut-deep">“{lead.quote}”</blockquote>
            <footer className="mt-8">
              <p className="font-semibold text-ink">{lead.name}</p>
              <p className="text-[14px] text-muted">{lead.detail}</p>
            </footer>
          </Reveal>
          <div className="grid gap-10 lg:col-span-5">
            {rest.map((t, i) => (
              <Reveal as="article" key={t.name} delay={0.1 + i * 0.1} className="border-t border-olive/30 pt-8">
                <blockquote className="font-display text-[1.35rem] leading-[1.35] text-walnut-deep">“{t.quote}”</blockquote>
                <footer className="mt-5">
                  <p className="font-semibold text-ink">{t.name}</p>
                  <p className="text-[14px] text-muted">{t.detail}</p>
                </footer>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
