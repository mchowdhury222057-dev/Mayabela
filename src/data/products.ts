import type { CategoryFilter, LocalizedString, Product, ProductCategory } from "@/types";

/**
 * Product catalogue — the single source of truth for products and prices.
 *
 * NOTE: These are demonstration products and prices for the Mayabela concept
 * site, not verified commercial inventory. Replace this array with real data
 * (or load it from an API/CMS) when the catalogue is finalised.
 */
export const products: Product[] = [
  {
    id: "morning-gold",
    slug: "morning-gold",
    category: "liquor",
    name: { bn: "সকালের সোনালি", en: "Morning Gold" },
    notes: {
      bn: "মধুর মতো মিষ্টি আভা, হালকা মল্টি স্বাদ, পরিষ্কার শেষ চুমুক",
      en: "Honeyed glow, gentle malt, a clean bright finish",
    },
    description: {
      bn: "দিনের প্রথম কাপের জন্য বানানো এক সোনালি লিকার। কাপে ঢাললে রং হয় ভোরের রোদের মতো, আর সুবাসে থাকে টাটকা পাতার মিষ্টি গন্ধ। চিনি ছাড়াই খেতে ভালো লাগে, চাইলে এক টুকরো লেবু দিতে পারেন।",
      en: "A golden liquor made for the first cup of the day. It pours the colour of early sunlight and carries the sweet scent of fresh leaf. Lovely without sugar — or try it with a thin slice of lemon.",
    },
    origin: { bn: "সিলেট অঞ্চলের চা-বাগান", en: "Tea gardens of the Sylhet region" },
    weight: { bn: "১০০ গ্রাম", en: "100 g" },
    price: 350,
    image: "morningGold",
    brewing: { temperature: 95, minutes: [3, 4] },
  },
  {
    id: "sylhet-aroma",
    slug: "sylhet-aroma",
    category: "liquor",
    name: { bn: "সিলেটের সুবাস", en: "Sylhet Aroma" },
    notes: {
      bn: "গভীর লালচে লিকার, মাটির উষ্ণতা, পাকা ফলের হালকা ছোঁয়া",
      en: "Deep russet liquor, earthy warmth, a hint of ripe fruit",
    },
    description: {
      bn: "বর্ষার পরের সবুজ টিলা আর কুয়াশা ঢাকা বাগানের কথা মনে করিয়ে দেয় এই চা। লিকার গাঢ় ও ভরাট, দুধ দিয়ে বা ছাড়া — দুইভাবেই সমান আপন। বিকেলের লম্বা গল্পের সঙ্গী হিসেবে একেবারে মানানসই।",
      en: "This tea recalls green hillocks after the monsoon and gardens wrapped in mist. The liquor is dark and full-bodied — equally at home with or without milk, and a fine companion for long afternoon conversations.",
    },
    origin: { bn: "সিলেটের টিলাঘেরা বাগান", en: "Hill gardens of Sylhet" },
    weight: { bn: "১০০ গ্রাম", en: "100 g" },
    price: 450,
    image: "sylhetAroma",
    brewing: { temperature: 95, minutes: [4, 5] },
  },
  {
    id: "highland-green",
    slug: "highland-green",
    category: "green-floral",
    name: { bn: "পাহাড়ি সবুজ", en: "Highland Green" },
    notes: {
      bn: "কচি পাতার সতেজতা, মৃদু ঘাসের ঘ্রাণ, মোলায়েম মিষ্টতা",
      en: "Young-leaf freshness, soft grassy aroma, a smooth sweetness",
    },
    description: {
      bn: "যত্নে তোলা কচি পাতা থেকে তৈরি হালকা সবুজ চা। পাতলা লিকার, কিন্তু স্বাদে আছে সকালের শিশিরের মতো এক কোমল সতেজতা। খুব গরম পানি নয় — একটু অপেক্ষা করলেই পাওয়া যায় এর আসল মিষ্টতা।",
      en: "A light green tea made from carefully plucked young leaves. The liquor is delicate, with a softness like morning dew. Avoid boiling water — a moment's patience reveals its true sweetness.",
    },
    origin: { bn: "উত্তর-পূর্বের পাহাড়ি বাগান", en: "Highland gardens of the north-east" },
    weight: { bn: "১০০ গ্রাম", en: "100 g" },
    price: 400,
    image: "highlandGreen",
    brewing: { temperature: 80, minutes: [2, 3] },
  },
  {
    id: "jasmine-whisper",
    slug: "jasmine-whisper",
    category: "green-floral",
    name: { bn: "জুঁইয়ের ছোঁয়া", en: "Jasmine Whisper" },
    notes: {
      bn: "সন্ধ্যার জুঁই ফুলের সুবাস, হালকা সবুজ চা, মিহি ফুলেল শেষ",
      en: "Evening jasmine, light green tea, a fine floral finish",
    },
    description: {
      bn: "সন্ধ্যায় উঠোনে ফোটা জুঁই ফুলের গন্ধ যেন ধরা আছে প্রতিটি পাতায়। সবুজ চায়ের সঙ্গে ফুলের কোমল সুবাস মিশে তৈরি হয় এক শান্ত, স্নিগ্ধ কাপ — দিনের শেষে নিজেকে একটু সময় দেওয়ার জন্য।",
      en: "The scent of jasmine blooming in the courtyard at dusk seems held in every leaf. Green tea and gentle florals meet in a calm, soothing cup — a way to give yourself a little time at the end of the day.",
    },
    origin: { bn: "সবুজ চা ও জুঁই ফুলের মিশ্রণ", en: "Green tea scented with jasmine blossoms" },
    weight: { bn: "৫০ গ্রাম", en: "50 g" },
    price: 550,
    image: "jasmineWhisper",
    brewing: { temperature: 80, minutes: [2, 3] },
  },
  {
    id: "afternoon-blend",
    slug: "afternoon-blend",
    category: "liquor",
    name: { bn: "বিকেলের আড্ডা", en: "Afternoon Blend" },
    notes: {
      bn: "শক্ত, ভরাট লিকার; দুধ চায়ের জন্য আদর্শ; উষ্ণ মশলাদার আভা",
      en: "Bold, full liquor; made for milk tea; a warm spiced glow",
    },
    description: {
      bn: "বারান্দায় বসে বিস্কুট আর গল্পের সঙ্গে যে চা — এটি সেই চা। শক্ত ও গাঢ় এই মিশ্রণ দুধের সঙ্গে মিশে হয়ে ওঠে ঘন, মোলায়েম, আর একদম চেনা স্বাদের। বড় প্যাক, কারণ আড্ডা তো একজনের হয় না।",
      en: "The tea for verandah chats, biscuits and long stories. This strong, dark blend turns thick, smooth and wonderfully familiar with milk. A larger pack — because an adda is never for one.",
    },
    origin: { bn: "সিলেট ও উত্তরবঙ্গের বাগানের মিশ্রণ", en: "A blend from Sylhet and northern Bengal gardens" },
    weight: { bn: "২৫০ গ্রাম", en: "250 g" },
    price: 750,
    image: "afternoonBlend",
    brewing: { temperature: 98, minutes: [4, 5] },
  },
  {
    id: "mayabela-gift-box",
    slug: "mayabela-gift-box",
    category: "gift",
    name: { bn: "মায়ার উপহার", en: "Mayabela Gift Box" },
    notes: {
      bn: "চারটি প্রিয় চায়ের ছোট সংগ্রহ, হাতে লেখা কার্ডসহ",
      en: "A small collection of four favourite teas, with a handwritten card",
    },
    description: {
      bn: "প্রিয়জনের হাতে তুলে দেওয়ার মতো একটি বাক্স — ভেতরে সকালের সোনালি, সিলেটের সুবাস, পাহাড়ি সবুজ আর জুঁইয়ের ছোঁয়ার ছোট প্যাক। সঙ্গে থাকে চা বানানোর একটি ছোট নির্দেশিকা আর আপনার কথা লেখার জন্য একটি কার্ড।",
      en: "A box made to be placed in a loved one's hands — small packs of Morning Gold, Sylhet Aroma, Highland Green and Jasmine Whisper inside, with a little brewing guide and a card for your own words.",
    },
    origin: { bn: "মায়াবেলার বাছাই করা সংগ্রহ", en: "A curated Mayabela selection" },
    weight: { bn: "উপহার সংগ্রহ", en: "Gift collection" },
    price: 1200,
    image: "giftBox",
    brewing: { temperature: 90, minutes: [2, 5] },
  },
];

export const productById: ReadonlyMap<string, Product> = new Map(
  products.map((product) => [product.id, product]),
);

export const categoryFilters: { id: CategoryFilter; label: LocalizedString }[] = [
  { id: "all", label: { bn: "সবগুলো", en: "All" } },
  { id: "liquor", label: { bn: "লিকার চা", en: "Black Tea" } },
  { id: "green-floral", label: { bn: "সবুজ ও ফুলের চা", en: "Green & Floral" } },
  { id: "gift", label: { bn: "উপহার বক্স", en: "Gift Boxes" } },
];

export const categoryLabels: Record<ProductCategory, LocalizedString> = {
  liquor: { bn: "লিকার চা", en: "Black Tea" },
  "green-floral": { bn: "সবুজ ও ফুলের চা", en: "Green & Floral" },
  gift: { bn: "উপহার বক্স", en: "Gift Box" },
};

export const filterProducts = (category: CategoryFilter): Product[] =>
  category === "all" ? products : products.filter((p) => p.category === category);
