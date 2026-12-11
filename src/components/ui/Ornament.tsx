import { cn } from "@/lib/utils";

/** The Mayabela mark: a rising sun over a single tea leaf. */
export function SunLeafMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <circle cx="20" cy="22" r="8.5" stroke="currentColor" strokeWidth="1.2" />
      {[-60, -30, 0, 30, 60].map((deg) => (
        <line
          key={deg}
          x1="20"
          y1="9.5"
          x2="20"
          y2="5.5"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          transform={`rotate(${deg} 20 22)`}
        />
      ))}
      <path
        d="M20 30.5c-4.2-2.4-5.6-6.6-3.4-10.6 4.4.6 6.8 4.6 3.4 10.6Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path d="M4 30.5h32" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/** Small alpana-inspired divider: a lotus bud between two hairlines. */
export function Divider({ className, tone = "gold" }: { className?: string; tone?: "gold" | "light" }) {
  const color = tone === "gold" ? "text-gold" : "text-ivory/60";
  return (
    <div className={cn("flex items-center gap-4", color, className)} aria-hidden="true">
      <span className="h-px w-12 bg-current opacity-60 sm:w-20" />
      <svg viewBox="0 0 48 20" className="h-4 w-10" fill="none">
        <path
          d="M24 2c3.2 3.4 3.2 8.6 0 16-3.2-7.4-3.2-12.6 0-16Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path d="M24 18c-5-1.2-9-4.4-10.5-9 4.8.4 8.5 3.6 10.5 9Z" stroke="currentColor" strokeWidth="1" />
        <path d="M24 18c5-1.2 9-4.4 10.5-9-4.8.4-8.5 3.6-10.5 9Z" stroke="currentColor" strokeWidth="1" />
        <circle cx="5" cy="10" r="1.3" fill="currentColor" />
        <circle cx="43" cy="10" r="1.3" fill="currentColor" />
      </svg>
      <span className="h-px w-12 bg-current opacity-60 sm:w-20" />
    </div>
  );
}

/** Local, on-brand illustration used when a photograph cannot load. */
export function TeaFallbackArt({ className, label }: { className?: string; label?: string }) {
  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center bg-[radial-gradient(ellipse_at_30%_20%,#f4ecdc_0%,#e5dbc7_55%,#d8cab0_100%)] text-earth/50",
        className,
      )}
      role={label ? "img" : undefined}
      aria-label={label}
      data-image-fallback=""
    >
      <svg viewBox="0 0 120 100" className="h-auto w-1/3 max-w-40" fill="none" aria-hidden="true">
        <path d="M46 18c-4 6 4 10 0 16M60 12c-4 7 4 12 0 19M74 18c-4 6 4 10 0 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M28 44h64v8c0 17-14 30-32 30S28 69 28 52v-8Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M92 50c9 0 13 4 13 9s-5 9-14 9" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18 90h84" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
