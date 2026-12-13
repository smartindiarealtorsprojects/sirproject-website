import { LineReveal, Reveal } from "@/components/animations/Reveal";
import { LeafSprig } from "@/components/ui/LeafSprig";

export function PageHeader({ eyebrow, lines, intro, aside }: { eyebrow: string; lines: React.ReactNode[]; intro?: string; aside?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ivory pb-10 pt-32 md:pb-12 md:pt-40">
      <LeafSprig className="leaf-decor -right-6 -top-4 w-36 rotate-[200deg] md:w-52" />
      <div className="container-luxe relative">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <h1 className="display-lg mt-3">
          <LineReveal lines={lines} />
        </h1>
        {(intro || aside) && (
          <Reveal delay={0.15}>
            {intro && <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-muted">{intro}</p>}
            {aside}
          </Reveal>
        )}
      </div>
    </section>
  );
}
