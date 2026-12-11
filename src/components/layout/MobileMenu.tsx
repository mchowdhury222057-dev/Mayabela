"use client";

import { motion } from "framer-motion";
import { Drawer, CloseButton } from "@/components/ui/Modal";
import { Divider } from "@/components/ui/Ornament";
import { useLanguage } from "@/context/LanguageContext";
import { cn, localizeDigits } from "@/lib/utils";
import { LanguageToggle } from "./LanguageToggle";
import { Logo } from "./Navbar";
import { NAV_ITEMS } from "./navItems";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  activeId: string | null;
}

export function MobileMenu({ open, onClose, activeId }: MobileMenuProps) {
  const { t, lang } = useLanguage();

  return (
    <Drawer open={open} onClose={onClose} labelledBy="mobile-menu-title" side="top" className="lg:hidden">
      <div className="flex min-h-[100dvh] flex-col bg-ivory">
        <div className="container-page flex h-[var(--header-h)] items-center justify-between border-b border-line">
          <Logo tone="dark" onNavigate={onClose} />
          <CloseButton onClick={onClose} label={t.nav.closeMenu} />
        </div>
        <h2 id="mobile-menu-title" className="sr-only">
          {t.nav.label}
        </h2>
        <nav aria-label={t.nav.label} className="container-page flex-1 py-10">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item, index) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + index * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <a
                  href={`#${item.id}`}
                  onClick={onClose}
                  aria-current={activeId === item.id ? "location" : undefined}
                  className={cn(
                    "flex items-baseline gap-5 border-b border-line py-5 transition-colors",
                    activeId === item.id ? "text-forest" : "text-forest/80 hover:text-forest",
                  )}
                >
                  <span className="accent-italic text-base text-gold">
                    {localizeDigits(String(index + 1).padStart(2, "0"), lang)}
                  </span>
                  <span className="font-display text-[1.75rem] leading-snug">{t.nav[item.key]}</span>
                </a>
              </motion.li>
            ))}
          </ul>
        </nav>
        <div className="container-page flex flex-col items-start gap-6 pb-10">
          <LanguageToggle tone="dark" />
          <Divider className="justify-start" />
          <p className="accent-italic text-lg text-earth">{t.brand.tagline}</p>
        </div>
      </div>
    </Drawer>
  );
}
