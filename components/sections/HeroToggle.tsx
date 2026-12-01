"use client";

import { cn } from "@/components/ui/primitives";

export type HeroVariant = "full" | "compact";

const OPTIONS: { id: HeroVariant; label: string }[] = [
  { id: "full", label: "Full" },
  { id: "compact", label: "Compact" },
];

export function HeroToggle({ value, onChange }: { value: HeroVariant; onChange: (v: HeroVariant) => void }) {
  return (
    <div className="inline-flex items-center gap-2.5">
      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">Hero</span>
      <div
        role="radiogroup"
        aria-label="Hero layout"
        className="relative grid grid-cols-2 rounded-full border border-white/20 bg-black/35 p-1 backdrop-blur-md"
      >
        <span
          aria-hidden
          className={cn(
            "absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white transition-transform duration-300 ease-out",
            value === "compact" && "translate-x-full",
          )}
        />
        {OPTIONS.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={value === o.id}
            onClick={() => onChange(o.id)}
            className={cn(
              "relative z-10 h-7 rounded-full px-3.5 text-[12px] font-bold transition-colors",
              value === o.id ? "text-ink" : "text-white/75 hover:text-white",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
