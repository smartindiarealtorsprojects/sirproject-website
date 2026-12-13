import { MapPin } from "lucide-react";

/** Stylised map placeholder until a real map embed / coordinates are provided. */
export function MapPlaceholder({ label }: { label: string | null }) {
  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-[18px] bg-sage-soft shadow-[var(--shadow-card)]">
      <svg aria-hidden viewBox="0 0 800 450" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgb(62 75 55 / 0.08)" />
          </pattern>
        </defs>
        <rect width="800" height="450" fill="url(#grid)" />
        <path d="M-20 320 C 160 260, 260 380, 420 300 S 700 180, 840 240" fill="none" stroke="#e8dccb" strokeWidth="26" />
        <path d="M-20 320 C 160 260, 260 380, 420 300 S 700 180, 840 240" fill="none" stroke="#f7f2ea" strokeWidth="14" />
        <path d="M300 -20 C 320 120, 260 220, 340 470" fill="none" stroke="#f7f2ea" strokeWidth="10" />
        <path d="M560 -20 L 600 470" fill="none" stroke="#f7f2ea" strokeWidth="6" />
        <ellipse cx="640" cy="110" rx="90" ry="50" fill="#87a96b" opacity="0.35" />
        <ellipse cx="140" cy="120" rx="70" ry="44" fill="#87a96b" opacity="0.25" />
      </svg>
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
        <span className="grid size-14 place-items-center rounded-full bg-amber shadow-[0_0_0_10px_rgba(213,133,31,0.18)]">
          <MapPin className="size-6 text-white" aria-hidden />
        </span>
      </div>
      <div className="absolute bottom-4 right-4 max-w-[60%] rounded-xl bg-white px-4 py-3 shadow-[var(--shadow-card)]">
        <p className="text-[14px] font-semibold text-walnut-deep">{label ?? "Location to be announced"}</p>
        <p className="mt-0.5 text-[12px] text-muted">Interactive map — details coming soon</p>
      </div>
    </div>
  );
}
