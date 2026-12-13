import { Reveal } from "@/components/animations/Reveal";
import { partners } from "@/data/site";

/** Official channel partners, set as quiet typographic wordmarks (no third-party logos). */
export function PartnersStrip() {
  return (
    <section aria-labelledby="partners-title" className="border-b border-line bg-ivory py-16 md:py-20">
      <div className="container-luxe">
        <Reveal>
          <p id="partners-title" className="eyebrow justify-center text-center md:flex">
            Official channel partners of India’s leading builders
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
            {partners.map((p) => (
              <li
                key={p}
                className="card flex min-h-20 items-center justify-center px-4 text-center font-display text-[1.15rem] leading-tight text-walnut-deep/85 transition-colors duration-500 hover:text-walnut-deep md:min-h-24 md:text-[1.35rem]"
              >
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
