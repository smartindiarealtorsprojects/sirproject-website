"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { images } from "@/lib/images";
import { introConfig } from "@/lib/intro";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Cinematic brand opening: dark architectural atmosphere → ambient light →
 * official logo reveal with a light sweep → dissolve into the page.
 * Plays once per session, skippable, skipped entirely for reduced motion
 * (gated before paint by `introGateScript`).
 */
export function IntroSequence() {
  const [visible, setVisible] = useState(true);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(introConfig.storageKey, "1");
    } catch {}
    setVisible(false);
  }, []);

  useEffect(() => {
    const state = document.documentElement.getAttribute("data-intro");
    if (state !== "playing") {
      setVisible(false);
      return;
    }
    if (introConfig.videoSrc) return; // video ends itself via onEnded
    const t = setTimeout(finish, introConfig.durationMs);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [finish]);

  return (
    <AnimatePresence onExitComplete={() => document.documentElement.setAttribute("data-intro", "done")}>
      {visible && (
        <motion.div
          id="sir-intro"
          key="intro"
          role="dialog"
          aria-label="Smart India Realtors"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#10130e]"
          exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.9, ease: EASE } }}
        >
          {introConfig.videoSrc ? (
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={introConfig.videoSrc}
              poster={introConfig.posterSrc}
              autoPlay
              muted
              playsInline
              onEnded={finish}
            />
          ) : (
            <>
              {/* Deep-olive foliage atmosphere with warm light from the corner */}
              <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.15 }}
                animate={{ opacity: 0.55, scale: 1.04 }}
                transition={{ duration: 3.4, ease: EASE }}
              >
                <Image src={images.heroVillaGoldenHour.src} alt="" fill loading="eager" sizes="100vw" className="object-cover blur-[14px]" />
              </motion.div>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,rgba(30,40,24,0.55)_0%,rgba(14,19,11,0.94)_72%)]" />
              <motion.div
                aria-hidden
                className="absolute -right-[10vw] -top-[20vh] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(circle,rgba(213,133,31,0.45)_0%,rgba(213,133,31,0)_62%)] blur-3xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.8] }}
                transition={{ duration: 2.6, ease: EASE, times: [0, 0.6, 1] }}
              />

              <div className="relative flex flex-col items-center">
                {/* Official logo — proportions untouched */}
                <motion.div
                  className="relative w-[min(440px,74vw)]"
                  initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
                >
                  <Image src={images.logoFull.src} alt={images.logoFull.alt} width={1240} height={465} loading="eager" className="h-auto w-full" />
                  <motion.span
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{
                      WebkitMaskImage: `url(${images.logoFull.src})`,
                      maskImage: `url(${images.logoFull.src})`,
                      WebkitMaskSize: "100% 100%",
                      maskSize: "100% 100%",
                      background: "linear-gradient(105deg, transparent 35%, rgba(255,246,220,0.95) 50%, transparent 65%)",
                      backgroundSize: "250% 100%",
                    }}
                    initial={{ backgroundPositionX: "120%" }}
                    animate={{ backgroundPositionX: "-30%" }}
                    transition={{ duration: 1.1, delay: 1.2, ease: [0.45, 0, 0.2, 1] }}
                  />
                </motion.div>

                {/* Progress line */}
                <motion.div
                  className="mt-10 h-[2px] w-[min(240px,50vw)] overflow-hidden rounded-full bg-beige/15"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                >
                  <span
                    className="block h-full origin-left rounded-full bg-gradient-to-r from-amber/70 to-amber"
                    style={{ animation: `intro-progress ${introConfig.durationMs - 500}ms cubic-bezier(0.45,0,0.2,1) 300ms both` }}
                  />
                </motion.div>
                <motion.p
                  className="mt-5 text-[11px] font-semibold uppercase tracking-[0.34em] text-beige/70"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                >
                  Loading experience…
                </motion.p>
              </div>
            </>
          )}

          <button
            type="button"
            onClick={finish}
            className="absolute bottom-6 right-6 min-h-11 px-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-beige/70 transition hover:text-beige md:bottom-10 md:right-10"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
