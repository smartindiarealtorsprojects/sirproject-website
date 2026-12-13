"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/data/site";
import { images } from "@/lib/images";
import { cn } from "@/lib/cn";
import { useEnquiry } from "@/components/forms/EnquiryProvider";

/** "/" has a light cream hero (dark nav text); "/about" a dark photo hero (light nav text). */
const heroTone = (p: string): "light" | "dark" | null => (p === "/" ? "light" : p === "/about" ? "dark" : null);

export function Navbar() {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiry();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const tone = heroTone(pathname);
  const transparent = tone !== null && !scrolled && !open;
  const lightText = transparent && tone === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // On a project page, the nav enquiry is associated with that project.
  const projectSlug = pathname.startsWith("/projects/") ? pathname.split("/")[2] : null;
  const enquire = (source: string) => openEnquiry({ projectSlug, source });

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,padding,box-shadow] duration-500",
          transparent ? "bg-transparent py-4 md:py-6" : "bg-ivory/92 py-2.5 shadow-[0_10px_40px_-24px_rgba(90,62,43,0.45)] backdrop-blur-md"
        )}
      >
        {lightText && <div aria-hidden className="pointer-events-none absolute inset-0 -bottom-16 bg-gradient-to-b from-black/45 to-transparent" />}
        <div className="container-luxe relative flex items-center justify-between gap-8">
          <Link href="/" aria-label="Smart India Realtors — home" className="relative flex shrink-0 items-center">
            <Image
              src={lightText ? images.logoFull.src : images.logoFullDark.src}
              alt={images.logoFull.alt}
              width={1240}
              height={465}
              priority
              className={cn("h-auto transition-[width] duration-500", transparent ? "w-[140px] md:w-[172px]" : "w-[124px] md:w-[146px]")}
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "relative py-2 text-[15px] font-medium transition-colors",
                  lightText ? "text-ivory/85 hover:text-ivory" : "text-walnut-deep/80 hover:text-walnut-deep",
                  "after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:origin-left after:scale-x-0 after:rounded-full after:bg-amber after:transition-transform after:duration-500 hover:after:scale-x-100",
                  isActive(item.href) && (lightText ? "text-ivory after:scale-x-100" : "text-walnut-deep after:scale-x-100")
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button type="button" onClick={() => enquire("nav-enquire")} className="btn btn-amber hidden !min-h-11 !px-6 !py-2.5 !text-[14px] sm:inline-flex">
              Enquire Now <ArrowRight className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative grid size-12 place-items-center lg:hidden"
            >
              <span className={cn("absolute h-[1.5px] w-6 transition-transform duration-500", lightText ? "bg-ivory" : "bg-walnut-deep", open ? "rotate-45" : "-translate-y-[5px]")} />
              <span className={cn("absolute h-[1.5px] w-6 transition-transform duration-500", lightText ? "bg-ivory" : "bg-walnut-deep", open ? "-rotate-45" : "translate-y-[5px]")} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-ivory px-6 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {nav.map((item, i) => (
                <motion.div key={item.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.07, duration: 0.6 }}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between border-b border-line py-5 font-display text-[2.4rem] leading-none text-walnut-deep"
                  >
                    {item.label}
                    <ArrowUpRight className="size-6 text-amber" aria-hidden />
                  </Link>
                </motion.div>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                enquire("mobile-menu");
              }}
              className="btn btn-amber mt-auto w-full"
            >
              Enquire Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
