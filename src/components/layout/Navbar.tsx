"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useActiveSection, useScrolledPast } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";
import { SunLeafMark } from "@/components/ui/Ornament";
import { BagButton } from "./BagButton";
import { LanguageToggle } from "./LanguageToggle";
import { MobileMenu } from "./MobileMenu";
import { NAV_ITEMS, NAV_SECTION_IDS } from "./navItems";

export function Logo({ tone, onNavigate }: { tone: "dark" | "light"; onNavigate?: () => void }) {
  const { t } = useLanguage();
  const light = tone === "light";
  return (
    <a
      href="#top"
      onClick={onNavigate}
      aria-label={t.brand.homeLabel}
      className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
    >
      <SunLeafMark
        className={cn("h-8 w-8 shrink-0 transition-colors duration-500 sm:h-9 sm:w-9", light ? "text-gold-soft" : "text-gold")}
      />
      <span className="flex flex-col">
        <span
          lang="bn"
          className={cn(
            "font-[family-name:var(--font-noto-serif-bengali)] text-[1.3rem] font-medium sm:text-[1.45rem] leading-[1.15] transition-colors duration-500",
            light ? "text-ivory" : "text-forest",
          )}
        >
          মায়াবেলা
        </span>
        <span
          lang="en"
          className={cn("latin-caps whitespace-nowrap !text-[0.5rem] !tracking-[0.2em] transition-colors duration-500 sm:!text-[0.52rem] sm:!tracking-[0.32em]", light ? "text-ivory/70" : "text-earth/80")}
        >
          {t.brand.subtitle}
        </span>
      </span>
    </a>
  );
}

export function Navbar() {
  const { t } = useLanguage();
  const scrolled = useScrolledPast(48);
  const active = useActiveSection(NAV_SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);
  const tone = scrolled ? "dark" : "light";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ease-[var(--ease-poetic)]",
          scrolled
            ? "border-b border-line bg-ivory/90 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-tealeaf/45 to-transparent",
        )}
      >
        <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-3 sm:gap-6">
          <Logo tone={tone} />

          <nav aria-label={t.nav.label} className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "group relative py-2 text-[0.98rem] transition-colors duration-500",
                        tone === "light" ? "text-ivory/85 hover:text-ivory" : "text-forest/80 hover:text-forest",
                        isActive && (tone === "light" ? "text-ivory" : "text-forest"),
                      )}
                    >
                      {t.nav[item.key]}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-500 ease-[var(--ease-poetic)]",
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-0.5 sm:gap-3">
            <div className="hidden sm:block">
              <LanguageToggle tone={tone} />
            </div>
            <BagButton tone={tone} />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.nav.openMenu}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-500 lg:hidden",
                tone === "light" ? "text-ivory hover:bg-ivory/10" : "text-forest hover:bg-forest/6",
              )}
            >
              <Menu className="h-6 w-6" strokeWidth={1.3} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} activeId={active} />
    </>
  );
}
