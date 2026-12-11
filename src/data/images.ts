import type { ImageAsset, ImageKey } from "@/types";

/**
 * Central image registry. Every photograph on the site is referenced from here,
 * so swapping in the brand's own photography is a one-file change.
 * Current images are from Unsplash (https://unsplash.com) and served via
 * images.unsplash.com, which is allow-listed in next.config.ts.
 */
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2000&q=80`;

export const images: Record<ImageKey, ImageAsset> = {
  hero: {
    src: unsplash("1558160074-4d7d8bdf4256"),
    alt: {
      bn: "ভোরের নরম আলোয় কাঠের ট্রেতে কাচের কাপে লাল চা আর মাটির টিপট",
      en: "A glass cup of amber tea beside a clay teapot on a wooden tray in soft morning light",
    },
  },
  story: {
    src: unsplash("1564890369478-c89ca6d9cde9"),
    alt: {
      bn: "পুরোনো কাঠের টেবিলে মাটির কাপে চা আর সাদা চীনামাটির টিপট",
      en: "Tea in an earthen cup with a white ceramic teapot on an old wooden table",
    },
  },
  ritual: {
    src: unsplash("1531969179221-3946e6b5a5e7"),
    alt: {
      bn: "মাটির পাত্র থেকে ধোঁয়া ওঠা গরম চা ঢালা হচ্ছে",
      en: "Steaming tea being poured from an earthen vessel",
    },
  },
  banner: {
    src: unsplash("1619581073186-5b4ae1b0caad"),
    alt: {
      bn: "সারি সারি মাটির ভাঁড়ে দুধ চা",
      en: "Rows of clay cups filled with milky tea",
    },
  },
  morningGold: {
    src: unsplash("1571934811356-5cc061b6821f"),
    alt: {
      bn: "এনামেলের কাপে গাঢ় লাল চা, পাশে শুকনো চা-পাতা",
      en: "Deep amber black tea in an enamel cup surrounded by dry tea leaves",
    },
  },
  sylhetAroma: {
    src: unsplash("1563822249366-3efb23b8e0c9"),
    alt: {
      bn: "চামচে চামচে সাজানো নানা রকম শুকনো চা-পাতা",
      en: "Spoonfuls of assorted loose-leaf tea arranged on marble",
    },
  },
  highlandGreen: {
    src: unsplash("1567922045116-2a00fae2ed03"),
    alt: {
      bn: "সবুজ পাতার মাঝে এক কাপ হালকা চা",
      en: "A cup of pale tea nestled among green leaves",
    },
  },
  jasmineWhisper: {
    src: unsplash("1523920290228-4f321a939b4c"),
    alt: {
      bn: "শুকনো ফুল আর পুরোনো বইয়ের পাতার পাশে এক কাপ চা",
      en: "A cup of tea beside dried flowers and an old book page",
    },
  },
  afternoonBlend: {
    src: unsplash("1544787219-7f47ccb76574"),
    alt: {
      bn: "কাঠের কোস্টারে দুধ চায়ের কাপ আর দুটি বিস্কুট",
      en: "A cup of milk tea on a wooden coaster with two biscuits",
    },
  },
  giftBox: {
    src: unsplash("1563911892437-1feda0179e1b"),
    alt: {
      bn: "কাচের বয়ামে নানা রকম চা-পাতার সংগ্রহ",
      en: "Glass jars holding a collection of loose-leaf teas",
    },
  },
};

/**
 * Optional brand film for the hero. Set `src` to an .mp4/.webm path (for example
 * "/media/mayabela-intro.mp4" placed in /public) and the hero will play it, using
 * the hero photograph as its poster. While `src` is null the photograph is shown.
 */
export const heroVideo: { src: string | null; type: string } = {
  src: null,
  type: "video/mp4",
};

/** Open Graph / social preview image. */
export const ogImage =
  "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?auto=format&fit=crop&w=1200&h=630&q=80";
