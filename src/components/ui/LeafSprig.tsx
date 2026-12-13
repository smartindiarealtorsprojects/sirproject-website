/** Decorative botanical sprig used in section corners (purely visual). */
export function LeafSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 260" aria-hidden className={className} fill="none">
      <path d="M100 255C98 190 92 120 70 10" stroke="#56703F" strokeWidth="2.5" strokeLinecap="round" />
      {[
        [96, 220, -1], [94, 185, 1], [90, 150, -1], [86, 118, 1], [80, 86, -1], [74, 56, 1],
      ].map(([x, y, d], i) => (
        <path
          key={i}
          d={d > 0 ? `M${x} ${y}C${x + 20} ${y - 30} ${x + 60} ${y - 34} ${x + 78} ${y - 22}C${x + 58} ${y - 2} ${x + 22} ${y + 4} ${x} ${y}Z` : `M${x} ${y}C${x - 20} ${y - 30} ${x - 60} ${y - 34} ${x - 78} ${y - 22}C${x - 58} ${y - 2} ${x - 22} ${y + 4} ${x} ${y}Z`}
          fill="#87A96B"
        />
      ))}
    </svg>
  );
}
