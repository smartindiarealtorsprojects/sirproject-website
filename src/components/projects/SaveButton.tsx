"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const KEY = "sir_shortlist";
const read = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
};

/** Heart toggle that keeps a shortlist in this browser. */
export function SaveButton({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => setSaved(read().includes(slug)), [slug]);

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const list = read();
    const next = list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
    setSaved(next.includes(slug));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from shortlist` : `Save ${name} to shortlist`}
      className={cn(
        "grid size-10 place-items-center rounded-full bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/40",
        className,
      )}
    >
      <Heart className={cn("size-[18px] transition", saved && "fill-amber text-amber")} strokeWidth={1.8} aria-hidden />
    </button>
  );
}
