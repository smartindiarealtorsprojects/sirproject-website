import { BadgeCheck, Clock, Headset, House, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";
import { Reveal } from "@/components/animations/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { LineReveal } from "@/components/animations/Reveal";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { LeafSprig } from "@/components/ui/LeafSprig";
import { images, isGenerated } from "@/lib/images";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Speak with Smart India Realtors about plots, farmhouses, villas and apartments.",
};

const rows = [
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref ? `tel:${site.phoneHref}` : null },
  { icon: Mail, label: "Email", value: site.email, href: site.email ? `mailto:${site.email}` : null },
  { icon: MapPin, label: "Office", value: site.address, href: null },
  { icon: Clock, label: "Hours", value: site.hours, href: null },
];

const trust = [
  { icon: Headset, label: "Quick Response" },
  { icon: BadgeCheck, label: "Verified Assistance" },
  { icon: House, label: "Personalised Property Options" },
];

export default function ContactPage() {
  const img = images.villaModernLuxury;
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ivory pt-24 md:pt-28">
        {/* Golden-hour image fills the left and melts into cream */}
        <div className="absolute inset-0 -z-10 lg:right-[38%]">
          <Image src={img.src} alt={img.alt} fill priority sizes="(min-width: 1024px) 62vw, 100vw" className="object-cover object-[30%_center]" />
          <div className="absolute inset-0 bg-gradient-to-b from-ivory from-15% via-ivory/75 via-45% to-ivory/0 to-80%" />
          <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-ivory to-transparent lg:block" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ivory to-transparent" />
          {isGenerated(img) && <IllustrativeTag className="absolute bottom-6 left-4 rounded-full" />}
        </div>
        <LeafSprig className="leaf-decor -right-8 top-20 w-40 rotate-[200deg] blur-[1px] md:w-56" />

        <div className="container-luxe grid gap-10 pb-16 lg:grid-cols-12 lg:items-start lg:pb-24">
          <div className="pt-6 lg:col-span-6 lg:pt-14">
            <Reveal>
              <p className="eyebrow eyebrow-rule">Get in touch</p>
            </Reveal>
            <h1 className="display-xl mt-5 !text-[clamp(2.6rem,5vw,4.5rem)]">
              <LineReveal lines={["Enquire About", "a Property"]} />
            </h1>
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-md text-[17px] leading-relaxed text-walnut-deep/90">
                Tell us what you’re looking for and our team will get in touch with the best options tailored to your needs.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-[24px] border border-white/60 bg-cream/95 p-6 shadow-[var(--shadow-lift)] backdrop-blur md:p-10">
              <h2 className="text-[clamp(2rem,3vw,2.6rem)] leading-tight">Enquiry Form</h2>
              <p className="mb-7 mt-1.5 text-[15.5px] text-walnut-deep/85">Share your details and property preferences.</p>
              <EnquiryForm source="contact-page" withIcons />
              <ul className="mt-8 grid grid-cols-3 border-t border-line pt-6">
                {trust.map((t, i) => (
                  <li key={t.label} className={`flex flex-col items-center gap-2 px-2 text-center sm:flex-row sm:text-left ${i > 0 ? "border-l border-line" : ""}`}>
                    <t.icon className="size-7 shrink-0 text-walnut" strokeWidth={1.3} aria-hidden />
                    <span className="text-[13px] font-medium leading-snug text-walnut-deep">{t.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact details */}
      <section className="bg-sand/50 py-14 md:py-16">
        <ul className="container-luxe grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rows.map((r) => (
            <li key={r.label} className="card flex gap-4 p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-amber-soft">
                <r.icon className="size-5 text-walnut" strokeWidth={1.6} aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{r.label}</p>
                {r.value ? (
                  r.href ? (
                    <a href={r.href} className="mt-1 block break-words text-[15px] font-semibold text-walnut-deep hover:text-walnut">{r.value}</a>
                  ) : (
                    <p className="mt-1 text-[14.5px] leading-snug text-walnut-deep">{r.value}</p>
                  )
                ) : (
                  <p className="mt-1 text-[14px] italic text-muted">Details coming soon</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
