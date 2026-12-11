"use client";

import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import type { Lang } from "@/types";

const OPTIONS: { lang: Lang; label: string; full: string }[] = [
  { lang: "bn", label: "BN", full: "বাংলা" },
  { lang: "en", label: "EN", full: "English" },
];

export function LanguageToggle({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const { lang, setLang, t } = useLanguage();
  const light = tone === "light";
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn(
        "relative inline-flex items-center rounded-full border p-0.5 transition-colors duration-500",
        light ? "border-ivory/35" : "border-forest/20",
        className,
      )}
    >
      {OPTIONS.map((option) => {
        const active = option.lang === lang;
        return (
          <button
            key={option.lang}
            type="button"
            lang={option.lang}
            aria-pressed={active}
            aria-label={option.full}
            onClick={() => setLang(option.lang)}
            className={cn(
              "latin-caps relative h-8 min-w-11 rounded-full px-3 !text-[0.66rem] !tracking-[0.2em] transition-colors duration-500",
              active
                ? light
                  ? "bg-ivory text-forest"
                  : "bg-forest text-ivory"
                : light
                  ? "text-ivory/80 hover:text-ivory"
                  : "text-forest/70 hover:text-forest",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
