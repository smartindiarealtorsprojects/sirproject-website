import { cn } from "@/lib/cn";

/** Small label shown on AI-generated concept imagery (manifest `generated: true`). */
export function IllustrativeTag({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span
      className={cn(
        "pointer-events-none inline-flex items-center gap-1.5 px-2 py-1 text-[9.5px] font-semibold uppercase tracking-[0.18em] backdrop-blur-sm",
        tone === "light" ? "bg-olive-deep/55 text-beige/90" : "bg-ivory/85 text-walnut-deep",
        className,
      )}
    >
      <span aria-hidden className="size-1 rounded-full bg-amber" />
      Illustrative image
    </span>
  );
}
