"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Divider } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { useLanguage } from "@/context/LanguageContext";
import { images } from "@/data/images";

export function BrandBanner() {
  const { t, l } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={ref}
      aria-labelledby="banner-title"
      className="relative isolate flex min-h-[78svh] items-center overflow-hidden bg-tealeaf py-28 text-ivory"
    >
      <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0 -z-10">
        <SafeImage
          src={images.banner.src}
          alt={l(images.banner.alt)}
          fill
          sizes="100vw"
          quality={75}
          className="object-cover"
        />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#3a2a20]/45 mix-blend-multiply" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(19_38_31/0.45)_0%,rgb(19_38_31/0.82)_100%)]"
      />

      <div className="container-page text-center">
        <Reveal>
          <Divider tone="light" className="justify-center" />
          <h2 id="banner-title" className="display-hero mx-auto mt-10 max-w-4xl !text-[calc(clamp(2rem,5vw,4.25rem)*var(--heading-scale))] text-ivory">
            {t.banner.title}
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-[1.1rem] text-ivory/80 sm:text-[1.2rem]">{t.banner.text}</p>
        </Reveal>
      </div>
    </section>
  );
}
