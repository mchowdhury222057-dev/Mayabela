"use client";

import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { SunLeafMark } from "@/components/ui/Ornament";
import { useLanguage } from "@/context/LanguageContext";
import { COPYRIGHT_YEAR } from "@/data/translations";
import { localizeDigits } from "@/lib/utils";
import { NAV_ITEMS } from "./navItems";

const SOCIALS = ["Facebook", "Instagram", "YouTube"];

export function Footer() {
  const { t, lang } = useLanguage();

  return (
    <footer id="contact" aria-labelledby="footer-title" className="relative bg-tealeaf text-ivory/80">
      <div className="container-page pb-10 pt-20 sm:pt-24">
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <SunLeafMark className="h-11 w-11 text-gold" />
              <div>
                <h2 id="footer-title" lang="bn" className="font-[family-name:var(--font-noto-serif-bengali)] text-[1.9rem] leading-tight text-ivory">
                  মায়াবেলা
                </h2>
                <p lang="en" className="latin-caps !text-[0.55rem] text-ivory/55">
                  {t.brand.subtitle}
                </p>
              </div>
            </div>
            <p className="mt-6 font-display text-[1.3rem] text-gold-soft">{t.brand.tagline}</p>
            <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-ivory/65">{t.footer.origin}</p>
            <p className="mt-6 flex items-center gap-2 text-[0.92rem] text-ivory/70">
              <MapPin className="h-4 w-4 text-gold" strokeWidth={1.4} aria-hidden="true" />
              {t.footer.location}
            </p>
          </div>

          {/* Explore */}
          <nav aria-labelledby="footer-explore" className="lg:col-span-2">
            <h3 id="footer-explore" className="eyebrow !font-[family-name:var(--font-hind)] text-gold-soft">
              {t.footer.exploreTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[0.98rem] text-ivory/75 underline-offset-[6px] transition-colors hover:text-ivory hover:underline hover:decoration-gold/60"
                  >
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact (placeholders) */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow !font-[family-name:var(--font-hind)] text-gold-soft">{t.footer.contactTitle}</h3>
            <dl className="mt-5 space-y-4 text-[0.95rem]">
              <div className="flex gap-3">
                <Mail className="mt-1.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.4} aria-hidden="true" />
                <div>
                  <dt className="text-[0.78rem] text-ivory/50">
                    {t.footer.emailLabel} · {t.common.demo}
                  </dt>
                  <dd lang="en" className="text-ivory/80">{t.footer.demoEmail}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-1.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.4} aria-hidden="true" />
                <div>
                  <dt className="text-[0.78rem] text-ivory/50">
                    {t.footer.phoneLabel} · {t.common.demo}
                  </dt>
                  <dd className="text-ivory/80">{t.footer.demoPhone}</dd>
                </div>
              </div>
            </dl>
            <p className="mt-4 text-[0.78rem] italic text-ivory/45">{t.footer.placeholderNote}</p>
          </div>

          {/* Social (not yet live) */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow !font-[family-name:var(--font-hind)] text-gold-soft">{t.footer.socialTitle}</h3>
            <ul className="mt-5 space-y-3">
              {SOCIALS.map((name) => (
                <li key={name} className="flex flex-wrap items-baseline gap-x-2 text-[0.95rem]">
                  <span lang="en" className="text-ivory/60">{name}</span>
                  <span className="text-[0.72rem] text-ivory/40">({t.footer.socialSoon})</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-ivory/10 pt-8 text-[0.82rem] text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>{t.footer.copyright(localizeDigits(COPYRIGHT_YEAR, lang))}</p>
            <p>
              {t.footer.demoNote} {t.footer.photoCredit}
            </p>
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-2 self-start text-ivory/70 transition-colors hover:text-ivory sm:self-auto"
          >
            {t.footer.backToTop}
            <ArrowUp className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
