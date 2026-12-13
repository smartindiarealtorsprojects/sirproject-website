import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { nav, site } from "@/data/site";
import { images } from "@/lib/images";

export function Footer() {
  return (
    <footer className="bg-olive-deep text-beige/75">
      <div className="container-luxe grid gap-14 py-20 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5">
          <Image src={images.logoFull.src} alt={images.logoFull.alt} width={1240} height={465} className="h-auto w-[260px]" />
          <p className="mt-8 max-w-sm text-[15px] leading-relaxed">
            A Hyderabad-based property consultancy — plots, farmhouses, villas and apartments, and a calm, considered way to find them.
          </p>
        </div>
        <div className="md:col-span-2">
          <h2 className="mb-5 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-amber">Explore</h2>
          <ul className="space-y-3 text-[14px]">
            {categories.map((c) => (
              <li key={c.type}>
                <Link href={`/properties?type=${c.type}`} className="transition hover:text-ivory">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="mb-5 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-amber">Company</h2>
          <ul className="space-y-3 text-[14px]">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-ivory">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="mb-5 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-amber">Reach us</h2>
          <ul className="space-y-3 text-[14px]">
            <li>{site.phone ? <a href={`tel:${site.phoneHref}`} className="transition hover:text-ivory">{site.phone}</a> : "Phone — details coming soon"}</li>
            <li>{site.email ? <a href={`mailto:${site.email}`} className="break-all transition hover:text-ivory">{site.email}</a> : "Email — details coming soon"}</li>
            <li className="leading-relaxed">{site.address ?? "Office address — details coming soon"}</li>
            {site.hours && <li className="text-beige/55">{site.hours}</li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-luxe flex flex-col gap-3 py-7 text-[12px] text-beige/50 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Prices are indicative starting prices and subject to change. Imagery is representative; images marked “Illustrative” are AI-generated concepts, not actual projects.</p>
        </div>
      </div>
    </footer>
  );
}
