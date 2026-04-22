"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Sarah L.", pet: "Max, Golden Retriever", text: "Max's coat has never been shinier. Even our vet noticed the difference after just 3 months!" },
  { name: "Ahmad R.", pet: "Bella, Shih Tzu", text: "Bella is the pickiest eater but she goes crazy for the Duck & Salmon. The slow-baked texture is unlike anything else." },
  { name: "Michelle T.", pet: "Cooper, Labrador", text: "Subscribe & save is a game changer. Never run out, always fresh, and the charity donation feels great." },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-lavender/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-3xl font-bold text-navy" style={{ fontFamily: "var(--font-fredoka)" }}>
            Tips & <span className="highlight-word">advice</span>
          </h2>
          <p className="text-muted text-sm mt-2">What pet parents say about Notti</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div key={r.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[1.5rem] overflow-hidden product-hover">
              <div className="p-6 pt-8">
                <div className="w-14 h-14 bg-lavender/60 rounded-full flex items-center justify-center text-xl font-bold text-navy mb-4" style={{ fontFamily: "var(--font-fredoka)" }}>
                  {r.name[0]}
                </div>
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={14} className="fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-navy text-sm leading-relaxed mb-4">{r.text}</p>
                <div>
                  <p className="font-bold text-navy text-sm">{r.name}</p>
                  <p className="text-xs text-muted">{r.pet}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
