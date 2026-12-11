"use client";

import { useLanguage } from "@/context/LanguageContext";

export function SkipLink() {
  const { t } = useLanguage();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[100] focus:bg-forest focus:px-4 focus:py-2.5 focus:text-ivory"
    >
      {t.common.skipToContent}
    </a>
  );
}
