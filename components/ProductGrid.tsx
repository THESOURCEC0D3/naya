"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import type { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {products.map((product) => (
            <motion.li
              key={product.id}
              layout
              variants={fadeUp}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
            >
              <ProductCard product={product} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </MotionConfig>
  );
}
