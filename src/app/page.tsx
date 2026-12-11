import { AddedToast } from "@/components/cart/AddedToast";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CheckoutFlow } from "@/components/cart/CheckoutFlow";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SkipLink } from "@/components/layout/SkipLink";
import { BrandBanner } from "@/components/sections/BrandBanner";
import { BrandStory } from "@/components/sections/BrandStory";
import { BrewingRitual } from "@/components/sections/BrewingRitual";
import { Hero } from "@/components/sections/Hero";
import { Newsletter } from "@/components/sections/Newsletter";
import { ProductCollection } from "@/components/sections/ProductCollection";

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <BrandStory />
        <ProductCollection />
        <BrewingRitual />
        <BrandBanner />
        <Newsletter />
      </main>
      <Footer />
      <CartDrawer />
      <CheckoutFlow />
      <AddedToast />
    </>
  );
}
