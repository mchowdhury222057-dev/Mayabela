"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  id: string;
  products: Product[];
  onQuickView: (product: Product) => void;
}

export function ProductGrid({ id, products, onQuickView }: ProductGridProps) {
  return (
    <motion.ul id={id} layout className="grid gap-6 sm:grid-cols-2 sm:gap-7 xl:grid-cols-3 xl:gap-8">
      <AnimatePresence mode="popLayout" initial={false}>
        {products.map((product) => (
          <motion.li
            key={product.id}
            layout
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProductCard product={product} onQuickView={onQuickView} />
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}
