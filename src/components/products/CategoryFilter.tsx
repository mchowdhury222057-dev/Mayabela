"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { categoryFilters } from "@/data/products";
import { cn } from "@/lib/utils";
import type { CategoryFilter as CategoryFilterId } from "@/types";

interface CategoryFilterProps {
  value: CategoryFilterId;
  onChange: (value: CategoryFilterId) => void;
  controls: string;
}

export function CategoryFilter({ value, onChange, controls }: CategoryFilterProps) {
  const { t, l } = useLanguage();
  return (
    <div
      role="group"
      aria-label={t.collection.filterLabel}
      className="no-scrollbar -mx-5 flex snap-x gap-2 overflow-x-auto px-5 sm:mx-0 sm:justify-center sm:px-0"
    >
      {categoryFilters.map((filter) => {
        const active = filter.id === value;
        return (
          <button
            key={filter.id}
            type="button"
            aria-pressed={active}
            aria-controls={controls}
            onClick={() => onChange(filter.id)}
            className={cn(
              "relative shrink-0 snap-start rounded-full px-5 py-2.5 text-[0.95rem] transition-colors duration-500",
              active ? "text-ivory" : "text-forest/75 hover:text-forest",
            )}
          >
            {active && (
              <motion.span
                layoutId="category-pill"
                className="absolute inset-0 -z-0 rounded-full bg-forest"
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
                aria-hidden="true"
              />
            )}
            {!active && (
              <span aria-hidden="true" className="absolute inset-0 rounded-full border border-line" />
            )}
            <span className="relative">{l(filter.label)}</span>
          </button>
        );
      })}
    </div>
  );
}
