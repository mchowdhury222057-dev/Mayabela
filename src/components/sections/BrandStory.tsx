"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { Divider } from "@/components/ui/Ornament";
import { useLanguage } from "@/context/LanguageContext";
import { images } from "@/data/images";
import { localizeDigits } from "@/lib/utils";

export function BrandStory() {
  const { t, l, lang } = useLanguage();
  const [first, ...rest] = t.story.paragraphs;

  return (
    <section id="story" aria-labelledby="story-title" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      {/* soft sunlight wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgb(200_155_60/0.12),transparent_65%)]"
      />
      <div className="container-page grid items-start gap-16 lg:grid-cols-12 lg:gap-20">
        {/* Image column */}
        <Reveal className="relative lg:col-span-5 lg:sticky lg:top-28">
          <figure>
            <div className="relative">
              <div aria-hidden="true" className="absolute -bottom-5 -right-5 top-8 left-8 bg-parchment-deep/70 sm:-bottom-7 sm:-right-7" />
              <div className="relative aspect-[4/5] overflow-hidden bg-parchment">
                <SafeImage
                  src={images.story.src}
                  alt={l(images.story.alt)}
                  fill
                  sizes="(min-width: 1024px) 38vw, 92vw"
                  quality={75}
                  className="object-cover sepia-[0.18] saturate-[0.9]"
                />
                <div aria-hidden="true" className="absolute inset-3 border border-ivory/45 sm:inset-4" />
              </div>
            </div>
            <figcaption className="mt-9 flex items-center gap-3 text-[0.92rem] text-earth/85">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="accent-italic text-[1.05rem]">{t.story.caption}</span>
            </figcaption>
          </figure>
        </Reveal>

        {/* Copy column */}
        <div className="lg:col-span-7 lg:pt-6">
          <Reveal>
            <p className="eyebrow mb-5 text-earth/80">{t.story.eyebrow}</p>
            <h2 id="story-title" className="display-section text-forest">
              {t.story.title}
            </h2>
            <p lang="en" className="accent-italic mt-3 text-[1.6rem] leading-snug text-earth">
              {t.story.subtitle}
            </p>
            <Divider className="mt-8 justify-start" />
          </Reveal>

          <Reveal delay={0.1} className="mt-10 max-w-[38rem] space-y-6 text-[1.06rem] text-ink/85">
            <p className="font-display text-[1.28rem] leading-[1.75] text-forest">{first}</p>
            {rest.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="mt-12">
            <p className="font-display text-[1.45rem] text-earth">{t.story.signature}</p>
            <svg viewBox="0 0 220 14" className="mt-1 h-3 w-52 text-gold" fill="none" aria-hidden="true">
              <path d="M2 9c40-7 80-8 120-3s66 4 96-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
              {t.story.pillars.map((pillar, index) => (
                <li key={pillar.title} className="bg-ivory p-6">
                  <span className="accent-italic text-lg text-gold">
                    {localizeDigits(String(index + 1).padStart(2, "0"), lang)}
                  </span>
                  <p className="mt-2 font-display text-[1.1rem] leading-snug text-forest">{pillar.title}</p>
                  <p className="mt-1.5 text-[0.92rem] leading-relaxed text-earth/85">{pillar.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
