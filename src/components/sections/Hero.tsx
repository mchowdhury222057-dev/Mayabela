"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { useLanguage } from "@/context/LanguageContext";
import { heroVideo, images } from "@/data/images";

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.3, delay, ease: EASE },
});

export function Hero() {
  const { t, l } = useLanguage();
  const hero = images.hero;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-tealeaf text-ivory"
    >
      {/* 16:9 media stage, cropped to fill the viewport. */}
      <div className="absolute inset-0 -z-10" aria-hidden={heroVideo.src ? true : undefined}>
        <div className="absolute inset-0 animate-kenburns will-change-transform motion-reduce:animate-none">
          {heroVideo.src ? (
            <video
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={hero.src}
            >
              <source src={heroVideo.src} type={heroVideo.type} />
            </video>
          ) : (
            <SafeImage
              src={hero.src}
              alt={l(hero.alt)}
              fill
              preload
              fetchPriority="high"
              quality={80}
              sizes="100vw"
              className="object-cover object-[62%_center] sm:object-center"
            />
          )}
        </div>
        {/* Warm cinematic grade + vignette */}
        <div className="absolute inset-0 bg-[#5c4033]/25 mix-blend-multiply" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,transparent_0%,rgb(19_38_31/0.35)_55%,rgb(19_38_31/0.85)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-tealeaf/90 via-tealeaf/35 to-transparent sm:bg-gradient-to-r sm:from-tealeaf/85 sm:via-tealeaf/35 sm:to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgb(226_198_139/0.22),transparent_45%)]" />
      </div>

      <div className="container-page relative pb-24 pt-36 sm:pb-28 lg:pb-32">
        <div className="max-w-[46rem]">
          <motion.p {...rise(0.2)} className="eyebrow mb-7 flex items-center gap-4 text-gold-soft">
            <span className="h-px w-10 bg-gold-soft/70" aria-hidden="true" />
            {t.hero.eyebrow}
          </motion.p>
          <motion.h1 {...rise(0.4)} id="hero-title" className="display-hero text-ivory">
            {t.hero.title}
          </motion.h1>
          <motion.p
            {...rise(0.65)}
            className="mt-7 max-w-xl text-[1.08rem] leading-[1.9] text-ivory/85 sm:text-[1.2rem]"
          >
            {t.hero.subtitle}
          </motion.p>
          <motion.div {...rise(0.9)} className="mt-11 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <Button href="#collection" size="lg" variant="primary" className="border-gold/40">
              {t.hero.primaryCta}
            </Button>
            <Button href="#story" size="lg" variant="ghostLight">
              {t.hero.secondaryCta}
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1.4 }}
        className="pointer-events-none absolute inset-x-0 bottom-0"
      >
        <div className="container-page flex items-end justify-between pb-7">
          <a
            href="#story"
            className="pointer-events-auto hidden items-center gap-3 text-[0.8rem] text-ivory/70 transition-colors hover:text-ivory sm:flex"
          >
            <span className="relative block h-10 w-px overflow-hidden bg-ivory/20" aria-hidden="true">
              <span className="absolute inset-0 animate-scrollcue bg-gold-soft" />
            </span>
            {t.hero.scroll}
            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden="true" />
          </a>
          <p className="accent-italic ml-auto text-[0.95rem] text-ivory/60">{t.hero.caption}</p>
        </div>
      </motion.div>
    </section>
  );
}
