"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export function FeaturedProducts() {
  const featured = products.filter((p) => p.tags.includes("best-seller") || p.tags.includes("new")).slice(0, 4);

  return (
    <section className="py-16 bg-lavender/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex items-end justify-between mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-navy" style={{ fontFamily: "var(--font-fredoka)" }}>
            Best Selling Products
          </h2>
          <Link href="/products" className="hidden sm:flex items-center gap-1 text-navy font-medium text-sm hover:text-blue transition-colors">
            View All <ChevronRight size={16} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
