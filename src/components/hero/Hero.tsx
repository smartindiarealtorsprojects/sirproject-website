"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Headset, Layers, Leaf, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { LeafSprig } from "@/components/ui/LeafSprig";
import { images, isGenerated } from "@/lib/images";

const EASE = [0.22, 1, 0.36, 1] as const;

const features = [
  { icon: Leaf, label: "Prime Locations" },
  { icon: Layers, label: "Diverse Options" },
  { icon: ShieldCheck, label: "Trusted Guidance" },
  { icon: Headset, label: "End-to-End Support" },
];

/** Light, warm hero: copy on cream at left, golden-hour villa melting in from the right. */
export function Hero() {
  const reduce = useReducedMotion();
  const img = images.heroVillaGoldenHour;

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease: EASE },
  });

  return (
    <section className="relative isolate overflow-hidden bg-ivory">
      {/* Image — full width on mobile (top), right ~64% on desktop */}
      <div className="relative h-[54svh] min-h-[340px] w-full md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[64%]">
        <motion.div className="absolute inset-0" initial={{ scale: reduce ? 1 : 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: EASE }}>
          <Image src={img.src} alt={img.alt} fill priority sizes="(min-width: 768px) 64vw, 100vw" className="object-cover object-[60%_center]" />
        </motion.div>
        {/* Melt into the cream page */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ivory via-ivory/70 to-transparent md:h-1/3" />
        <div aria-hidden className="absolute inset-y-0 left-0 hidden w-[45%] bg-gradient-to-r from-ivory via-ivory/75 to-transparent md:block" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ivory/80 to-transparent md:h-36 md:from-ivory/70" />
        {isGenerated(img) && <IllustrativeTag className="absolute bottom-[22%] right-4 md:bottom-[18%] md:right-8" />}
      </div>

      {/* Soft foliage in the corners */}
      <LeafSprig className="leaf-decor -left-12 top-10 hidden w-56 rotate-[25deg] blur-[2px] md:block" />
      <LeafSprig className="leaf-decor -bottom-10 -left-8 w-40 rotate-[-15deg] blur-[1.5px] md:w-52" />

      <div className="container-luxe relative -mt-24 pb-14 md:mt-0 md:flex md:min-h-[100svh] md:items-center md:pb-16 md:pt-32">
        <div className="max-w-[34rem]">
          <motion.p className="eyebrow eyebrow-rule" {...rise(0.3)}>
            Real estate for a better tomorrow
          </motion.p>
          <h1 className="mt-5 text-[clamp(2.9rem,6vw,5.6rem)] font-medium leading-[1.02] tracking-[-0.02em] text-walnut-deep">
            {["Find a place.", "Discover a"].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span className="block" initial={{ y: reduce ? 0 : "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.45 + i * 0.12, ease: EASE }}>
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-[0.14em]">
              <motion.em className="block italic text-amber" initial={{ y: reduce ? 0 : "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.69, ease: EASE }}>
                possibility.
              </motion.em>
            </span>
          </h1>

          <motion.p className="mt-5 max-w-[27rem] text-[17.5px] leading-relaxed text-walnut-deep/85" {...rise(0.95)}>
            Explore thoughtfully selected properties designed around the way you want to live.
          </motion.p>

          <motion.div className="mt-8 flex flex-col gap-3 sm:flex-row" {...rise(1.1)}>
            <Link href="/properties" className="btn btn-amber">
              Explore Properties <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/about" className="btn btn-outline">
              Our Vision
            </Link>
          </motion.div>

          <motion.ul className="mt-11 grid grid-cols-2 gap-y-6 sm:grid-cols-4" {...rise(1.3)}>
            {features.map((f, i) => (
              <li key={f.label} className={`flex flex-col items-center gap-2.5 px-2 text-center ${i % 2 ? "border-l border-walnut/15" : ""} ${i === 2 ? "sm:border-l sm:border-walnut/15" : ""}`}>
                <f.icon className="size-7 text-walnut" strokeWidth={1.3} aria-hidden />
                <span className="text-[13px] font-medium leading-tight text-walnut-deep">{f.label}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
