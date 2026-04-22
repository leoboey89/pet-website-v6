"use client";

import { motion } from "framer-motion";
import { Heart, Users, Package, MapPin, ArrowRight, PawPrint } from "lucide-react";

const stats = [
  { value: "12,450+", label: "Fresh meals donated", icon: Package },
  { value: "4", label: "Shelter partners across Malaysia", icon: Users },
  { value: "300+", label: "Shelter animals fed monthly", icon: Heart },
];

const shelters = [
  {
    name: "SPCA Selangor",
    location: "Ampang, Selangor",
    desc: "Malaysia's oldest animal welfare org. We provide weekly slow-baked meals for their 200+ rescued animals.",
    animals: "200+",
    img: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop",
  },
  {
    name: "PAWS Animal Welfare",
    location: "Petaling Jaya",
    desc: "A no-kill shelter caring for hundreds of dogs and cats. Every Notti order helps keep their bowls full.",
    animals: "350+",
    img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop",
  },
  {
    name: "MDDB",
    location: "Rawang, Selangor",
    desc: "Malaysian Dogs Deserve Better rescues and rehabilitates abandoned dogs. We supply nutrition for 800+ residents.",
    animals: "800+",
    img: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop",
  },
  {
    name: "Second Chance (SCAS)",
    location: "Petaling Jaya",
    desc: "Focused on rescuing strays and finding forever homes. Notti meals fuel their recovery programs.",
    animals: "150+",
    img: "https://images.unsplash.com/photo-1535930749574-1399327ce78f?w=400&h=300&fit=crop",
  },
];

export function CharitySection() {
  return (
    <section id="charity" className="overflow-hidden">
      {/* Hero block */}
      <div className="bg-navy relative py-20 lg:py-28">
        {/* Doodle stars */}
        <svg width="24" height="24" viewBox="0 0 28 28" fill="none" className="absolute top-12 right-[18%] opacity-25">
          <path d="M14 2L16 12L26 14L16 16L14 26L12 16L2 14L12 12L14 2Z" fill="#FFD100" />
        </svg>
        <svg width="18" height="18" viewBox="0 0 28 28" fill="none" className="absolute bottom-20 left-[8%] opacity-15">
          <path d="M14 2L16 12L26 14L16 16L14 26L12 16L2 14L12 12L14 2Z" fill="#FFD100" />
        </svg>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="inline-flex items-center gap-2 bg-primary/10 px-5 py-2 rounded-full mb-6">
              <PawPrint size={16} className="text-primary" />
              <span className="text-sm font-bold text-primary">Every purchase matters</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5" style={{ fontFamily: "var(--font-fredoka)" }}>
              You buy. They eat.
            </h2>

            <p className="text-white/50 leading-relaxed max-w-2xl mx-auto text-base mb-4">
              Every Notti meal you buy feeds a shelter animal in need. We believe no pet should
              go hungry &mdash; whether they have a home or are still waiting for one.
            </p>
            <p className="text-white/35 text-sm max-w-xl mx-auto">
              Not a one-time campaign &mdash; this is how we operate. Every order, every month, no exceptions.
            </p>
          </motion.div>

          {/* Impact counter */}
          <div className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto mt-14">
            {stats.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
                <div className="w-14 h-14 squircle bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <s.icon size={24} className="text-primary" />
                </div>
                <p className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-fredoka)" }}>{s.value}</p>
                <p className="text-white/40 text-sm">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Shelter partners */}
      <div className="bg-lavender/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-navy mb-3" style={{ fontFamily: "var(--font-fredoka)" }}>
              Our Shelter Partners
            </h3>
            <p className="text-muted max-w-lg mx-auto text-sm">
              We work directly with local Malaysian shelters. Real partners, real deliveries,
              real impact you can see.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {shelters.map((shelter, i) => (
              <motion.div
                key={shelter.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-[1.5rem] overflow-hidden product-hover"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={shelter.img} alt={shelter.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-xs text-muted mb-2">
                    <MapPin size={12} />
                    <span>{shelter.location}</span>
                  </div>
                  <h4 className="font-bold text-navy text-base mb-1" style={{ fontFamily: "var(--font-fredoka)" }}>
                    {shelter.name}
                  </h4>
                  <p className="text-xs text-muted leading-relaxed mb-3">
                    {shelter.desc}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue bg-blue/10 px-3 py-1 rounded-full">
                      {shelter.animals} animals
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Promise banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-14 bg-primary rounded-[1.5rem] p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-6"
          >
            <div className="flex-1">
              <h4 className="text-xl sm:text-2xl font-bold text-navy mb-2" style={{ fontFamily: "var(--font-fredoka)" }}>
                Our promise is simple
              </h4>
              <p className="text-navy/70 text-sm leading-relaxed">
                Every bag of Notti you purchase provides a fresh, slow-baked meal to a shelter
                animal &mdash; donated directly to our partner shelters in your name. No fine print,
                no minimums. You buy, they eat.
              </p>
            </div>
            <div className="bg-navy text-white px-8 py-4 rounded-full font-bold text-sm flex items-center gap-2 whitespace-nowrap flex-shrink-0">
              <Heart size={16} className="fill-primary text-primary" />
              1 bag = 1 meal donated
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
