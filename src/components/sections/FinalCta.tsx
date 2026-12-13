import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LineReveal, Reveal } from "@/components/animations/Reveal";
import { EnquireButton } from "@/components/forms/EnquiryProvider";
import { images } from "@/lib/images";

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-olive-deep py-28 text-ivory md:py-40">
      <Image src={images.villaGardenPool.src} alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1c2217]/80 via-[#1c2217]/60 to-[#1c2217]/85" />
      <div className="container-luxe text-center">
        <Reveal>
          <p className="eyebrow eyebrow-light justify-center">Begin here</p>
        </Reveal>
        <h2 className="display-lg mx-auto mt-8 max-w-[16ch] text-ivory">
          <LineReveal lines={["Your next chapter starts", <em key="e" className="text-amber-soft">with the right space.</em>]} />
        </h2>
        <Reveal delay={0.3} className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/properties" className="btn btn-amber">
            Explore Properties <ArrowRight className="size-4" aria-hidden />
          </Link>
          <EnquireButton source="final-cta" className="btn btn-outline-light">
            Speak with us
          </EnquireButton>
        </Reveal>
      </div>
    </section>
  );
}
