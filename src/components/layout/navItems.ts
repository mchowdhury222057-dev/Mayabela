import type { Dictionary } from "@/data/translations";

export type NavKey = keyof Pick<Dictionary["nav"], "story" | "collection" | "ritual" | "contact">;

/** Section anchors shared by the navbar, mobile menu and footer. */
export const NAV_ITEMS: { id: string; key: NavKey }[] = [
  { id: "story", key: "story" },
  { id: "collection", key: "collection" },
  { id: "ritual", key: "ritual" },
  { id: "contact", key: "contact" },
];

export const NAV_SECTION_IDS = NAV_ITEMS.map((item) => item.id);
