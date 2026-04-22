"use client";

import { motion } from "framer-motion";

export function BrandStory() {
  return (
    <section id="story" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side -- Petmania style with two overlapping images */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
            {/* Decorative blob */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/15 rounded-full blur-xl" />
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-lavender/50 rounded-full blur-xl" />

            <div className="relative z-10 flex gap-4">
              <div className="flex-1">
                <img
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=500&h=650&fit=crop"
                  alt="Dogs playing"
                  className="w-full h-[420px] object-cover rounded-[2rem]"
                />
              </div>
              <div className="flex-1 pt-12">
                <img
                  src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500&h=500&fit=crop"
                  alt="Happy dog"
                  className="w-full h-[340px] object-cover rounded-[2rem]"
                />
                {/* Stat badge */}
                <div className="bg-primary rounded-2xl p-5 mt-4 text-center">
                  <p className="text-3xl font-bold text-navy" style={{ fontFamily: "var(--font-fredoka)" }}>60%+</p>
                  <p className="text-sm text-navy/60 font-medium">fresh meat in every recipe</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-6" style={{ fontFamily: "var(--font-fredoka)" }}>
              Your <span className="highlight-word">favorite</span> pet
              <br />food & supplies store
            </h2>
            <p className="text-muted leading-relaxed mb-6 text-[15px]">
              Notti is a family-owned business. Our mission is to serve our community
              and their pets with outstanding products and high-quality, slow-baked
              nutrition. We offer fresh, natural recipes for dogs of all sizes.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-navy font-medium hover:text-blue transition-colors"
            >
              Learn more <span className="text-lg">&rarr;</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Link({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return <a href={href} className={className}>{children}</a>;
}
