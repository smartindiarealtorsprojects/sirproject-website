"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { images, type ImageKey } from "@/lib/images";
import { cn } from "@/lib/cn";

/** Framed gallery: large rounded main image with crossfade, swipe, keys and a thumbnail row. */
export function ProjectGallery({ keys, title, badge, action }: { keys: ImageKey[]; title: string; badge?: React.ReactNode; action?: React.ReactNode }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const n = keys.length;
  const go = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input, textarea, select, [role=dialog]")) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const img = images[keys[i]];

  return (
    <section aria-roledescription="carousel" aria-label={`${title} gallery`}>
      <div className="relative isolate aspect-[4/3] overflow-hidden rounded-[22px] bg-olive-deep shadow-[var(--shadow-card)] md:aspect-[16/11]">
        <AnimatePresence initial={false}>
          <motion.div
            key={keys[i]}
            className="absolute inset-0 -z-10"
            initial={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            drag={n > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
          >
            <Image src={img.src} alt={img.alt} fill priority={i === 0} sizes="(min-width: 1024px) 58vw, 100vw" className="pointer-events-none object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent" />
        {badge && <div className="absolute left-4 top-4">{badge}</div>}
        {action && <div className="absolute right-4 top-4">{action}</div>}
        {n > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ivory/85 text-walnut-deep shadow backdrop-blur transition hover:bg-ivory">
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ivory/85 text-walnut-deep shadow backdrop-blur transition hover:bg-ivory">
              <ChevronRight className="size-5" aria-hidden />
            </button>
            <p className="absolute bottom-4 right-4 rounded-full bg-black/40 px-3 py-1 text-[12px] font-medium tabular-nums text-white backdrop-blur" aria-live="polite">
              {i + 1} / {n}
            </p>
          </>
        )}
      </div>

      {n > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {keys.slice(0, 4).map((k, idx) => (
            <button
              key={k}
              type="button"
              onClick={() => setI(idx)}
              aria-label={`Show image ${idx + 1}`}
              aria-current={idx === i}
              className={cn(
                "relative aspect-[4/3] overflow-hidden rounded-xl transition-all duration-300",
                idx === i ? "ring-2 ring-amber ring-offset-2 ring-offset-ivory" : "opacity-70 hover:opacity-100",
              )}
            >
              <Image src={images[k].src} alt="" fill sizes="160px" className="object-cover" />
              {idx === 3 && n > 4 && <span className="absolute inset-0 grid place-items-center bg-black/55 text-lg font-semibold text-white">+{n - 4}</span>}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
