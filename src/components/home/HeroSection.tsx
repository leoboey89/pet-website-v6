"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Truck, Heart } from "lucide-react";

/* SVG doodle decorations like Petmania */
function StarDoodle({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className={className} style={style}>
      <path d="M14 2L16 12L26 14L16 16L14 26L12 16L2 14L12 12L14 2Z" fill="#FFD100" />
    </svg>
  );
}

function BoneDoodle({ className }: { className?: string }) {
  return (
    <svg width="40" height="24" viewBox="0 0 40 24" fill="none" className={className} strokeWidth="2" stroke="currentColor">
      <ellipse cx="6" cy="6" rx="5" ry="5" /><ellipse cx="6" cy="18" rx="5" ry="5" />
      <ellipse cx="34" cy="6" rx="5" ry="5" /><ellipse cx="34" cy="18" rx="5" ry="5" />
      <rect x="6" y="8" width="28" height="8" rx="4" fill="currentColor" opacity="0.3" />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section className="relative bg-[#F6F4F1] overflow-hidden">
      {/* Decorations */}
      <StarDoodle className="absolute top-20 left-[8%] anim-wiggle" />
      <StarDoodle className="absolute top-32 right-[12%] anim-wiggle" style={{ animationDelay: "0.5s" }} />
      <BoneDoodle className="absolute bottom-20 right-[8%] text-navy/10 anim-float" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-28">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Text */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-center lg:text-left">
            <h1 className="text-[2.75rem] sm:text-6xl lg:text-7xl font-bold text-navy leading-[1.1] mb-5" style={{ fontFamily: "var(--font-fredoka)" }}>
              Premium food
              <br />
              for your <span className="scribble-underline">dog</span>
            </h1>
            <p className="text-muted text-lg max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed" style={{ fontFamily: "var(--font-readex)" }}>
              Spoil your pet by shopping from our slow-baked, all-natural recipe collection. 60%+ fresh meat in every bag.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center justify-center bg-navy text-white px-10 py-4 rounded-full font-medium text-base hover:bg-navy/90 transition-all hover:shadow-xl hover:-translate-y-0.5"
              style={{ fontFamily: "var(--font-readex)" }}
            >
              Shop Now
            </Link>
          </motion.div>

          {/* Image -- Petmania-style cutout on colored blob */}
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative flex justify-center">
            <div className="relative w-full max-w-[480px]">
              {/* Yellow blob background -- stronger */}
              <div className="absolute top-4 left-4 right-4 bottom-4 bg-primary/35 blob-shape" />
              {/* Blue blob accent */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-lavender rounded-full opacity-60" />

              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=700&h=700&fit=crop"
                  alt="Happy dog with premium food"
                  className="w-full aspect-square object-cover blob-shape"
                />
              </div>

              {/* Floating badge */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 }}
                className="absolute -right-2 top-1/3 bg-white rounded-2xl p-3.5 shadow-lg z-20">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#FFD100"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                    ))}
                  </div>
                  <span className="text-sm font-bold text-navy">4.8</span>
                </div>
                <p className="text-[11px] text-muted mt-0.5">2,400+ happy pets</p>
              </motion.div>

              {/* Charity badge */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1 }}
                className="absolute -left-2 sm:left-4 bottom-[15%] bg-white rounded-2xl p-3.5 shadow-lg z-20">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 squircle bg-badge-charity/10 flex items-center justify-center">
                    <Heart size={16} className="text-badge-charity fill-badge-charity" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-navy">12,000 meals</p>
                    <p className="text-[10px] text-muted">donated to shelters</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom bar -- like Petmania's shipping banner */}
      <div className="bg-primary py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-sm font-medium text-navy">
          <Truck size={18} />
          <span>Free shipping on orders over RM 150</span>
        </div>
      </div>
    </section>
  );
}
