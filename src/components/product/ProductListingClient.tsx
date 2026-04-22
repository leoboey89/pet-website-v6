"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X, PawPrint } from "lucide-react";
import { products, categories } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { FilterSidebar } from "./FilterSidebar";
import { CategoryNav } from "./CategoryNav";

export function ProductListingClient() {
  const [active, setActive] = useState<string | null>(null);
  const [filters, setFilters] = useState({ lifeStage: [] as string[], bodySize: [] as string[], protein: [] as string[], benefits: [] as string[] });
  const [drawer, setDrawer] = useState(false);

  const filtered = useMemo(() => products.filter((p) => {
    if (active && p.category !== active) return false;
    if (filters.lifeStage.length && !filters.lifeStage.some((f) => p.lifeStage.includes(f as never))) return false;
    if (filters.bodySize.length && !filters.bodySize.some((f) => p.bodySize.includes(f as never))) return false;
    if (filters.protein.length && !filters.protein.some((f) => p.protein.includes(f))) return false;
    if (filters.benefits.length && !filters.benefits.some((f) => p.benefits.includes(f))) return false;
    return true;
  }), [active, filters]);

  return (
    <div className="min-h-screen bg-background">
      {/* Banner -- Petmania style, light bg with big rounded heading */}
      <section className="bg-[#F6F4F1] pt-12 pb-16 text-center relative overflow-hidden">
        <svg width="24" height="24" viewBox="0 0 28 28" fill="none" className="absolute top-8 right-[20%] anim-wiggle"><path d="M14 2L16 12L26 14L16 16L14 26L12 16L2 14L12 12L14 2Z" fill="#FFD100" /></svg>
        <div className="max-w-2xl mx-auto px-4">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold text-navy mb-4" style={{ fontFamily: "var(--font-fredoka)" }}>
            Nourish with <span className="scribble-underline">purpose</span>
          </motion.h1>
          <p className="text-muted">Every recipe crafted with 60%+ fresh meat, slow-baked to perfection.</p>
        </div>
      </section>

      {/* Category squircles */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CategoryNav categories={categories} active={active} onChange={setActive} />
        </div>
      </section>

      {/* Grid */}
      <section className="py-10 bg-lavender/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-8">
          <div className="hidden lg:block w-[280px] flex-shrink-0 sticky top-24 self-start">
            <FilterSidebar filters={filters} onChange={setFilters} count={filtered.length} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="lg:hidden mb-4">
              <button onClick={() => setDrawer(true)} className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-full text-sm font-bold text-navy shadow-sm">
                <SlidersHorizontal size={16} /> Filters
              </button>
            </div>

            {filtered.length ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((p, i) => (
                  <motion.div key={p.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                    <ProductCard product={p} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <PawPrint size={48} className="text-border mx-auto mb-4" />
                <h3 className="font-bold text-navy text-lg mb-2" style={{ fontFamily: "var(--font-fredoka)" }}>No matches</h3>
                <button onClick={() => setFilters({ lifeStage: [], bodySize: [], protein: [], benefits: [] })} className="text-blue font-medium text-sm">Clear filters</button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDrawer(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-[320px] max-w-[85vw] bg-background overflow-y-auto anim-slide-in">
            <div className="p-4 border-b border-border flex justify-between items-center sticky top-0 bg-background z-10">
              <h3 className="font-bold text-navy" style={{ fontFamily: "var(--font-fredoka)" }}>Filters</h3>
              <button onClick={() => setDrawer(false)}><X size={20} /></button>
            </div>
            <div className="p-4"><FilterSidebar filters={filters} onChange={setFilters} count={filtered.length} /></div>
          </div>
        </div>
      )}
    </div>
  );
}
