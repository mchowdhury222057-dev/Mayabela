"use client";

import { Coffee, Hourglass, Thermometer } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { images } from "@/data/images";
import { products } from "@/data/products";
import { localizeDigits } from "@/lib/utils";

const STEP_ICONS = [Thermometer, Hourglass, Coffee];

export function BrewingRitual() {
  const { t, l, lang } = useLanguage();

  return (
    <section
      id="ritual"
      aria-labelledby="ritual-title"
      className="relative overflow-hidden bg-forest py-24 text-ivory sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgb(200_155_60/0.16),transparent_62%)]"
      />
      <div className="container-page relative">
        <Reveal>
          <SectionHeading
            id="ritual-title"
            tone="light"
            eyebrow={t.ritual.eyebrow}
            title={t.ritual.title}
            subtitle={t.ritual.subtitle}
          />
        </Reveal>

        <ol className="relative ml-8 mt-16 grid gap-0 lg:ml-0 lg:mt-20 lg:grid-cols-3 lg:gap-10">
          {/* connecting hairline (desktop) */}
          <span
            aria-hidden="true"
            className="absolute left-[16.6%] right-[16.6%] top-8 hidden h-px bg-gradient-to-r from-gold/0 via-gold/50 to-gold/0 lg:block"
          />
          {t.ritual.steps.map((step, index) => {
            const Icon = STEP_ICONS[index];
            const number = localizeDigits(String(index + 1).padStart(2, "0"), lang);
            return (
              <li
                key={step.title}
                className="relative border-l border-ivory/15 pb-14 pl-8 last:border-l-transparent last:pb-0 lg:border-l-0 lg:pb-0 lg:pl-0"
              >
                <Reveal
                  delay={0.12 * index}
                  className="relative flex lg:flex-col lg:items-center lg:text-center"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 top-0 flex h-16 w-16 shrink-0 -translate-x-1/2 items-center justify-center rounded-full border border-gold/45 bg-forest text-gold-soft lg:static lg:translate-x-0"
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.2} />
                  </span>
                  <div className="pl-6 lg:mt-7 lg:pl-0">
                    <p className="accent-italic text-lg text-gold-soft">
                      <span className="sr-only">{t.ritual.stepLabel} </span>
                      {number}
                    </p>
                    <h3 className="mt-1 font-display text-[calc(1.55rem*var(--heading-scale))] text-ivory">
                      {step.title}
                    </h3>
                    <p className="mx-auto mt-3 max-w-sm text-[0.98rem] leading-[1.85] text-ivory/75">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <div className="mt-20 grid items-stretch gap-10 lg:mt-28 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <figure className="flex h-full flex-col">
              <div className="relative aspect-[16/10] flex-1 overflow-hidden bg-tealeaf">
                <SafeImage
                  src={images.ritual.src}
                  alt={l(images.ritual.alt)}
                  fill
                  sizes="(min-width: 1024px) 55vw, 92vw"
                  quality={75}
                  className="object-cover"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-tealeaf/50 to-transparent" />
              </div>
              <figcaption className="accent-italic mt-4 text-[1.05rem] text-ivory/65">{t.ritual.imageCaption}</figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="h-full border border-ivory/15 p-6 sm:p-8">
              <h3 className="font-display text-[calc(1.35rem*var(--heading-scale))] text-ivory">{t.ritual.chartTitle}</h3>
              <table className="mt-6 w-full text-left text-[0.92rem]">
                <thead>
                  <tr className="border-b border-ivory/20 text-[0.78rem] text-gold-soft">
                    <th scope="col" className="pb-3 font-medium">{t.ritual.chartTea}</th>
                    <th scope="col" className="pb-3 font-medium">{t.ritual.chartTemp}</th>
                    <th scope="col" className="pb-3 text-right font-medium">{t.ritual.chartTime}</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-ivory/10 last:border-b-0">
                      <th scope="row" className="py-3 pr-3 font-normal text-ivory/90">
                        {l(product.name)}
                      </th>
                      <td className="py-3 pr-3 tabular-nums text-ivory/70">
                        {t.product.celsius(localizeDigits(product.brewing.temperature, lang))}
                      </td>
                      <td className="py-3 text-right tabular-nums text-ivory/70">
                        {t.product.minutes(
                          localizeDigits(product.brewing.minutes[0], lang),
                          localizeDigits(product.brewing.minutes[1], lang),
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
