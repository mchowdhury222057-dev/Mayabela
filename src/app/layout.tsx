import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Hind_Siliguri, Noto_Serif_Bengali } from "next/font/google";
import { Providers } from "@/context/Providers";
import { ogImage } from "@/data/images";
import "./globals.css";

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-noto-serif-bengali",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-hind",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const title = "মায়াবেলা — Mayabela | Premium Bengali Tea";
const description =
  "এক কাপ চায়ে, ঘরের মায়া। সিলেটের বাগান থেকে বাছাই করা লিকার, সবুজ ও ফুলের চা আর উপহার বক্স — Mayabela, a premium Bengali tea brand.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Mayabela",
  keywords: ["মায়াবেলা", "Mayabela", "Bengali tea", "Sylhet tea", "বাংলা চা", "premium tea Bangladesh"],
  openGraph: {
    type: "website",
    siteName: "Mayabela",
    title,
    description,
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    images: [{ url: ogImage, width: 1200, height: 630, alt: "মায়াবেলা — এক কাপ চায়ে, ঘরের মায়া" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#1E3A2F",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="bn"
      className={`${notoSerifBengali.variable} ${hindSiliguri.variable} ${cormorant.variable} antialiased`}
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
