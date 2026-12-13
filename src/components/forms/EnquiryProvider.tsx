"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { PropertyType } from "@/data/categories";
import { getProject } from "@/data/projects";
import { callbackPromise } from "@/data/site";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { images, isGenerated } from "@/lib/images";
import { EnquiryForm } from "./EnquiryForm";

type OpenArgs = { projectSlug?: string | null; propertyType?: PropertyType | null; source?: string };
type Ctx = { openEnquiry: (args?: OpenArgs) => void };

const EnquiryContext = createContext<Ctx | null>(null);

export const useEnquiry = () => {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return ctx;
};

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<(OpenArgs & { key: number }) | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const openEnquiry = useCallback((args: OpenArgs = {}) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setState({ ...args, key: Date.now() });
  }, []);
  const close = useCallback(() => setState(null), []);

  useEffect(() => {
    if (!state) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => panel.current?.querySelector<HTMLElement>("input")?.focus(), 350);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("button, a[href], input, select, textarea");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus?.();
    };
  }, [state, close]);

  const project = state?.projectSlug ? getProject(state.projectSlug) : undefined;
  const sideImage = images.interiorLivingGreen;

  return (
    <EnquiryContext.Provider value={{ openEnquiry }}>
      {children}
      <AnimatePresence>
        {state && (
          <motion.div key="enquiry" className="fixed inset-0 z-[80] flex items-end justify-center md:items-center md:p-6" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
            <motion.button
              type="button"
              aria-label="Close enquiry"
              className="absolute inset-0 cursor-default bg-olive-deep/60 backdrop-blur-[3px]"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            />
            <motion.div
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-labelledby="enquiry-title"
              className="relative flex max-h-[94dvh] w-full flex-col overflow-hidden rounded-t-[26px] bg-ivory shadow-2xl md:max-h-[90dvh] md:w-[min(980px,94vw)] md:flex-row md:rounded-[26px]"
              initial={reduce ? { opacity: 0 } : { y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { y: 30, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <aside className="relative hidden w-[42%] shrink-0 md:block">
                <Image src={sideImage.src} alt="" fill sizes="420px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#1c2217]/85 via-[#1c2217]/45 to-[#1c2217]/80" />
                <div className="absolute inset-0 flex flex-col p-9 text-ivory">
                  <Image src={images.logoFull.src} alt="Smart India Realtors" width={1240} height={465} className="h-auto w-[170px]" />
                  <div className="mt-12">
                    <p className="font-display text-[2.4rem] leading-[1.08] text-ivory">Interested in this property?</p>
                    {project && <p className="mt-3 text-[15px] font-semibold text-amber-soft">{project.name}</p>}
                    <p className="mt-4 max-w-xs text-[14.5px] leading-relaxed text-beige/85">
                      Share your details, and our team will get in touch with you shortly. {callbackPromise}
                    </p>
                  </div>
                  {isGenerated(sideImage) && <IllustrativeTag className="mt-auto self-start rounded-full" />}
                </div>
              </aside>
              <div className="flex-1 overflow-y-auto overscroll-contain px-6 pb-8 pt-6 md:px-10 md:py-9">
                <div className="mb-6 flex items-start justify-between gap-6">
                  <div>
                    <h2 id="enquiry-title" className="text-[2rem] leading-tight">Enquire Now</h2>
                    <p className="mt-1 text-[14px] text-muted md:hidden">{project ? project.name : "Tell us what you're looking for"}</p>
                  </div>
                  <button type="button" onClick={close} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full transition hover:bg-sand">
                    <X className="size-5" aria-hidden />
                  </button>
                </div>
                <EnquiryForm key={state.key} projectSlug={state.projectSlug} propertyType={state.propertyType} source={state.source ?? "enquire-modal"} onDone={close} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </EnquiryContext.Provider>
  );
}

/** Drop-in client button that opens the enquiry modal from any server component. */
export function EnquireButton({
  children,
  className,
  projectSlug,
  propertyType,
  source,
}: OpenArgs & { children: React.ReactNode; className?: string }) {
  const { openEnquiry } = useEnquiry();
  return (
    <button type="button" className={className} onClick={() => openEnquiry({ projectSlug, propertyType, source })}>
      {children}
    </button>
  );
}
