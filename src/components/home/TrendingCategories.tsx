"use client";

import Link from "next/link";
import { motion } from "framer-motion";

/* Petmania-style: large circular blob images, "Trending" heading with star doodle */
const cats = [
  { label: "Dry Food", zh: "干粮", href: "/products?category=dry-food", img: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop", bg: "bg-primary/15" },
  { label: "Freeze Dried", zh: "冻干", href: "/products?category=freeze-dried", img: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop", bg: "bg-lavender/60" },
  { label: "Treats", zh: "零食", href: "/products?category=treats", img: "https://images.unsplash.com/photo-1535930749574-1399327ce78f?w=400&h=400&fit=crop", bg: "bg-pink/50" },
  { label: "Supplements", zh: "营养品", href: "/products?category=supplements", img: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=400&h=400&fit=crop", bg: "bg-mint/50" },
];

export function TrendingCategories() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading with star doodle like Petmania */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none"><path d="M14 2L16 12L26 14L16 16L14 26L12 16L2 14L12 12L14 2Z" fill="#FFD100" /></svg>
            <span className="text-sm font-medium text-muted uppercase tracking-widest">Trending</span>
          </div>
        </motion.div>

        {/* Large blob-shaped category cards -- Petmania style */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {cats.map((c, i) => (
            <motion.div key={c.label} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Link href={c.href} className="group block text-center">
                <div className={`${c.bg} rounded-[2rem] p-5 mb-5 aspect-square flex items-center justify-center overflow-hidden transition-transform group-hover:-translate-y-2 group-hover:shadow-lg`}>
                  <img src={c.img} alt={c.label} className="w-[85%] h-[85%] object-cover rounded-full group-hover:scale-105 transition-transform duration-500" />
                </div>
                <p className="text-xs text-muted font-medium">Shop</p>
                <h3 className="text-lg font-bold text-navy" style={{ fontFamily: "var(--font-fredoka)" }}>{c.label}</h3>
                <p className="text-xs text-muted">{c.zh}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
