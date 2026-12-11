"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY, MIN_QUANTITY } from "@/lib/cart";
import { localizeDigits, cn } from "@/lib/utils";
import type { Lang } from "@/types";

interface QuantitySelectorProps {
  value: number;
  onDecrease: () => void;
  onIncrease: () => void;
  lang: Lang;
  decreaseLabel: string;
  increaseLabel: string;
  valueLabel: string;
  size?: "sm" | "md";
  className?: string;
}

export function QuantitySelector({
  value,
  onDecrease,
  onIncrease,
  lang,
  decreaseLabel,
  increaseLabel,
  valueLabel,
  size = "md",
  className,
}: QuantitySelectorProps) {
  const btn = cn(
    "inline-flex items-center justify-center text-forest transition-colors duration-300 hover:bg-forest/8 disabled:cursor-not-allowed disabled:text-earth/30 disabled:hover:bg-transparent",
    size === "sm" ? "h-9 w-9" : "h-11 w-11",
  );
  return (
    <div
      className={cn("inline-flex items-center rounded-[2px] border border-line bg-ivory", className)}
      role="group"
      aria-label={valueLabel}
    >
      <button
        type="button"
        className={btn}
        onClick={onDecrease}
        disabled={value <= MIN_QUANTITY}
        aria-label={decreaseLabel}
      >
        <Minus className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
      </button>
      <output
        className={cn("min-w-9 text-center tabular-nums text-forest", size === "sm" ? "text-[0.95rem]" : "text-base")}
        aria-live="polite"
      >
        {localizeDigits(value, lang)}
      </output>
      <button
        type="button"
        className={btn}
        onClick={onIncrease}
        disabled={value >= MAX_QUANTITY}
        aria-label={increaseLabel}
      >
        <Plus className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
      </button>
    </div>
  );
}
