"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/data/site";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, value, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {n.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function StatsBand() {
  return (
    <section aria-label="Smart India Realtors in numbers" className="border-b border-ivory/10 bg-olive-deep text-ivory">
      <dl className="container-luxe grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`py-10 md:py-14 ${i % 2 === 1 ? "border-l border-ivory/10 pl-6 md:pl-10" : ""} ${i >= 2 ? "border-t border-ivory/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-10" : ""}`}
          >
            <dd className="font-display text-[clamp(2.6rem,5vw,4.5rem)] leading-none text-amber-soft">
              <Counter value={s.value} suffix={s.suffix} />
            </dd>
            <dt className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-beige/65">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
